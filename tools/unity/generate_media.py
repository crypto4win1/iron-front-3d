#!/usr/bin/env python3
"""Generates the small binary media assets of IRON FRONT 3D (deterministic).

Creates real files (not placeholders):
  Assets/Textures/IF_Ground_Albedo.png, IF_Noise.png, IF_Metal_Grid.png
  Assets/UI/UI_Crosshair.png, UI_Joystick.png, UI_HudPanel.png
  Assets/Audio/IF_Ambient_Loop.wav, IF_Shot_Rifle.wav, IF_Wheel_Tick.wav
  Assets/Models/IF_LootCrate.obj, IF_Jeep.obj
"""

import math
import os
import random
import struct
import zlib

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
BASE = os.path.join(ROOT, "UnityProject", "Assets")


def png(rel, w, h, pixel, alpha=False):
    raw = b""
    for y in range(h):
        raw += b"\x00"
        for x in range(w):
            raw += bytes(int(c) for c in pixel(x, y, w, h))

    def chunk(tag, data):
        body = tag + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body) & 0xFFFFFFFF)

    colour_type = 6 if alpha else 2
    blob = (b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, colour_type, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw, 9))
            + chunk(b"IEND", b""))
    path = os.path.join(BASE, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(blob)


def wav(rel, seconds, rate, gen):
    n = int(seconds * rate)
    frames = bytearray()
    for i in range(n):
        value = max(-32767, min(32767, int(gen(i / rate) * 32767)))
        frames += struct.pack("<h", value)
    header = (b"RIFF" + struct.pack("<I", 36 + len(frames)) + b"WAVEfmt "
              + struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16)
              + b"data" + struct.pack("<I", len(frames)))
    path = os.path.join(BASE, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(header + bytes(frames))


def grid(x, y, w, h):
    cell = 64
    n = int(random.Random((x // cell) * 7919 + (y // cell) * 104729).random() * 18)
    if x % cell < 3 or y % cell < 3:
        return 70, 88, 52
    return 34 + n, 52 + n, 30 + n


def noise(x, y, w, h):
    v = int(120 + 80 * random.Random(x * 92821 + y * 68917).random())
    return v, v, int(v * 0.92)


def metal(x, y, w, h):
    v = int(150 + 40 * math.sin(x * 0.14) + 25 * math.sin(y * 0.07))
    return v, v, min(255, v + 8)


def crosshair(x, y, w, h):
    cx, cy = w // 2, h // 2
    d = max(abs(x - cx), abs(y - cy))
    if d < 3 or (8 <= d <= 12 and (abs(x - cx) < 2 or abs(y - cy) < 2)):
        return 255, 255, 255, 255
    return 0, 0, 0, 0


def ring(x, y, w, h):
    cx, cy = w / 2, h / 2
    r = math.hypot(x - cx, y - cy)
    if 52 < r < 62:
        return 255, 213, 74, 255
    if r < 50:
        return 255, 213, 74, 28
    return 0, 0, 0, 0


def hud_panel(x, y, w, h):
    return 11, 18, 32, 220


CRATE_OBJ = """# IRON FRONT 3D loot crate (1 unit cube, centered)
o IF_LootCrate
v -0.5 -0.5 -0.5
v  0.5 -0.5 -0.5
v  0.5  0.5 -0.5
v -0.5  0.5 -0.5
v -0.5 -0.5  0.5
v  0.5 -0.5  0.5
v  0.5  0.5  0.5
v -0.5  0.5  0.5
vn  0  0 -1
vn  0  0  1
vn -1  0  0
vn  1  0  0
vn  0  1  0
vn  0 -1  0
f 1//1 2//1 3//1
f 1//1 3//1 4//1
f 5//2 7//2 6//2
f 5//2 8//2 7//2
f 1//4 6//4 2//4
f 1//4 5//4 6//4
f 2//5 7//5 3//5
f 2//5 6//5 7//5
f 3//6 8//6 4//6
f 3//6 7//6 8//6
f 4//3 5//3 1//3
f 4//3 8//3 5//3
"""

JEEP_OBJ = """# IRON FRONT 3D jeep body (2 x 0.9 x 4 units + cabin)
o IF_JeepBody
v -1.0 0.0 -2.0
v  1.0 0.0 -2.0
v  1.0 0.9 -2.0
v -1.0 0.9 -2.0
v -1.0 0.0  2.0
v  1.0 0.0  2.0
v  1.0 0.9  2.0
v -1.0 0.9  2.0
v -0.9 0.9  0.2
v  0.9 0.9  0.2
v  0.9 1.7  0.2
v -0.9 1.7  0.2
v -0.9 0.9 -1.2
v  0.9 0.9 -1.2
v  0.9 1.7 -1.2
v -0.9 1.7 -1.2
f 1 2 3 4
f 5 8 7 6
f 1 5 6 2
f 4 3 7 8
f 1 4 8 5
f 2 6 7 3
f 9 10 11 12
f 12 11 15 16
f 13 16 15 14
f 9 12 16 13
f 10 14 15 11
"""


def main():
    png("Textures/IF_Ground_Albedo.png", 256, 256, grid)
    png("Textures/IF_Noise.png", 128, 128, noise)
    png("Textures/IF_Metal_Grid.png", 256, 256, metal)
    png("UI/UI_Crosshair.png", 64, 64, crosshair, alpha=True)
    png("UI/UI_Joystick.png", 128, 128, ring, alpha=True)
    png("UI/UI_HudPanel.png", 64, 64, hud_panel, alpha=True)

    rnd = random.Random(7)
    wav("Audio/IF_Ambient_Loop.wav", 4.0, 22050,
        lambda t: 0.10 * math.sin(2 * math.pi * 110 * t) * (0.6 + 0.4 * math.sin(2 * math.pi * 0.25 * t))
        + 0.05 * rnd.uniform(-1, 1))
    wav("Audio/IF_Shot_Rifle.wav", 0.28, 22050,
        lambda t: math.exp(-t * 22) * 0.9 * rnd.uniform(-1, 1)
        + 0.3 * math.sin(2 * math.pi * 180 * t) * math.exp(-t * 18))
    wav("Audio/IF_Wheel_Tick.wav", 0.09, 22050,
        lambda t: math.sin(2 * math.pi * 1400 * t) * math.exp(-t * 45) * 0.5)

    models = os.path.join(BASE, "Models")
    os.makedirs(models, exist_ok=True)
    with open(os.path.join(models, "IF_LootCrate.obj"), "w", newline="\n") as f:
        f.write(CRATE_OBJ)
    with open(os.path.join(models, "IF_Jeep.obj"), "w", newline="\n") as f:
        f.write(JEEP_OBJ)

    print("media generated under", BASE)


if __name__ == "__main__":
    main()
