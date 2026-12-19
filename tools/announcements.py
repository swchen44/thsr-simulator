# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy==2.5.5", "onnxruntime==1.32.0", "scipy==1.18.1"]
# ///
"""Render the fixed bilingual train PA library offline. See docs/announcements.md."""

import argparse
import json
import subprocess
from pathlib import Path

import numpy as np
import onnxruntime as ort
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parents[1]
RATE = 24000

# Kokoro v1.1 Mandarin tokens and US English phonemes. Spell out local names
# instead of relying on English pronunciation rules for the Romanisation.
NAMES = {
    "nangang": "ㄋㄢ2ㄍㄤ3",
    "taipei": "ㄊㄞ2ㄅㄟ3",
    "banqiao": "ㄅㄢ3ㄑ要2",
    "taoyuan": "ㄊㄠ2元2",
    "hsinchu": "ㄒ阴1ㄓㄨ2",
    "miaoli": "ㄇ要2ㄌㄧ4",
    "taichung": "ㄊㄞ2ㄓ中1",
    "changhua": "ㄓㄤ1ㄏ穵4",
    "yunlin": "云2ㄌ阴2",
    "chiayi": "ㄐ压1ㄧ4",
    "tainan": "ㄊㄞ2ㄋㄢ2",
    "zuoying": "ㄗ我3应2",
}
RAIL = "ㄅㄣ3ㄓㄢ4/ㄎㄜ2/ㄓ万3ㄔㄥ2/ㄊㄞ2ㄊㄝ3"
CHANGE = "ʧˈAnʤ hˈɪɹ fɔɹ"
BUS = "ㄉㄜ5/ㄌㄩ3ㄎㄜ4, ㄎㄜ3/ㄗㄞ4/ㄅㄣ3ㄓㄢ4/ㄓ万3ㄔㄥ2"
PHRASES = {
    "taipei-metro": (
        RAIL + "/ㄐㄧ2/ㄊㄞ2ㄅㄟ3/ㄐㄝ2云4.",
        CHANGE + " tˌIwˈɑn ɹˈAlwˌA ænd ðə tˌIpˈA mˈɛtɹO.",
    ),
    "airport": (
        "ㄑ言2王3/ㄐㄧ1ㄔㄤ3/ㄉㄜ5/ㄌㄩ3ㄎㄜ4, ㄑ应3/ㄗㄞ4/ㄅㄣ3ㄓㄢ4/ㄓ万3ㄔㄥ2/ㄐㄧ1ㄔㄤ3/ㄐㄝ2云4.",
        CHANGE + " ði ˈɛɹpˌɔɹt ˌɛm ˌɑɹ tˈi.",
    ),
    "liujia": (RAIL + "/ㄌ又4ㄐ压1ㄒ言4.", CHANGE + " ðə ㄌ又4ㄐ压1 lˈIn."),
    "fengfu": (
        "ㄓ万3ㄔㄥ2/ㄊㄞ2ㄊㄝ3/ㄉㄜ5/ㄌㄩ3ㄎㄜ4, ㄑ应3/ㄑ言2王3/ㄈㄥ1ㄈㄨ4ㄓㄢ4.",
        "fɔɹ tˌIwˈɑn ɹˈAlwˌA, plˈiz fˈɑlO ðə sˈInz tə ㄈㄥ1ㄈㄨ4 stˈAʃən.",
    ),
    "taichung-metro": (
        RAIL + "/ㄐㄧ2/ㄊㄞ2ㄓ中1/ㄐㄝ2云4.",
        CHANGE + " tˌIwˈɑn ɹˈAlwˌA ænd ðə tˌIʧˈʊŋ mˈɛtɹO.",
    ),
    "yuanlin": (
        "ㄑ言2王3/元2ㄌ阴2/" + BUS + "/ㄍ中1ㄔㄜ1.",
        CHANGE + " bˈʌsᵻz tə 元2ㄌ阴2.",
    ),
    "douliu": (
        "ㄑ言2王2/ㄉㄡ3ㄌ又4/" + BUS + "/ㄍ中1ㄔㄜ1.",
        CHANGE + " bˈʌsᵻz tə ㄉㄡ3ㄌ又4.",
    ),
    "chiayi-city": (
        "ㄑ言2王3/ㄐ压1ㄧ4/ㄕ十4ㄑㄩ1/" + BUS + "/ㄎ外4ㄐㄝ2/ㄍ中1ㄔㄜ1.",
        CHANGE + " ði ɪkspɹˈɛs bˈʌs tə dˌWntˈWn ㄐ压1ㄧ4.",
    ),
    "shalun": (RAIL + "/ㄕㄚ1ㄌ文2ㄒ言4.", CHANGE + " ðə ㄕㄚ1ㄌ文2 lˈIn."),
    "terminal": (
        (
            "ㄓㄜ4/ㄕ十4/ㄅㄣ3ㄅㄢ1/ㄌㄝ4ㄔㄜ1/ㄉㄜ5/ㄓ中1ㄉ言3ㄓㄢ4. "
            "ㄑ应3/ㄐㄧ4ㄉㄜ5/ㄒㄧ1ㄉㄞ4/ㄙ为2ㄕㄣ1/ㄨ4ㄆ阴3, ㄒㄝ4ㄒㄝ4."
        ),
        "ðɪs ɪz ˌWəɹ fˈInᵊl stˈɑp. plˈiz tˈAk ˈɔl jʊɹ bəlˈɔŋɪŋz wɪð ju.",
    ),
}
for key, pronunciation in NAMES.items():
    PHRASES[key] = (
        "ㄒ压4ㄧ2ㄓㄢ4, " + pronunciation + ".",
        "ˌWəɹ nˈɛkst stˈɑp ɪz, " + pronunciation + ".",
    )


def bell():
    """Three notes with a bright attack and a softer tail."""
    t = np.arange(round(RATE * 1.4)) / RATE
    wave = np.zeros_like(t)
    for delay, hz in [(0, 659.26), (0.24, 987.77), (0.54, 880)]:
        u = np.maximum(t - delay, 0)
        w = 2 * np.pi * hz * u
        tone = np.sin(w) + 0.24 * np.sin(2.006 * w) + 0.08 * np.sin(3.98 * w)
        attack = np.minimum(1, u / 0.012)
        wave += 0.2 * attack * np.exp(-4.6 * u) * tone
    return wave * np.minimum(1, (1.4 - t) / 0.1)


def speech(wave):
    # Gentle band limiting for the carriage speakers. Keep headroom for the
    # door chime, horn and rail noise that share the final mix.
    wave = sosfilt(butter(2, [140, 7600], "bandpass", fs=RATE, output="sos"), wave)
    active = np.flatnonzero(np.abs(wave) > 0.008)
    if len(active) < RATE // 6:
        raise ValueError("Missing speech in model output")
    wave = wave[max(0, active[0] - 1440) : active[-1] + 2160]
    wave *= min(0.115 / np.sqrt(np.mean(wave**2)), 1.1 / np.max(np.abs(wave)))
    wave = np.tanh(wave)
    fade = np.linspace(0, 1, 240)
    wave[:240] *= fade
    wave[-240:] *= fade[::-1]
    return wave


def encode(wave, path):
    subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-f",
            "f32le",
            "-ar",
            str(RATE),
            "-ac",
            "1",
            "-i",
            "pipe:0",
            "-map_metadata",
            "-1",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "64k",
            str(path),
        ],
        input=wave.astype("<f4").tobytes(),
        check=True,
    )
    print(f"{path.name:24} {len(wave) / RATE:4.2f} s", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "model_dir", type=Path, help="Local Kokoro-82M-v1.1-zh-ONNX checkout"
    )
    parser.add_argument("--out", type=Path, default=ROOT / "public/audio/pa")
    parser.add_argument(
        "--only", nargs="+", choices=list(PHRASES), help="Render selected phrases only"
    )
    args = parser.parse_args()
    captions = json.loads((ROOT / "src/data/announcements.json").read_text("utf-8"))
    if captions.keys() != PHRASES.keys():
        raise ValueError("Update the scripts and phonemes together")
    model = args.model_dir
    vocab = json.loads((model / "tokenizer.json").read_text("utf-8"))["model"]["vocab"]
    options = ort.SessionOptions()
    options.intra_op_num_threads = 2
    options.inter_op_num_threads = 1
    session = ort.InferenceSession(
        str(model / "onnx/model.onnx"), options, providers=["CPUExecutionProvider"]
    )
    args.out.mkdir(exist_ok=True, parents=True)
    if not args.only:
        encode(bell(), args.out / "chime.mp3")
    for i, (lang, names) in enumerate(
        [("zh", ["zf_008", "zf_036"]), ("en", ["af_sol"])]
    ):
        styles = [
            np.fromfile(model / f"voices/{n}.bin", "<f4").reshape(-1, 256)
            for n in names
        ]
        voice = np.mean(styles, axis=0)
        for key in args.only or captions:
            speed = 0.9 if lang == "en" and key not in NAMES else 0.88
            ids = [vocab[c] for c in PHRASES[key][i]]
            inputs = {
                "input_ids": np.array([[0, *ids, 0]], dtype=np.int64),
                "style": voice[[len(ids) - 1]],
                "speed": np.array([speed], dtype=np.float32),
            }
            wave = session.run(None, inputs)[0].flatten()
            encode(speech(wave), args.out / f"{key}-{lang}.mp3")


if __name__ == "__main__":
    main()
