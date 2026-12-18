"""Extract coast, transport and settlement masks from a Geofabrik Taiwan PBF.
These inputs are used for the offline relief map and 3D scenery placement.
"""

import math
from collections import Counter
from pathlib import Path

import numpy as np
import osmium
import shapely as sh
from elevation import X0, X1, Y0, Y1, N
from PIL import Image, ImageDraw

size = ((X1 - X0) * 256, (Y1 - Y0) * 256)
masks = {
    k: Image.new("L", size)
    for k in (
        "land",
        "roads",
        "water",
        "density",
        "settled",
        "industry",
        "forest",
        "fields",
        "border",
        "rail",
    )
}
draw = {k: ImageDraw.Draw(v) for k, v in masks.items()}
coast = []
cache = Path("scratch")
scale = N * 256 / 360


def coord(n):
    return (n.lon + 180) * scale - X0 * 256, (N / 2 - Y0) * 256 - math.asinh(
        math.tan(math.radians(n.lat))
    ) * N * 128 / math.pi


def process():
    types = Counter()
    roads = {
        "motorway": 240,
        "trunk": 190,
        "primary": 150,
        "secondary": 110,
        "tertiary": 88,
        "unclassified": 55,
        "residential": 68,
        "living_street": 60,
    }
    landuse = {
        "residential": "settled",
        "commercial": "settled",
        "industrial": "industry",
        "forest": "forest",
        "farmland": "fields",
        "orchard": "fields",
        "reservoir": "water",
        "basin": "water",
    }
    features = [
        *{"highway": roads, "landuse": landuse}.items(),
        ("natural", ["coastline", "wood", "water"]),
        ("waterway", ["river", "riverbank", "canal"]),
        ("railway", ["rail"]),
        ("admin_level", ["4", "5", "6"]),
    ]
    tags = [(k, v) for k, values in features for v in values]
    proc = (
        osmium.FileProcessor(str(cache / "taiwan.osm.pbf"))
        .with_locations()
        .with_filter(osmium.filter.EntityFilter(osmium.osm.WAY))
        .with_filter(osmium.filter.TagFilter(*tags))
    )
    for i, w in enumerate(proc):
        if i % 200000 == 0:
            print(i, types, flush=True)
        if len(w.nodes) < 2:
            continue
        try:
            p0 = coord(w.nodes[0])
            if not (-300 < p0[0] < size[0] + 300 and -300 < p0[1] < size[1] + 300):
                continue
            points = [coord(n) for n in w.nodes]
        except osmium.InvalidLocationError:
            continue
        tags = w.tags
        if (road := tags.get("highway")) in roads:
            if road in ("residential", "living_street", "unclassified"):
                draw["density"].line(
                    points, fill=200 if road != "unclassified" else 100
                )
            else:
                draw["roads"].line(
                    points,
                    fill=roads[road],
                    width=2 if road in ("motorway", "trunk") else 1,
                )
            types["roads"] += 1
        elif tags.get("natural") == "coastline":
            coast.append(sh.LineString(points))
            types["coast"] += 1
        elif tags.get("railway") == "rail":
            draw["rail"].line(points, fill=170)
        elif tags.get("waterway") in ("river", "canal"):
            draw["water"].line(points, fill=155 if tags["waterway"] == "river" else 70)
        elif (
            (k := tags.get("landuse")) in landuse
            or tags.get("natural") in ("water", "wood")
            or tags.get("waterway") == "riverbank"
        ):
            kind = landuse.get(
                k, "forest" if tags.get("natural") == "wood" else "water"
            )
            if w.is_closed() and len(points) > 2:
                draw[kind].polygon(points, fill=255)
            elif kind == "water":
                draw["water"].line(points, fill=180)
            types[kind] += 1
        elif tags.get("admin_level") in ("4", "5", "6"):
            draw["border"].line(points, fill=140)
    islands = list(sh.get_parts(sh.polygonize(coast)))
    print(len(islands), "coast polygons", types)
    for poly in islands:
        if poly.area > 1:
            draw["land"].polygon(list(poly.exterior.coords), fill=255)
    for k, img in masks.items():
        img.save(cache / (k + ".png"))
    print("land pixels", np.asarray(masks["land"]).sum() / 255)
    assert np.asarray(masks["land"]).sum() / 255 > 1500000


if __name__ == "__main__":
    process()
