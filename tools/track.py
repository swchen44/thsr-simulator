"""Build one pair of metrically referenced tracks from OSM rail geometries.
Input coordinates WGS84. Local metres in TWD97 TM2 (EPSG:3826).
"""

import json
from pathlib import Path

import networkx as nx
import numpy as np
import requests
import shapely
from elevation import X0, Y0, project, terrain
from pyproj import Transformer
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter1d, map_coordinates

CACHE = Path("scratch")
geo = Transformer.from_crs(4326, 3826, always_xy=True)
wgs = Transformer.from_crs(3826, 4326, always_xy=True)


def osm(obj, ref):
    path = CACHE / f"{'rel' if obj == 'relation' else 'way'}{ref}.json"
    if not path.exists():
        resp = requests.get(
            f"https://api.openstreetmap.org/api/0.6/{obj}/{ref}/full.json", timeout=60
        )
        resp.raise_for_status()
        path.write_bytes(resp.content)
    return json.loads(path.read_text("utf-8"))["elements"]


def track(ref):
    data = osm("relation", ref)
    edges = nx.Graph()

    def insert(data):
        for e in data:
            if e["type"] == "way":
                nx.add_path(edges, e["nodes"], tags=e["tags"])

    insert(data)
    # The 2026-12 southbound relation omits one member under Songshan.
    if not nx.is_connected(edges) and ref == 4500371:
        extra = osm("way", 877532242)
        insert(extra)
        data += extra
    assert nx.is_connected(edges)
    nodes = {e["id"]: e for e in data if e["type"] == "node"}
    relation = next(e for e in data if e["type"] == "relation" and e["id"] == ref)
    stops = sorted(
        [nodes[m["ref"]] for m in relation["members"] if m["role"] == "stop"],
        key=lambda n: -n["lat"],
    )
    # Banqiao and Taoyuan are almost at the same latitude, enforce ordering.
    stops.sort(
        key=lambda n: [
            "南港",
            "台北",
            "板橋",
            "桃園",
            "新竹",
            "苗栗",
            "台中",
            "彰化",
            "雲林",
            "嘉義",
            "台南",
            "左營",
        ].index(n["tags"]["name"])
    )
    poles = sorted(
        [k for k, d in edges.degree if d == 1], key=lambda k: -nodes[k]["lat"]
    )
    assert len(poles) == 2 and len(stops) == 12
    path = nx.shortest_path(edges, *poles)

    def local(n):
        return geo.transform(n["lon"], n["lat"])

    points = np.array([local(nodes[k]) for k in path])
    line = shapely.LineString(points)
    dist = np.r_[0, np.cumsum(np.linalg.norm(np.diff(points, axis=0), axis=1))]
    station_dist = np.array([line.project(shapely.Point(local(s))) for s in stops])
    dist -= station_dist[0]
    station_dist -= station_dist[0]
    sections = []
    for a, b, s, e in zip(path, path[1:], dist, dist[1:]):
        tag = edges.get_edge_data(a, b)["tags"]
        kind = (
            "tunnel"
            if tag.get("tunnel") == "yes"
            else "bridge"
            if "bridge" in tag
            else "surface"
        )
        speed = int(tag.get("maxspeed", "130" if s < 22000 else "300"))
        if sections and sections[-1][2:] == [kind, speed]:
            sections[-1][1] = round(e)
        else:
            sections.append([round(s), round(e), kind, speed])
    print("OSM", ref, len(points), "vertices", round(line.length), "m")
    for t in ["tunnel", "bridge", "surface"]:
        print(t, sum(e - s for s, e, k, v in sections if k == t) / 1000, "km")
    print("Stations", station_dist.round(1))
    print("Segments", sections)
    return stops, station_dist, points, dist, sections


def sample(east, north, dem):
    x, y = project(*wgs.transform(east, north))
    return map_coordinates(
        dem, [(y - Y0) * 256 - 0.5, (x - X0) * 256 - 0.5], order=1, mode="nearest"
    )


def make():
    stops, ss, south, sd, segments = track(4500371)
    _, ns, north, nd, _ = track(4500369)

    # Keep both paths, with a common chainage at stations for timetable playback.
    def to_geo(coords, dist, anchors):
        lon, lat = wgs.transform(*coords.T)
        s = np.interp(dist, anchors, ss)
        s[dist < 0] = dist[dist < 0]
        s[dist > anchors[-1]] = ss[-1] + dist[dist > anchors[-1]] - anchors[-1]
        return np.round(np.stack([s.round(1), lon, lat], axis=1), 7).tolist()

    stations = [
        {
            "zh": n["tags"]["name"],
            "en": n["tags"]["name:en"],
            "m": round(float(s), 1),
            "lon": n["lon"],
            "lat": n["lat"],
        }
        for n, s in zip(stops, ss)
    ]
    data = {
        "stations": stations,
        "south": to_geo(south, sd, ss),
        "north": to_geo(north, nd, ns),
        "sections": segments,
    }
    Path("src/data/track.json").write_text(
        json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n", "utf-8"
    )
    # Sample a smooth horizontal alignment. Avoid cubic overshoot between distant nodes.
    ref = np.arange(-600, ss[-1] + 700, 10)
    cs = CubicSpline(sd, south, axis=0, bc_type="natural")
    ctr = cs(ref.clip(sd[0], sd[-1]))
    for sign, limit in [(-1, sd[0]), (1, sd[-1])]:
        mask = (ref - limit) * sign > 0
        ctr[mask] = cs(limit) + np.outer(ref[mask] - limit, cs(limit, 1))
    xy = gaussian_filter1d(ctr, 6, axis=0, mode="nearest")
    print(
        "Max interpolation shift from source",
        np.max(np.linalg.norm(xy - ctr, axis=1)[10:-10]),
    )
    dem = terrain()
    ground = np.maximum(0, sample(*xy.T, dem))
    # Estimate a continuous vertical profile from surface terrain, interpolating
    # underground portions and adding clearance over elevated portions.
    bridge = np.zeros(len(ref))
    underground = np.zeros(len(ref), dtype=bool)
    for s, e, kind, v in segments:
        if kind == "tunnel":
            underground[(ref >= s) & (ref <= e)] = True
        if kind == "bridge":
            bridge[(ref >= s) & (ref <= e)] = 14
    h = ground + bridge
    valid = ~underground
    h[0] = 0
    valid[0] = True
    h = np.interp(ref, ref[valid], h[valid])
    h = gaussian_filter1d(h, 40)
    # Level the platforms across the full 304 m consist. Ease back into
    # the surrounding gradient over the approach to each station.
    for station in ss:
        t = np.clip((np.abs(ref - station) - 360) / 1000, 0, 1)
        weight = t * t * (3 - 2 * t)
        h = np.interp(station, ref, h) * (1 - weight) + h * weight
    for sign in [1, -1, 1]:
        for i in range(1, len(h)):
            j = i if sign > 0 else len(h) - 1 - i
            h[j] = max(h[j - sign] - 0.25, min(h[j - sign] + 0.25, h[j]))
    h = gaussian_filter1d(h, 15)
    # Every 50 m, x/elevation/north integers in centimetres. Terrain data is
    # only needed in 3D and kept separate from the map.
    keyframes = np.stack([xy[:, 0], h, xy[:, 1]], axis=1)[::5]
    (keyframes * 100).round().astype("<i4").tofile("public/terrain/centre.bin")
    # Elevations also travel with the controls when 3D is unavailable.
    levels = (h[::5] * 100).round().astype(int).tolist()
    Path("src/data/levels.json").write_text(
        json.dumps(levels, separators=(",", ":")) + "\n", "utf-8"
    )
    # Cross-track ground heights in metres for less distant terrain, and a
    # coarser grid in local coordinates for the far terrain and mountain ridges.
    bounds = (125000, 2460000, 385000, 2820000)
    step = 300
    xx, yy = np.meshgrid(
        np.arange(bounds[0], bounds[2], step), np.arange(bounds[1], bounds[3], step)
    )
    raw = np.maximum(sample(xx, yy, dem), 0)
    print("terrain size", raw.shape)
    # Square-root quantisation preserves low level details in the plains.
    np.clip(np.sqrt(raw) * 4, 0, 255).round().astype("u1").tofile(
        "public/terrain/height.bin"
    )
    np.savez("scratch/profile.npz", centre=xy, s=ref, h=h)


if __name__ == "__main__":
    make()
