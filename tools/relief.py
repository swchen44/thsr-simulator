"""Render the local basemap from elevation and OpenStreetMap vector masks.
Map projection: Web Mercator, XYZ zoom 10, northwest pixel (850*256,436*256).
"""

from pathlib import Path

import numpy as np
from elevation import X0, Y0, project, terrain
from PIL import Image
from scipy.ndimage import (
    binary_fill_holes,
    map_coordinates,
)
from scipy.ndimage import distance_transform_edt as edt
from scipy.ndimage import gaussian_filter as blur
from track import wgs

cache = Path("scratch")


def mask(name, fallback):
    path = cache / (name + ".png")
    if not path.exists():
        return fallback
    return np.asarray(Image.open(path), dtype=np.float32) / 255


def relief():
    dem = terrain()
    rng = np.random.default_rng(829644)
    empty = np.zeros_like(dem)
    # Data layers are all at zoom 10. Avoid hard relief striations in lowlands.
    land = mask("land", binary_fill_holes(dem > 0)).astype(bool)
    height = np.maximum(0, dem)
    shore = edt(~land).astype("f")
    depth = edt(land).astype("f")
    water, roads, res, fields, industry, forest, settled, border, rail = [
        mask(k, empty)
        for k in (
            "water",
            "roads",
            "density",
            "fields",
            "industry",
            "forest",
            "settled",
            "border",
            "rail",
        )
    ]
    # Relief at multiple scales from a main northwestern light and cool fill.
    light = empty.copy()
    for width, weight in [(0.5, 0.75), (2.8, 0.6), (11, 0.53), (27, 0.25)]:
        dy, dx = np.gradient(blur(height, width))
        light += np.tanh((0.65 * dx + dy) / (72 - width)) * weight
    mountains = 1 - np.exp(-height / 490)
    n = rng.normal(size=dem.shape).astype("f")
    lights = blur(res, 1.45)
    city = np.minimum(
        1, 0.95 * lights + 0.4 * settled + 0.22 * industry + blur(roads, 1.4) * 0.5
    )
    hot = blur(city, 3)
    glow = blur(city, 15)
    albedo = (fields * 0.5 + settled * 1.5 + industry * 1.1 - forest * 2.5) + n * 1.5
    over = 1 - np.exp(-depth / 5)
    # Faint urban light halo and fine points delineate the western plain.
    lamp = ((res > 0.3) | (roads > 0.22) | (settled > 0.75)) * (
        rng.random(dem.shape) < (0.08 + city * 0.36)
    )
    streaks = blur(roads, 1.1) * 1.2
    bright = (
        lamp * (0.3 + 0.7 * rng.random(dem.shape)).astype("f")
        + 0.19 * res
        + 0.5 * roads
        + 0.09 * rail
        + 0.12 * streaks
    )
    line = (depth > 0) * (depth < 2)
    bands = []
    for i in range(3):
        # Fine shoreline and the continental shelf fall off to transparent ocean.
        fine = light * [15, 21, 23][i]
        color = (
            [24, 46, 57][i]
            + mountains * [5, 2, 3][i]
            + fine
            + albedo
            + border * [20, 28, 30][i]
        ) * (0.97 + over * 0.03)
        color = color * (1 - 0.55 * water) + [6, 28, 41][i] * 0.55 * water
        color += line * [30, 45, 48][i]
        color += (city * 0.6 + hot * 0.5 + glow * 0.45) * [31, 32, 30][i] + bright * [
            117,
            110,
            83,
        ][i]
        sea = (
            [11, 31, 46][i]
            + np.exp(-shore / 19) * [4, 13, 14][i]
            + np.exp(-shore / 3) * [5, 10, 16][i]
        )
        bands.append(np.clip(np.where(land, color, sea), 0, 255).astype("uint8"))
    falloff = np.minimum(1, np.exp(-shore / 58) * 1.7)
    bands.append(np.where(land, 255, falloff * 255).astype("uint8"))
    img = Image.fromarray(np.stack(bands, axis=-1))
    img.save("public/terrain/taiwan.webp", quality=91, method=5)
    back = Image.new("RGB", img.size, (7, 18, 31))
    back.paste(img, mask=img.getchannel("A"))
    back.resize((800, 1040), Image.Resampling.LANCZOS).save("scratch/relief.png")
    if not (cache / "land.png").exists():
        return
    # Quantized land use classes every 40 m along track and every 40 m to each
    # side. The simulator places structures according to their environment.
    profile = np.load(cache / "profile.npz")
    centre = profile["centre"][::4]
    tangent = np.gradient(centre, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    right = tangent[:, [1, 0]] * [1, -1]
    points = (
        centre[:, None, :]
        + np.arange(-2240, 2241, 40)[None, :, None] * right[:, None, :]
    )
    x, y = project(*wgs.transform(points[:, :, 0], points[:, :, 1]))
    uv = [(y - Y0) * 256 - 0.5, (x - X0) * 256 - 0.5]

    def at(layer):
        return map_coordinates(layer, uv, order=1, mode="nearest")

    use = np.zeros(x.shape, "u1")
    use[at(fields) > 0.3] = 1
    use[at(forest + mountains) > 0.45] = 2
    use[at(city + settled) > 0.28] = 3
    use[at(industry) > 0.33] = 4
    use[at(city + hot) > 0.95] = 5
    use[at(water) > 0.3] = 6
    use[at(roads) > 0.47] = 7
    use.tofile("public/terrain/use.bin")
    print(use.shape, np.unique(use, return_counts=True))


if __name__ == "__main__":
    relief()
