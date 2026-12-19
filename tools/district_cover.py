"""Resample 2025 IO/Esri/Microsoft classes and Copernicus vegetation indices.

Each byte stores a land class and four bits of vegetation strength. The first byte is the
cover at x = -1275 m, z = -1275 m. X increases first. See docs/stations.md
for attribution and data sources.
"""

from pathlib import Path

import numpy as np
import rasterio
import requests
from districts import axes, cache, stations
from pyproj import Transformer
from rasterio.windows import Window

base = "https://io-10m-annual-lulc.s3.us-west-2.amazonaws.com/"
dest = Path("public/terrain/cover")
side = 256
sentinel = "https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/"
# Low-cloud scenes from the Earth Search STAC catalogue. All eight COG
# products have earthsearch:boa_offset_applied=true. Red and NIR therefore
# share a scale of 1/10000 and no further additive shift is needed.
dates = [
    ("S2A_51RUH_20250114", "S2C_51RUH_20250325"),
    ("S2B_51RTH_20250320", "S2C_51RTH_20250514"),
    ("S2A_51QTG_20250416", "S2C_51QTG_20250514"),
    ("S2C_50QRL_20250325", "S2C_51QTF_20251230"),
]


def reflectance(i, scene, band, points):
    """Only fetch a 4 km window via HTTP range reads. Keep local caches."""
    folder = cache / "s2"
    folder.mkdir(exist_ok=True, parents=True)
    scene += "_0_L2A"
    path = folder / f"{scene}-{i}-{band}.npz"
    if not path.exists():
        _, mgrs, date, *_ = scene.split("_")
        layer = {"red": "B04", "nir": "B08"}[band]
        year, month = date[:4], int(date[4:6])
        url = f"{sentinel}{mgrs[:2]}/{mgrs[2]}/{mgrs[3:]}/{year}/{month}/{scene}/{layer}.tif"
        st = stations[i]
        with rasterio.open("/vsicurl/" + url) as src:
            project = Transformer.from_crs(4326, src.crs, always_xy=True)
            col, row = project.transform(st["lon"], st["lat"])
            y, x = src.index(col, row)
            left, top = x - 200, y - 200
            data = src.read(1, window=Window(left, top, 400, 400))
            if data.shape != (400, 400):
                raise ValueError(f"Station outside {scene}")
            np.savez_compressed(
                path,
                samples=data,
                x=left,
                y=top,
                transform=src.transform[:6],
                crs=src.crs.to_epsg(),
            )
    with np.load(path, allow_pickle=False) as crop:
        transform = rasterio.Affine(*crop["transform"])
        project = Transformer.from_crs(3826, int(crop["crs"]), always_xy=True)
        x, y = project.transform(points[:, :, 0], points[:, :, 1])
        cols, rows = (~transform) * (x, y)
        u, v = cols - crop["x"] - 0.5, rows - crop["y"] - 0.5
        if min(u.min(), v.min()) < 0 or max(u.max(), v.max()) >= 399:
            raise ValueError(
                "Rebuild the cached Sentinel windows after moving a station"
            )
        # Bilinear interpolation avoids diagonal gaps in narrow green strips.
        a, b = np.floor(u).astype(int), np.floor(v).astype(int)
        t, s = u - a, v - b
        samples = crop["samples"]
        return (1 - s) * ((1 - t) * samples[b, a] + t * samples[b, a + 1]) + s * (
            (1 - t) * samples[b + 1, a] + t * samples[b + 1, a + 1]
        )


def greenness(i, points):
    pair = dates[0 if i < 4 else 1 if i < 6 else 2 if i < 10 else 3]
    indices = []
    for scene in pair:
        red = reflectance(i, scene, "red", points)
        nir = reflectance(i, scene, "nir", points)
        indices.append((nir - red) / np.maximum(nir + red, 1))
    # Give some weight to seasonal crops without treating every bright
    # pixel in one scene as permanent tree cover.
    both = np.mean(indices, axis=0) * 0.65 + np.maximum(*indices) * 0.35
    return np.round(15 * np.clip((both - 0.12) / 0.68, 0, 1)).astype("u1")


def tile(key):
    path = cache / key
    if not path.exists():
        cache.mkdir(exist_ok=True)
        tmp = path.with_suffix(".part")
        with requests.get(base + key, stream=True, timeout=120) as data:
            data.raise_for_status()
            with tmp.open("wb") as output:
                for block in data.iter_content(1024 * 1024):
                    output.write(block)
        tmp.replace(path)
    return path


def sample(station):
    origin, grid = axes(station["m"])
    dz, dx = (np.indices((side, side)) + 0.5 - side / 2) * 10
    pts = np.stack((dx, dz), axis=-1) @ grid.T + origin
    band = "R" if station["lat"] >= 24 else "Q"
    with rasterio.open(tile("51" + band + "_2025.tif")) as src:
        xy = Transformer.from_crs(3826, src.crs, always_xy=True)
        u, v = xy.transform(pts[:, :, 0], pts[:, :, 1])
        cols, rows = (~src.transform) * (u, v)
        x, y = np.floor(cols).astype(int), np.floor(rows).astype(int)
        left, top = int(x.min()), int(y.min())
        window = Window(left, top, int(x.max()) - left + 1, int(y.max()) - top + 1)
        classes = src.read(1, window=window)[y - top, x - left]
    if classes.min() == 0 or classes.max() > 11:
        raise ValueError("Check tile bounds and class table for " + station["en"])
    vegetation = greenness(stations.index(station), pts)
    return classes.astype("u1") | (vegetation << 4)


if __name__ == "__main__":
    dest.mkdir(parents=True, exist_ok=True)
    with rasterio.Env(
        GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR",
        GDAL_HTTP_TIMEOUT=55,
        GDAL_HTTP_MAX_RETRY=2,
    ):
        for station in stations:
            cover = sample(station)
            name = station["en"].lower()
            (dest / (name + ".bin")).write_bytes(cover.tobytes())
            print(
                name,
                np.unique(cover & 15, return_counts=True)[1],
                "vegetated",
                int((cover >= 80).sum()),
            )
