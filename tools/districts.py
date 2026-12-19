"""Generate small station districts from the same Geofabrik extract as the line.

The working grid is EPSG:3826. Store offsets to the right and back relative
to the southbound track at each station to preserve detail in GPU buffers.
"""

import json
from pathlib import Path

import numpy as np
import osmium
import shapely
from pyproj import Transformer

stations = json.loads(Path("src/data/track.json").read_text(encoding="utf8"))[
    "stations"
]
cache = Path("scratch")
source = cache / "taiwan.osm.pbf"
records = cache / "districts.jsonl"
project = Transformer.from_crs(4326, 3826, always_xy=True)


def axes(m):
    """Match Alignment.frame, including the southbound rail's 2.25 m offset."""
    rows = np.fromfile("public/terrain/centre.bin", dtype="<i4").reshape(-1, 3)[
        :, [0, 2]
    ]

    def point(at):
        u = (at + 600) / 50
        j = int(u)
        t = u - j
        a, b, c, d = rows[j - 1 : j + 3] * 0.01
        return b + 0.5 * t * (
            c - a + t * (2 * a - 5 * b + 4 * c - d + t * (-a + 3 * b - 3 * c + d))
        )

    f = point(m + 2) - point(m - 2)
    f /= np.linalg.norm(f)
    right = np.array([f[1], -f[0]])
    return point(m) + 2.25 * right, np.array([right, -f]).T


def local_features():
    basis = [axes(s["m"]) for s in stations]
    with records.open(encoding="utf8") as data:
        for line in data:
            i, ref, tags, pts = json.loads(line)
            center, basis_vectors = basis[i]
            x, y = project.transform(*zip(*pts))
            offsets = (np.column_stack((x, y)) - center) @ basis_vectors
            yield i, ref, tags, offsets


def collect():
    grid = {}
    keys = [
        "building",
        "building:part",
        "highway",
        "railway",
        "amenity",
        "leisure",
        "landuse",
        "natural",
        "waterway",
        "man_made",
        "tourism",
        "shop",
        "place",
        "public_transport",
        "aeroway",
        "power",
        "historic",
    ]
    for i, stop in enumerate(stations):
        lon, lat = int(stop["lon"] * 100), int(stop["lat"] * 100)
        for x in range(lon - 2, lon + 3):
            for y in range(lat - 2, lat + 3):
                grid[x, y] = i

    proc = (
        osmium.FileProcessor(str(source))
        .with_locations()
        .with_filter(osmium.filter.EntityFilter(osmium.osm.NODE | osmium.osm.WAY))
        .with_filter(osmium.filter.KeyFilter(*keys))
    )
    with records.open("w", encoding="utf8") as out:
        for obj in proc:
            way = obj.is_way()
            if way and len(obj.nodes) < 2:
                continue
            try:
                n = obj.nodes[0] if way else obj
                i = grid.get((int(n.lon * 100), int(n.lat * 100)))
                if i is None:
                    continue
                if not way and not any(
                    k in obj.tags
                    for k in ("name", "natural", "railway", "man_made", "tourism")
                ):
                    continue
                pts = [(v.lon, v.lat) for v in obj.nodes] if way else [(n.lon, n.lat)]
            except osmium.InvalidLocationError:
                continue
            json.dump(
                [i, obj.id if way else -obj.id, dict(obj.tags), pts],
                out,
                separators=(",", ":"),
                ensure_ascii=False,
            )
            out.write("\n")


# Standalone architecture replaces these OSM solids. Building parts, road
# surfaces, transit decks and plazas must not be extruded a second time.
custom = {
    0: {233331393, 556511660, 704112766},
    1: {23641610, 204711206, 204711207, 605982572, 605982576, 160703408, 829224981},
    2: {232201616, 818694787, 336075158, 232201644, 1009841819, 1009841820, 233076405},
    3: {23547222, 560119012, 560119011, 286209551, 609175001, 823329784, 823329783},
    4: {321663134, 321663135, 371983463, 321663073, 607087697, 1562416100},
    5: {393303365, 194146303, 317318071, 317318073},
    6: {544377825, 862779522, 337921979},
    7: {407489847, 407489848, 1120964172},
    8: {580143150},
    9: {566725619, 286901503, 702839579, 1102978113, 1102976886},
    10: {266850895, 316034163, 967436877, 1031589519, 839246161},
    11: {111991261, 303296097, 111991264, 382872848},
}
ways = {
    "motorway": 12,
    "trunk": 12,
    "primary": 13,
    "secondary": 11,
    "tertiary": 9,
    "unclassified": 6,
    "residential": 6,
    "living_street": 5,
    "service": 4.6,
    "motorway_link": 6,
    "trunk_link": 6,
    "primary_link": 6,
    "secondary_link": 5,
    "tertiary_link": 5,
    "pedestrian": 4,
    "footway": 2,
    "cycleway": 2.4,
}


def number(value):
    try:
        return float(str(value).split(";")[0].lower().rstrip(" m"))
    except ValueError:
        return 0


def appearance(i, ref, tags, area):
    b = tags.get("building")
    height = number(tags.get("height"))
    levels = number(tags.get("building:levels"))
    if not levels and not height:
        if b in ("industrial", "warehouse", "factory", "hangar"):
            levels = 2
        elif b in ("garage", "garages", "shed", "hut", "service") or area < 58:
            levels = 1
        elif (
            i in (0, 1, 2, 3, 4, 11)
            and area > 650
            and b in ("office", "apartments", "hotel", "residential")
        ):
            levels = 8 + ref % 8
        elif b in ("commercial", "retail", "school", "hospital"):
            levels = 3 + ref % 4
        else:
            levels = 2 + ref % (5 if i in (0, 1, 2, 4, 11) else 3)
    office = b in ("office", "commercial", "hotel", "hospital", "civic", "public")
    plant = b in ("industrial", "warehouse", "factory", "hangar", "shed", "garages")
    if not height:
        height = levels * (4.6 if plant else 3.85 if office else 3.28) + 0.7
    kind = 2 if plant else 3 if b == "retail" else 1 if office else 0
    if b == "parking" or tags.get("parking") == "multi-storey":
        kind = 4
    return kind, round(min(260, max(2.5, height)) * 10)


def coords(shape):
    pts = (
        list(shape.exterior.coords)[:-1]
        if shape.geom_type == "Polygon"
        else list(shape.coords)
    )
    return [round(component * 2) for point in pts for component in point]


def generate():
    zones = [{"buildings": [], "roads": [], "rails": [], "areas": []} for _ in stations]
    box = shapely.box(-800, -800, 800, 800)
    for i, ref, t, pts in local_features():
        if ref < 1 or ref in custom[i] or len(pts) < 2:
            continue
        if np.any(pts.min(axis=0) > 800) or np.any(pts.max(axis=0) < -800):
            continue
        if (
            t.get("location") in ("underground", "indoor")
            or t.get("tunnel") not in (None, "no")
            or number(t.get("layer")) < 0
            or number(t.get("level")) < 0
            or "indoor" in t
            or t.get("covered") == "yes"
        ):
            continue
        zone = zones[i]
        closed = len(pts) > 3 and np.array_equal(pts[0], pts[-1])
        kind = t.get("building")
        highway = t.get("highway")
        rail = t.get("railway")
        if closed and kind:
            if (
                kind in ("roof", "no", "bridge", "construction", "carport", "corridor")
                or "building:part" in t
                or "地下" in t.get("name", "")
                or t.get("name") == "Xpark"
            ):
                continue
            shape = shapely.Polygon(pts)
            if shape.area < 22 or shape.area > 75000:
                continue
            center = shape.centroid
            x, z = center.x, center.y
            if abs(x) > 800 or abs(z) > 800 or (i >= 4 and abs(x) < 26):
                continue
            if (i == 2 and -240 < x < -140 and -75 < z < 90) or (
                i == 3 and abs(x) < 37 and abs(z) < 63
            ):
                continue
            # Coarsen distant city blocks, keeping the nearest street walls.
            far = max(abs(x), abs(z)) > 435
            if far and shape.area < (135 if i in (0, 1, 2, 4, 11) else 62):
                continue
            shape = shape.simplify(2.5 if far else 0.95)
            if not shape.is_valid or shape.is_empty:
                continue
            style, height = appearance(i, ref, t, shape.area)
            if (i == 1 and -135 < x < -45 and abs(z) < 120) or (
                i == 0 and ref == 1563065478
            ):
                style = 5
                height = 38
            zone["buildings"].append([style, height, ref % 4093, *coords(shape)])
            continue
        area = None
        if closed:
            if t.get("natural") == "water" or t.get("waterway") == "riverbank":
                area = 2
            elif t.get("amenity") in ("parking", "motorcycle_parking"):
                area = 3
            elif t.get("leisure") == "pitch":
                area = 4
            elif t.get("leisure") in ("park", "garden") or t.get("landuse") in (
                "grass",
                "forest",
                "village_green",
            ):
                area = 1
            elif (
                highway == "pedestrian"
                and t.get("area") == "yes"
                or t.get("place") == "square"
            ):
                area = 5
        if area:
            shape = shapely.Polygon(pts)
            if shape.area < 65 or not shape.is_valid:
                continue
            for piece in shapely.get_parts(shape.intersection(box)):
                if piece.geom_type == "Polygon" and piece.area > 65:
                    zone["areas"].append([area, *coords(piece.simplify(1.3))])
            continue
        if highway in ways and t.get("area") != "yes":
            w = ways[highway]
            if t.get("oneway") == "yes" and w > 6:
                w *= 0.68
            lanes = number(t.get("lanes"))
            if lanes:
                w = min(24, max(3.4, 3.32 * lanes + 0.55))
            if w < 5 and (
                np.min(np.max(np.abs(pts), axis=1)) > 405
                or t.get("service") == "parking_aisle"
            ):
                continue
            base = 0
            if "bridge" in t and number(t.get("layer")) > 0:
                base = 7 if highway == "footway" else min(12, 6 * number(t["layer"]))
            # Wide pedestrian streets are still pedestrian. Preserve the
            # physical width without making the renderer guess from it.
            non_motorised = highway in ("pedestrian", "footway", "cycleway")
            header = [round(w * (-2 if non_motorised else 2)), round(base)]
            dest = zone["roads"]
        elif rail in ("rail", "subway", "light_rail", "narrow_gauge"):
            if rail == "rail" and (t.get("gauge") != "1067" or i in (0, 1, 2, 3)):
                continue
            if rail == "subway" and (
                i not in (2, 3, 6) or (i != 6 and "bridge" not in t)
            ):
                continue
            height = {2: 14, 3: 12, 4: 9, 6: 8 if rail == "subway" else 0, 10: 10}.get(
                i, 0
            )
            header = [
                2 if rail == "narrow_gauge" else 1 if rail == "subway" else 0,
                height,
            ]
            dest = zone["rails"]
        else:
            continue
        shape = shapely.LineString(pts).simplify(0.95)
        for line in shapely.get_parts(shape.intersection(box)):
            if line.geom_type != "LineString" or line.length < 2:
                continue
            dest.append([*header, *coords(line)])
    path = Path("public/terrain/districts")
    path.mkdir(parents=True, exist_ok=True)
    for i, zone in enumerate(zones):
        name = stations[i]["en"].lower()
        text = json.dumps(zone, separators=(",", ":")) + "\n"
        (path / (name + ".json")).write_bytes(text.encode("ascii"))
        print(name, {k: len(v) for k, v in zone.items()}, len(text))


if __name__ == "__main__":
    if not records.exists():
        collect()
    generate()
