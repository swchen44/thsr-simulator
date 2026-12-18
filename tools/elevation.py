"""Download and decode Mapzen elevation tiles for the THSR offline map."""

import math
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from pathlib import Path

import numpy as np
import requests
from PIL import Image
from requests.adapters import HTTPAdapter
from urllib3.util import Retry

CACHE = Path("scratch/dem")
CACHE.mkdir(exist_ok=True, parents=True)
ZOOM = 10
N = 2**ZOOM


def project(lon, lat):
    return (np.array(lon) + 180) / 360 * N, (
        1 - np.arcsinh(np.tan(np.deg2rad(lat))) / np.pi
    ) * N / 2


X0, Y0 = map(math.floor, project(119.15, 25.55))
X1, Y1 = map(math.ceil, project(122.28, 21.75))


def download(pos):
    i, j = pos
    path = CACHE / f"{ZOOM}_{i}_{j}.png"
    if not path.is_file():
        session = requests.Session()
        session.mount(
            "https://",
            HTTPAdapter(
                max_retries=Retry(
                    total=4,
                    backoff_factor=1,
                    status_forcelist=(429, 500, 502, 503, 504),
                )
            ),
        )
        r = session.get(
            f"https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{ZOOM}/{i}/{j}.png",
            timeout=25,
        )
        r.raise_for_status()
        assert Image.open(BytesIO(r.content)).size == (256, 256)
        path.write_bytes(r.content)
    raw = np.array(Image.open(path), dtype=np.float32)
    return raw[:, :, 0] * 256 + raw[:, :, 1] + raw[:, :, 2] / 256 - 32768


def terrain():
    cache = CACHE / "taiwan.npy"
    if not cache.exists():
        with ThreadPoolExecutor(max_workers=6) as pool:
            locs = [(i, j) for j in range(Y0, Y1) for i in range(X0, X1)]
            print("Fetching", len(locs), "elevation tiles", flush=True)
            tiles = list(pool.map(download, locs))
        data = (
            np.array(tiles)
            .reshape(Y1 - Y0, X1 - X0, 256, 256)
            .transpose(0, 2, 1, 3)
            .reshape((Y1 - Y0) * 256, (X1 - X0) * 256)
        )
        np.save(cache, data)
    return np.load(cache)


if __name__ == "__main__":
    data = terrain()
    print(data.shape, data.min(), data.max(), X0, Y0, X1, Y1)
