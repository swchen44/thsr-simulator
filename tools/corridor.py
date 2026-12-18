"""Convert nearby OSM streets, rivers and building footprints to a station-distance grid."""

import json
import math
from collections import Counter
from pathlib import Path

import numpy as np
import osmium
import shapely
from pyproj import Transformer
from scipy.spatial import cKDTree

cache = Path("scratch")
geo = Transformer.from_crs(4326, 3826, always_xy=True)
wgs = Transformer.from_crs(3826, 4326, always_xy=True)
profile = np.load(cache / "profile.npz")
xy = profile["centre"]
chainage = profile["s"]
forwards = np.gradient(xy, axis=0) / 10
right = forwards[:, ::-1] * [1, -1]
tree = cKDTree(xy)
classes = {
    "motorway": 12,
    "trunk": 12,
    "primary": 13,
    "secondary": 10,
    "tertiary": 9,
    "unclassified": 6,
    "residential": 6,
    "living_street": 5,
    "motorway_link": 6,
    "primary_link": 6,
    "secondary_link": 6,
    "trunk_link": 6,
}
line = json.loads(Path("src/data/track.json").read_text("utf8"))
underground = np.zeros(len(xy), dtype=bool)
for a, b, kind, v in line["sections"]:
    if kind == "tunnel":
        underground[(chainage > a + 200) & (chainage < b - 200)] = True


def collect():
    # Cheap geographic prefilter so we only project features near the route.
    grid = set()
    for a, b in zip(*wgs.transform(*xy[::40].T)):
        for dx in range(-1, 2):
            for dy in range(-1, 2):
                grid.add((int(a * 100) + dx, int(b * 100) + dy))
    proc = (
        osmium.FileProcessor(str(cache / "taiwan.osm.pbf"))
        .with_locations()
        .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
        .with_filter(osmium.filter.KeyFilter("highway", "building", "waterway"))
    )
    path = cache / "corridor.jsonl"
    count = Counter()
    with path.open("w", encoding="utf8") as f:
        for w in proc:
            if len(w.nodes) < 2:
                continue
            try:
                a, b = w.nodes[0].lon, w.nodes[0].lat
                if (int(a * 100), int(b * 100)) not in grid:
                    continue
                tags = w.tags
                if tags.get("tunnel") == "yes":
                    continue
                if (road := tags.get("highway")) in classes:
                    cat = 2 if "bridge" in tags else 1
                    size = classes[road]
                elif (kind := tags.get("waterway")) in ("river", "canal", "stream"):
                    size = {"river": 39, "canal": 7, "stream": 4}[kind]
                    cat = 3
                elif tags.get("building") and w.is_closed() and 3 < len(w.nodes) < 160:
                    if tags.get("building") in ("roof", "garage", "shed", "no"):
                        continue
                    try:
                        size = int(float(tags.get("building:levels", "0")))
                    except ValueError:
                        size = 0
                    cat = 4
                else:
                    continue
                points = [(n.lon, n.lat) for n in w.nodes]
            except osmium.InvalidLocationError:
                continue
            count[cat] += 1
            f.write(json.dumps([cat, size, points], separators=(",", ":")) + "\n")
    print("Near route", count, flush=True)


def surface_water(out, count):
    raw = shapely.from_wkb((cache / "surface-water.wkb").read_bytes())
    region = shapely.LineString(xy[::15]).buffer(960)
    shapes = shapely.get_parts(raw)
    shapely.prepare(region)
    selected = shapes[shapely.intersects(region, shapes)]

    def local_coordinates(points):
        _, k = tree.query(points)
        v = points - xy[k]
        m = chainage[k] + np.sum(forwards[k] * v, axis=1)
        offset = np.sum(right[k] * v, axis=1)
        return np.column_stack([m, offset])

    records = [[] for _ in out]
    for lake in selected:
        if lake.area < 580:
            continue
        shape = shapely.segmentize(lake.intersection(region).simplify(2.7), 35)
        plan = shapely.transform(shape, local_coordinates)
        if not plan.is_valid:
            plan = shapely.make_valid(plan)
        if plan.is_empty:
            continue
        for i in range(
            max(0, math.floor(plan.bounds[0] / 200)),
            min(len(out), math.floor(plan.bounds[2] / 200) + 1),
        ):
            start = i * 200
            if underground[min(len(underground) - 1, i * 20 + 70)]:
                continue
            block = plan.intersection(shapely.box(start, -950, start + 200, 950))
            if block.area < 14:
                continue
            faces = shapely.constrained_delaunay_triangles(
                shapely.segmentize(block, 32)
            )
            for triangle in shapely.get_parts(faces):
                if triangle.area < 1:
                    continue
                for m, x in list(triangle.exterior.coords)[:3]:
                    records[i].extend((round(m - start), round(x)))
                count[5] += 1
    for i, record in enumerate(records):
        for offset in range(0, len(record), 12000):
            out[i].append([5, 0, *record[offset : offset + 12000]])


def tiles():
    out = [[] for _ in range(1750)]
    count = Counter()
    surface_water(out, count)
    with (cache / "corridor.jsonl").open(encoding="utf8") as f:
        for row in f:
            cat, size, pts = json.loads(row)
            x, y = geo.transform(*zip(*pts))
            location = np.column_stack([x, y])
            if cat == 4:
                mid = location.mean(axis=0)
                dist, k = tree.query(mid)
                if dist > 440 or dist < 29 or underground[k]:
                    continue
                poly = shapely.oriented_envelope(shapely.Polygon(location))
                if poly.area < 52 or poly.area > 7200:
                    continue
                points = np.array(poly.exterior.coords)[:4]
                if len(points) != 4:
                    continue
                a, b = points[1] - points[0], points[2] - points[1]
                w, d = round(np.linalg.norm(a)), round(np.linalg.norm(b))
                if min(w, d) < 4:
                    continue
                ang = round(math.degrees(math.atan2(a[1], a[0]))) % 180
                center = points.mean(axis=0)
                m = round(chainage[k] + np.dot(forwards[k], center - xy[k]))
                shift = round(np.dot(right[k], center - xy[k]))
                if abs(shift) < 22 + math.hypot(w, d) * 0.5 or m < 0:
                    continue
                out[m // 200].append(
                    [cat, m % 200, shift, w, d, ang, min(60, max(0, size))]
                )
                count[cat] += 1
                continue
            # Keep connected strips of actual carriageway. Simplification in
            # metres limits payload, then segmentize so roads follow the DEM.
            shape = shapely.LineString(location).simplify(1.65)
            if shape.length < 7:
                continue
            sample = np.array(shapely.segmentize(shape, 28).coords)
            dist, k = tree.query(sample)
            extent = 990 if cat == 3 or size >= 8 else 640
            if np.min(dist) > extent:
                continue
            m = np.round(
                chainage[k] + np.sum(forwards[k] * (sample - xy[k]), axis=1)
            ).astype(int)
            shift = np.round(np.sum(right[k] * (sample - xy[k]), axis=1)).astype(int)
            prevtile = -1
            for j in range(1, len(sample)):
                if dist[j] > extent or underground[k[j]] or m[j] < 0:
                    prevtile = -1
                    continue
                tile = m[j] // 200
                if tile < 0 or tile >= len(out) or abs(m[j] - m[j - 1]) > 72:
                    prevtile = -1
                    continue
                u, v = m[j] - 200 * tile, shift[j]
                if tile == prevtile:
                    out[tile][-1].extend([int(u), int(v)])
                else:
                    out[tile].append(
                        [
                            cat,
                            size,
                            int(m[j - 1] - 200 * tile),
                            int(shift[j - 1]),
                            int(u),
                            int(v),
                        ]
                    )
                prevtile = tile
                count[cat] += 1
    print("Final features", count, flush=True)
    # Each tile begins with a 32-bit index into signed 16-bit records. Record
    # length, type and parameters are followed by (station offset,lateral) pairs.
    offsets = []
    data = []
    for tile in out:
        offsets.append(len(data))
        for item in tile:
            data.extend([len(item), *item])
    offsets.append(len(data))
    path = Path("public/terrain/corridor.bin")
    path.write_bytes(
        np.array([len(out), *offsets], dtype="<i4").tobytes()
        + np.array(data, dtype="<i2").tobytes()
    )
    print(path, path.stat().st_size, "bytes")


if __name__ == "__main__":
    if not (cache / "corridor.jsonl").exists():
        collect()
    tiles()
