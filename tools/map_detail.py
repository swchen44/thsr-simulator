"""Prepare additional OpenStreetMap detail for zooming, plus surface water in 3D.
The first two zoom levels use the raster relief alone. Store nearby major
roads and rivers as compact Web Mercator paths and bilingual settlement names.
"""

import json
import math
from collections import Counter
from pathlib import Path

import numpy as np
import osmium
import shapely
from pyproj import Transformer

cache = Path("scratch")
pbf = str(cache / "taiwan.osm.pbf")
public = Path("public/terrain")
detail = cache / "regional-detail.json"
lakes = cache / "surface-water.wkb"
roads = {"motorway": 1, "trunk": 2, "primary": 3, "secondary": 4}
places = {"city": 1, "town": 2, "suburb": 3}
waters = [
    ("natural", "water"),
    ("waterway", "riverbank"),
    ("landuse", "reservoir"),
    ("landuse", "basin"),
]
mercator = Transformer.from_crs(4326, 3857, always_xy=True)
local = Transformer.from_crs(4326, 3826, always_xy=True)
world = 2 * math.pi * 6378137


# Sixteen subpixels per pixel at zoom 10, approximately 8.7 metres on this route.
def project(lon, lat):
    x, y = mercator.transform(lon, lat)
    return ((np.asarray(x) / world + 0.5) * 262144 - 850 * 256) * 16, (
        (0.5 - np.asarray(y) / world) * 262144 - 436 * 256
    ) * 16


def collect():
    if detail.exists() and lakes.exists():
        return
    shapes = []
    names = []
    water = []
    count = Counter()
    factory = osmium.geom.WKBFactory()
    types = osmium.osm.NODE | osmium.osm.WAY | osmium.osm.AREA
    tags = waters + [("waterway", "river"), ("waterway", "canal"), ("railway", "rail")]
    tags += [("highway", k) for k in roads] + [("place", k) for k in places]
    proc = (
        osmium.FileProcessor(pbf)
        .with_locations()
        .with_areas(osmium.filter.TagFilter(*waters))
    )
    proc = proc.with_filter(osmium.filter.EntityFilter(types)).with_filter(
        osmium.filter.TagFilter(*tags)
    )
    for item in proc:
        t = item.tags
        if item.is_area():
            if not any(t.get(k) == v for k, v in waters):
                continue
            try:
                p = shapely.from_wkb(factory.create_multipolygon(item))
                if not p.is_valid:
                    p = shapely.make_valid(p)
                if p.area > 3.0e-8:
                    water.append(
                        shapely.transform(p, local.transform, interleaved=False)
                    )
                    count["area"] += 1
            except (RuntimeError, ValueError, shapely.errors.GEOSException):
                continue
        elif item.is_node():
            if t.get("place") not in places:
                continue
            zh = t.get("name:zh-Hant") or t.get("name:zh") or t.get("name")
            en = t.get("name:en")
            if not zh or not en or len(en) > 28:
                continue
            x, y = project(item.location.lon, item.location.lat)
            if 0 < x < 40960 and 0 < y < 53248:
                names.append([int(x), int(y), places[t["place"]], en, zh])
                count["names"] += 1
        elif item.is_way() and len(item.nodes) > 1:
            kind = roads.get(t.get("highway"))
            if t.get("waterway") in ("river", "canal"):
                kind = 5 if t["waterway"] == "river" else 6
            if t.get("railway") == "rail":
                kind = 7
            if not kind:
                continue
            try:
                points = [(n.lon, n.lat) for n in item.nodes]
            except osmium.InvalidLocationError:
                continue
            if not (119.2 < points[0][0] < 122.5 and 21.7 < points[0][1] < 25.5):
                continue
            x, y = project(*zip(*points))
            line = shapely.LineString(np.column_stack([x, y])).simplify(2.6)
            if line.length < 1:
                continue
            shapes.append([kind, np.rint(np.array(line.coords)).astype(int).tolist()])
            count[kind] += 1
    print(count, flush=True)
    detail.write_text(
        json.dumps([names, shapes], ensure_ascii=False, separators=(",", ":")), "utf-8"
    )
    lakes.write_bytes(shapely.to_wkb(shapely.GeometryCollection(water)))


def make():
    collect()
    names, shapes = json.loads(detail.read_text("utf-8"))
    out = []
    names.sort(key=lambda p: p[2])
    for kind in range(1, 8):
        lines = [shapely.LineString(coords) for k, coords in shapes if k == kind]
        merged = shapely.line_merge(shapely.MultiLineString(lines))
        for path in shapely.get_parts(merged):
            path = path.simplify(2.3)
            if path.length < 6:
                continue
            vertices = np.rint(np.array(path.coords)).astype(int).clip(0, 65535)
            if len(vertices) > 1:
                out.extend([kind, len(vertices), *vertices.flatten().tolist()])
    np.asarray(out, dtype="<u2").tofile(public / "detail.bin")
    (public / "places.json").write_text(
        json.dumps(names, separators=(",", ":"), ensure_ascii=False) + "\n", "utf-8"
    )
    print(len(out) * 2, "bytes", len(names), "place names")


if __name__ == "__main__":
    make()
