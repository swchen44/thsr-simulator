"""Editable landmark shells for the THSR route.

Run in Blender background mode from the repository root. No rendering,
external textures or add-ons are needed. Pass -- --blend for editable
copies in scratch/blender/, or -- --station taipei to rebuild one model.
"""

import argparse
import sys
from math import cos, pi, radians, sin, tau
from pathlib import Path

import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--blend", action="store_true")
parser.add_argument("--station", choices=("taipei", "hsinchu", "miaoli", "tainan"))
args = parser.parse_args(
    sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
)


def finish(name, tint, rough=0.49, metal=0.15):
    mat = bpy.data.materials.new(name)
    color = tuple((v / 255) ** 2.2 for v in bytes.fromhex(tint)) + (1,)
    mat.diffuse_color = color
    mat.metallic = metal
    mat.roughness = rough
    if not mat.node_tree:
        mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    return mat


def frame(x, z, angle):
    """Same origin and yaw as site.frame. Blender is Z up, Three is Y up."""
    c, s = cos(radians(angle)), sin(radians(angle))

    def at(u, y, v):
        return (x + c * u + s * v, -z + s * u - c * v, y)

    return at


def add(name, data, mat):
    data.materials.append(mat)
    obj = bpy.data.objects.new(name, data)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def surface(name, rows, mat, smooth=False):
    verts, quads = [], []
    for patch in rows:
        prev = None
        for row in patch:
            start = len(verts)
            verts.extend(row)
            if prev is not None:
                for j in range(start - prev - 1):
                    a, b = prev + j, start + j
                    quads.append((a, a + 1, b + 1, b))
            prev = start
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], quads)
    if smooth:
        for face in mesh.polygons:
            face.use_smooth = True
    mesh.update()
    return add(name, mesh, mat)


def pipes(name, paths, radius, mat, resolution=0):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = radius
    curve.bevel_resolution = resolution
    curve.use_fill_caps = True
    for line in paths:
        points = list(line)
        spline = curve.splines.new("POLY")
        spline.points.add(len(points) - 1)
        for vert, xyz in zip(spline.points, points):
            vert.co = (*xyz, 1)
    add(name, curve, mat)


def lin(a, b, n):
    return [a + (b - a) * k / n for k in range(n + 1)]


def taipei():
    # Four pitched tiled planes surrounding the roof lantern. Increase the
    # eave height at the four corners and ease the slope towards the gutter.
    tile = finish("Glazed clay tiles", "bb472c", 0.48, 0.08)
    crest = finish("Terracotta ridges", "d86442", 0.35, 0.12)
    jade = finish("Eave fascia", "805146")
    ivory = finish("Pale coping", "f2debd", 0.36, 0.25)
    glass = finish("Lantern glass", "60777c", 0.19, 0.48)
    at = frame(21, 3, -90)
    faces, bands, ribs, hips, lips, borders = [], [], [], [], [], []

    def edge(i, u, t, lift=0):
        w = 80 - 34 * t
        d = 63 - 34 * t
        x, z = [(w * u, d), (w, -d * u), (-w * u, -d), (-w, d * u)][i]
        h = 30.4 + 13.6 * t**1.38 + 1.4 * abs(u) ** 6 * (1 - t) ** 2 + lift
        return at(x, h, z)

    for i in range(4):
        width = 32 if i % 2 == 0 else 26
        rows = lin(0, 1, 13)
        cols = lin(-1, 1, width)
        faces.append([[edge(i, u, t) for u in cols] for t in rows])
        # Lines follow the fall of water, never fan across the hip joints.
        for s in range(-width * 2 + 1, width * 2):
            x = s * (80 if i % 2 == 0 else 63) / (2 * width)
            length = min(1, ((80 if i % 2 == 0 else 63) - abs(x)) / 34)
            if length < 0.04:
                continue
            ribs.append(
                [
                    edge(i, x / ((80 if i % 2 == 0 else 63) - 34 * t), t, 0.025)
                    for t in lin(0, length, 8)
                ]
            )
        hips.append([edge(i, 1, t, 0.16) for t in rows])
        bands.append(
            [
                [edge(i, u, t, dy) for u in cols]
                for t, dy in [(0, 0), (0, -1.03), (0.105, -1.65)]
            ]
        )
        for t, y in [(0, 0.08), (0, -0.95), (1, 0.12)]:
            lips.append([edge(i, u, t, y) for u in cols])
        borders.append(
            [
                [edge(i, u, t, dy) for u in cols]
                for t, dy in [(1, 0), (1, 0.95), (1.035, 0.6), (1.035, -0.3)]
            ]
        )
    surface("Hip roof", faces, tile, True)
    surface("Recessed soffit", bands, jade)
    surface("Open ridge", borders, ivory)
    pipes("Tile seams", ribs, 0.102, crest)
    pipes("White hips", hips, 0.46, ivory, 2)
    pipes("Eave rims", lips, 0.215, ivory, 1)

    def top(x, z):
        return at(x, 43.55 + 1.73 * (1 - abs(z / 29)), z)

    surface(
        "Atrium lantern",
        [[[top(x, z) for x in (-46, 46)] for z in (29, 0, -29)]],
        glass,
    )
    pipes(
        "Lantern frames",
        [[top(x, z) for z in (-29, 0, 29)] for x in lin(-46, 46, 25)]
        + [[top(x, z) for x in (-46, 46)] for z in lin(-29, 29, 16)],
        0.23,
        ivory,
    )


def hsinchu():
    # Two opposing steel shells. At the front of each shell the high end
    # cantilevers over the entrance while the other corner meets the ground.
    zinc = finish("Satin zinc", "b5c3d1", 0.34, 0.55)
    seams = finish("Standing seams", "d9dfe2", 0.28, 0.52)
    frame_color = finish("Exposed steel", "818d95", 0.48, 0.46)
    soffit = finish("Shadowed underside", "68717a", 0.52, 0.33)
    fascia = finish("Perimeter rim", "e7e7dc", 0.32, 0.31)
    panels, seams_list, rims, edgewalls, underside, truss, diagonals = (
        [],
        [],
        [],
        [],
        [],
        [],
        [],
    )
    for sign in (1, -1):
        at = frame(0, -10, -90 * sign)

        def skin(t, v, dy=0, at=at):
            # t is measured along the rail. v runs from platform to street.
            u = -57 + 113 * t + v * (4.5 - 4.5 * t)
            d = 17.4 + v * (30 + 10 * (1 - t))
            inner = 26.95 + 1.95 * sin(t * pi)
            outer = 25.7 + 2.1 * sin(t * pi) - 25.2 * t**2.84
            return at(
                u + v * dy * 0.24 * t,
                inner * (1 - v) + outer * v + 2.95 * sin(v * pi) + dy,
                d,
            )

        cols = lin(0, 1, 32)
        rows = lin(0, 1, 12)
        panels.append([[skin(t, v) for t in cols] for v in reversed(rows)])
        underside.append([[skin(t, v, -0.53) for t in cols] for v in rows])
        for t in lin(0, 1, 52):
            seams_list.append([skin(t, v, 0.018) for v in rows])
        for v in (0.25, 0.5, 0.75):
            seams_list.append([skin(t, v, 0.026) for t in cols])
        edgewalls.append([[skin(t, 1, y) for t in cols] for y in (0, -0.57)])
        for t in (0, 1):
            edgewalls.append([[skin(t, v, y) for v in rows] for y in (0, -0.57)])
        rims.append([skin(t, 1, -0.27) for t in cols])
        for v in (0.21, 0.74, 0.98):
            truss.extend([[skin(t, v, y) for t in cols] for y in (-0.55, -1.73)])
            for j in range(32):
                diagonals.append(
                    [
                        skin(cols[j], v, -0.55),
                        skin(cols[j] + 1 / 64, v, -1.73),
                        skin(cols[j + 1], v, -0.55),
                    ]
                )
        for t in lin(0, 1, 13):
            truss.append([skin(t, v, -0.63) for v in rows])
    surface("Folded steel skin", panels, zinc, True)
    surface("Soffits", underside, soffit, True)
    surface("Exposed edges", edgewalls, fascia)
    pipes("Folds", seams_list, 0.069, seams)
    pipes("Edge girder", rims, 0.32, fascia, 1)
    pipes("Steel chords", truss, 0.158, frame_color)
    pipes("Web braces", diagonals, 0.095, seams)


def miaoli():
    # Round House, Houlong. The ring roof slopes down over the eaves. A
    # raised white annulus surrounds a separate glazed oculus in the centre.
    at = frame(-118, -316, 36)
    plaster = finish("Warm limewash", "dab592", 0.78, 0.01)
    roof = finish("Grey tiles", "6f6b63", 0.64, 0.15)
    edge = finish("Ridge caps", "aea69a", 0.60, 0.18)
    stone = finish("Split stone plinth", "685955", 0.78, 0.04)
    glass = finish("Circular skylight", "365974", 0.26, 0.47)
    trim = finish("Clerestory", "e7e4da", 0.37, 0.32)
    timber = finish("Cedar shutters", "493430", 0.65, 0.02)
    angles = lin(0, tau, 96)

    def pt(r, y, a):
        return at(r * sin(a), y, r * cos(a))

    def lathe(name, profile, mat):
        surface(name, [[[pt(r, h, a) for a in angles] for r, h in profile]], mat, True)

    lathe("Drum", [(17, 0), (17.55, 1.85), (17.25, 11.6)], plaster)
    lathe("Foundation", [(17.64, 0.18), (17.64, 1.78), (17.52, 1.93)], stone)
    lathe(
        "Annular canopy",
        [
            (17.2, 11.58),
            (20.48, 11.17),
            (20.48, 11.49),
            (18.9, 11.73),
            (16, 12.67),
            (13.35, 14.31),
            (12.85, 14.38),
        ],
        roof,
    )
    lathe(
        "White parapet",
        [
            (12.64, 14.12),
            (12.64, 15.02),
            (13.2, 15.09),
            (13.2, 15.45),
            (8.62, 15.45),
            (8.62, 14.87),
        ],
        trim,
    )
    lathe(
        "Glazed dome",
        [
            (8.62, 14.87),
            (8.63, 15.5),
            (6.96, 16.27),
            (4.6, 16.93),
            (2.37, 17.26),
            (0.01, 17.37),
        ],
        glass,
    )
    pipes(
        "Tiled ribs",
        [
            [
                pt(r, y, a)
                for r, y in [(20.4, 11.55), (19, 11.77), (16, 12.74), (13.5, 14.28)]
            ]
            for a in lin(0, tau, 160)[:-1]
        ],
        0.08,
        edge,
    )
    pipes(
        "Skylight mullions",
        [
            [
                pt(r, h, a)
                for r, h in [
                    (8.63, 15.51),
                    (6.93, 16.3),
                    (4.6, 16.99),
                    (2.37, 17.31),
                    (0.01, 17.42),
                ]
            ]
            for a in lin(0, tau, 24)[:-1]
        ]
        + [
            [pt(r, h, a) for a in angles]
            for r, h in [(8.63, 15.53), (6.93, 16.29), (4.6, 16.95), (2.37, 17.27)]
        ],
        0.071,
        stone,
    )
    openings = []
    for i in range(32):
        a = i * tau / 32
        for h in [4.53, 8.19] if i % 2 else [8.19]:
            openings.append(
                [
                    [pt(17.57, y, b) for b in (a - 0.021, a + 0.021)]
                    for y in (h, h + 1.33)
                ]
            )
    surface("Narrow windows", openings, timber)
    # A recessed arch and its projecting stone surround.
    arch = (
        [(-1.63, 0.26)]
        + [(1.63 * cos(t), 3.57 + 1.63 * sin(t)) for t in lin(pi, 0, 20)]
        + [(1.63, 0.26)]
    )
    surface(
        "Gateway",
        [[[at(u, y, 18.12) for u, y in arch], [at(u, 0.24, 18.12) for u, y in arch]]],
        timber,
    )
    pipes("Stone arch", [[at(u, y, 18.14) for u, y in arch]], 0.28, trim, 1)


def tainan():
    at = frame(54, 14, 90)
    steel = finish("Folded aluminium", "acb1b2", 0.45, 0.45)
    ribs = finish("Sunlit seams", "dbdcda", 0.4, 0.31)
    dark = finish("Shadow reveal", "65757b", 0.58, 0.42)
    glass = finish("Oculus glass", "568590", 0.25, 0.43)

    # Intersect a tilted elliptical lantern with the gently bowed roof.
    # Start with four exact corners so the outside edge stays rectangular.
    def point(a, t, dy=0):
        x, z = cos(a), sin(a)
        scale = 1 / max(abs(x), abs(z))
        u = 57 * x * scale * (1 - t) + t * (18 * x - 3 * z)
        v = 31 * z * scale * (1 - t) + t * (6 * x + 10 * z)
        return at(u, 14.9 + 0.032 * v + 2.28 * (1 - (u / 57) ** 2) + dy, v)

    angles = lin(-pi / 4, 7 * pi / 4, 96)
    ts = lin(0, 1, 7)
    surface(
        "Main vaulted sheet", [[[point(a, t) for a in angles] for t in ts]], steel, True
    )
    surface(
        "Oculus reveal",
        [[[point(a, 1, y) for a in angles] for y in (0, 1.9)]],
        dark,
        True,
    )
    surface(
        "Eave cladding", [[[point(a, 0, y) for a in angles] for y in (0, -0.78)]], steel
    )
    surface(
        "Deep roof",
        [[[point(a, t, -0.78) for a in angles] for t in reversed(ts)]],
        dark,
        True,
    )

    def skylight(a, t):
        return at(
            t * (18 * cos(a) - 3 * sin(a)),
            19.65 - t * t * 0.93,
            t * (6 * cos(a) + 10 * sin(a)),
        )

    surface(
        "Angled glass oval",
        [[[skylight(a, t) for a in angles] for t in lin(0.001, 1, 6)]],
        glass,
        True,
    )
    pipes(
        "Lantern ribs",
        [[skylight(a, t) for t in lin(0, 1, 6)] for a in angles[::4]]
        + [[point(a, 1, y) for a in angles] for y in (0, 1.88)],
        0.101,
        ribs,
    )
    folds = []
    for u in lin(-57, 57, 56):
        samples = []
        for v in lin(-31, 31, 42):
            if ((u * 10 + v * 3) / 198) ** 2 + ((v * 18 - u * 6) / 198) ** 2 < 1.04:
                if len(samples) > 1:
                    folds.append([samples[0], samples[-1]])
                samples = []
                continue
            samples.append(at(u, 14.93 + 0.032 * v + 2.28 * (1 - (u / 57) ** 2), v))
        if len(samples) > 1:
            folds.append([samples[0], samples[-1]])
    pipes("Panel joints", folds, 0.062, ribs)


def frame_editor():
    """Open a work file on its model, even hundreds of metres from the origin."""
    bpy.context.view_layer.update()
    corners = [
        obj.matrix_world @ Vector(point)
        for obj in bpy.context.scene.objects
        for point in obj.bound_box
    ]
    low, high = (
        Vector(outer(v[i] for v in corners) for i in range(3)) for outer in (min, max)
    )
    focus = (low + high) * 0.5
    distance = (high - low).length * 1.35
    for screen in bpy.data.screens:
        if not screen.name.startswith("Layout"):
            continue
        for area in screen.areas:
            if area.type != "VIEW_3D":
                continue
            space = area.spaces.active
            space.shading.type = "SOLID"
            space.shading.color_type = "MATERIAL"
            space.overlay.show_floor = False
            space.overlay.show_axis_x = False
            space.overlay.show_axis_y = False
            space.overlay.show_cursor = False
            view = space.region_3d
            view.view_perspective = "PERSP"
            view.view_location = focus
            view.view_distance = distance
            view.view_rotation = Vector((1, 0.60, -0.72)).to_track_quat("-Z", "Y")


for make in (taipei, hsinchu, miaoli, tainan):
    name = make.__name__
    if args.station and args.station != name:
        continue
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.name = name
    make()
    out = root / "public" / "models"
    out.mkdir(parents=True, exist_ok=True)
    if args.blend:
        frame_editor()
        work = root / "scratch" / "blender"
        work.mkdir(parents=True, exist_ok=True)
        bpy.ops.wm.save_as_mainfile(
            filepath=str(work / (name + ".blend")), compress=True, copy=True
        )
    bpy.ops.export_scene.gltf(
        filepath=str(out / (name + ".glb")),
        export_format="GLB",
        export_apply=True,
        export_animations=False,
        export_yup=True,
        export_texcoords=False,
        export_normals=True,
        export_cameras=False,
        export_lights=False,
        check_existing=False,
    )
    print(name, (out / (name + ".glb")).stat().st_size, "bytes")
