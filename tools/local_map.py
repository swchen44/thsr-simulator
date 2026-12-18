"""Extract OSM street blocks, station trackwork and water for the close map.
Coordinates use 1/256 of a zoom-10 Mercator pixel, about half a metre.
"""

import json
from collections import Counter
from pathlib import Path

import numpy as np
import osmium
import shapely
from map_detail import cache, lakes, local, pbf, project, public
from pyproj import Transformer
from scipy.spatial import cKDTree

wgs = Transformer.from_crs(3826, 4326, always_xy=True)


def thsr_way(tags):
    return any(
        label in value
        for value in tags.values()
        for label in ("高鐵", "高速鐵路", "THSR")
    )


def trackwork():
    path = cache / "raildetail-v2.json"
    if not path.exists():
        types = osmium.filter.TagFilter(
            ("railway", "rail"),
            ("railway", "platform"),
            ("public_transport", "platform"),
        )
        proc = (
            osmium.FileProcessor(pbf)
            .with_locations()
            .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
            .with_filter(types)
        )
        objects = []
        for w in proc:
            tags = dict(w.tags)
            if len(w.nodes) < 2 or tags.get("bus") == "yes":
                continue
            if (
                tags.get("railway") == "rail"
                and tags.get("gauge") != "1435"
                and not thsr_way(tags)
            ):
                continue
            try:
                objects.append((w.id, tags, [(n.lon, n.lat) for n in w.nodes]))
            except osmium.InvalidLocationError:
                continue
        path.write_text(json.dumps(objects, ensure_ascii=False), "utf-8")
    return json.loads(path.read_text("utf-8"))


def stopping_tracks(ways):
    # Through trains stay on the two principal route relations. For trains
    # calling at the intermediate stations, trace the adjacent platform loop.
    refs = [
        [[593876980], [593876986]],
        [[500406361], [500402405]],
        [[593886860], [593886863]],
        [[500436550], [706686412, 500436549]],
        [[197639103], [197639099]],
        [[197649651], [197649649]],
        [[197654509], [197654511]],
        [[197614585], [197614588]],
    ]
    by_id = {i: points for i, _, points in ways}
    data = json.loads(Path("src/data/track.json").read_text("utf-8"))
    loops = []
    for index, name in enumerate(("south", "north")):
        route = np.asarray(data[name])
        xy = np.column_stack(local.transform(*route[:, 1:].T))
        path = shapely.LineString(xy)
        distance = np.r_[0, np.cumsum(np.linalg.norm(np.diff(xy, axis=0), axis=1))]
        tracks = []
        for i, pair in enumerate(refs):
            pts = np.asarray([pt for ident in pair[index] for pt in by_id[ident]])
            projected = shapely.points(np.column_stack(local.transform(*pts.T)))
            s = np.interp(
                shapely.line_locate_point(path, projected), distance, route[:, 0]
            )
            ordered = sorted(
                {(round(d, 2), lon, lat) for d, (lon, lat) in zip(s, pts.tolist())}
            )
            assert ordered[0][0] < data["stations"][3 + i]["m"] < ordered[-1][0]
            tracks.append(ordered)
        loops.append(tracks)
    Path("src/data/loops.json").write_text(
        json.dumps(loops, separators=(",", ":")) + "\n", "utf-8"
    )


def make():
    xy = np.load(cache / "profile.npz")["centre"]
    tree = cKDTree(xy[::2])
    out = []
    count = Counter()

    def emit(kind, size, pts):
        if len(pts) < 2:
            return
        p = np.rint(np.stack(project(*zip(*pts)), axis=-1) * 16).astype(int)
        if len(p) > 30000 or np.abs(np.diff(p, axis=0)).max() > 32767:
            mid = len(p) // 2
            if len(p) == 2:
                return
            emit(kind, size, pts[: mid + 1])
            emit(kind, size, pts[mid:])
            return
        origin = p[0] // 256
        delta = np.diff(p, axis=0, prepend=[origin * 256])
        out.extend([kind, size, len(p), *origin.tolist(), *delta.flatten().tolist()])
        count[kind] += 1

    with (cache / "corridor.jsonl").open(encoding="utf-8") as file:
        for row in file:
            kind, size, pts = json.loads(row)
            point = local.transform(*pts[len(pts) // 2])
            if tree.query(point)[0] > 1200:
                continue
            if kind == 4:
                p = shapely.Polygon(pts).simplify(0.000013)
                if p.geom_type != "Polygon" or p.area < 4e-9:
                    continue
                emit(4, max(0, min(size, 80)), list(p.exterior.coords))
            else:
                path = shapely.LineString(pts).simplify(0.000011)
                emit(kind, min(11, size) if kind == 3 else size, list(path.coords))

    region = shapely.LineString(xy[::20]).buffer(1470)
    shapely.prepare(region)
    water = shapely.get_parts(shapely.from_wkb(lakes.read_bytes()))
    for lake in water[shapely.intersects(region, water)]:
        if lake.area < 90:
            continue
        geom = shapely.transform(
            region.intersection(lake).simplify(1.8), wgs.transform, interleaved=False
        )
        for part in shapely.get_parts(geom):
            if part.geom_type == "Polygon":
                emit(5, 0, list(part.exterior.coords))
    ways = trackwork()
    stopping_tracks(ways)
    for ident, tags, pts in ways:
        if tags.get("railway") == "rail":
            if not thsr_way(tags):
                continue
            if tags.get("railway:preserved") == "yes":
                continue
            emit(6, 1 if tags.get("tunnel") == "yes" else 0, pts)
        else:
            mid = local.transform(*pts[len(pts) // 2])
            if tree.query(mid)[0] < 35:
                emit(7, 0, pts)
    data = np.asarray(out, dtype="<i2")
    data.tofile(public / "local.bin")
    print(count, data.nbytes, "bytes")


if __name__ == "__main__":
    make()
