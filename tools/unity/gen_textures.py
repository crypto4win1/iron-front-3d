#!/usr/bin/env python3
"""
Generates the tileable surface textures used by the runtime material library
(Assets/Resources/Textures/*.png) plus their .meta files with stable GUIDs.

    tools/.venv/bin/python tools/unity/gen_textures.py

Everything is procedural and seamless: the value noise wraps at the tile border,
so the textures repeat without visible seams on the terrain, walls and roads.
"""
import hashlib
import os

import numpy as np
from PIL import Image

SIZE = 512
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "UnityProject", "Assets", "Resources", "Textures")

META = """fileFormatVersion: 2
guid: {guid}
TextureImporter:
  internalIDToNameTable: []
  externalObjects: {{}}
  serializedVersion: 12
  mipmaps:
    mipMapMode: 0
    enableMipMap: 1
    sRGBTexture: 1
    linearTexture: 0
    fadeOut: 1
    borderMipMap: 0
    mipMapsPreserveCoverage: 0
    alphaTestReferenceValue: 0.5
    mipMapFadeDistanceStart: 1
    mipMapFadeDistanceEnd: 3
  bumpmap:
    convertToNormalMap: 0
    externalNormalMap: 0
    heightScale: 0.25
    normalMapFilter: 0
    flipGreenChannel: 0
  isReadable: 0
  streamingMipmaps: 0
  streamingMipmapsPriority: 0
  vTOnly: 0
  ignoreMipmapLimit: 0
  grayScaleToAlpha: 0
  generateCubemap: 6
  cubemapConvolution: 0
  seamlessCubemap: 0
  textureFormat: 1
  maxTextureSize: 512
  textureSettings:
    serializedVersion: 2
    filterMode: 1
    aniso: 4
    mipBias: 0
    wrapU: 0
    wrapV: 0
    wrapW: 0
  nPOTScale: 0
  lightmap: 0
  compressionQuality: 50
  spriteMode: 0
  spriteExtrude: 1
  spriteMeshType: 1
  alignment: 0
  spritePivot: {{x: 0.5, y: 0.5}}
  spritePixelsToUnits: 100
  spriteBorder: {{x: 0, y: 0, z: 0, w: 0}}
  spriteGenerateFallbackPhysicsShape: 1
  alphaUsage: 1
  alphaIsTransparency: 0
  spriteTessellationDetail: -1
  textureType: 0
  textureShape: 1
  singleChannelComponent: 0
  flipbookRows: 1
  flipbookColumns: 1
  maxTextureSizeSet: 0
  compressionQualitySet: 0
  textureFormatSet: 0
  ignorePngGamma: 0
  applyGammaDecoding: 0
  swizzle: 50462976
  cookieLightType: 0
  platformSettings:
  - serializedVersion: 3
    buildTarget: DefaultTexturePlatform
    maxTextureSize: 512
    resizeAlgorithm: 0
    textureFormat: -1
    textureCompression: 1
    compressionQuality: 50
    crunchedCompression: 0
    allowsAlphaSplitting: 0
    overridden: 0
    ignorePlatformSupport: 0
    androidETC2FallbackOverride: 0
    forceMaximumCompressionQuality_BC6H_BC7: 0
  spriteSheet:
    serializedVersion: 2
    sprites: []
    outline: []
    physicsShape: []
    bones: []
    spriteID: 
    internalID: 0
    vertices: []
    indices: 
    edges: []
    weights: []
    secondaryTextures: []
    nameFileIdTable: {{}}
  mipmapLimitGroupName: 
  pSDRemoveMatte: 0
  userData: 
  assetBundleName: 
  assetBundleVariant: 
"""


def value_noise(size, res, rng):
    """Seamless (wrapping) bilinear value noise at `res` cells, upsampled to size."""
    g = rng.random((res, res))
    xs = np.linspace(0.0, res, size, endpoint=False)
    x0 = np.floor(xs).astype(int) % res
    x1 = (x0 + 1) % res
    f = xs - np.floor(xs)
    f = f * f * (3.0 - 2.0 * f)
    fx = f[None, :]
    fy = f[:, None]
    a = g[np.ix_(x0, x0)]
    b = g[np.ix_(x0, x1)]
    c = g[np.ix_(x1, x0)]
    d = g[np.ix_(x1, x1)]
    return (a * (1 - fx) * (1 - fy) + b * fx * (1 - fy) +
            c * (1 - fx) * fy + d * fx * fy)


def fbm(size, base, octaves, seed, persistence=0.5):
    rng = np.random.default_rng(seed)
    out = np.zeros((size, size))
    amp, total, res = 1.0, 0.0, base
    for _ in range(octaves):
        out += amp * value_noise(size, max(2, int(res)), rng)
        total += amp
        amp *= persistence
        res *= 2
        if res > size:
            break
    return out / total


def grain(size, seed, strength=0.10):
    rng = np.random.default_rng(seed)
    return 1.0 + (rng.random((size, size)) - 0.5) * strength


def tint(size, rgb):
    img = np.zeros((size, size, 3))
    img[:, :, 0] = rgb[0]
    img[:, :, 1] = rgb[1]
    img[:, :, 2] = rgb[2]
    return img


def grass():
    n = fbm(SIZE, 6, 5, 11)
    fine = fbm(SIZE, 48, 2, 12)
    base = tint(SIZE, (0.29, 0.37, 0.18))
    img = base * (0.62 + n * 0.85)[:, :, None]
    # dry / dirt patches
    dry = np.clip((fbm(SIZE, 3, 3, 13) - 0.58) * 3.0, 0, 1)
    img = img * (1 - dry[:, :, None]) + tint(SIZE, (0.42, 0.35, 0.21)) * dry[:, :, None]
    # small blades
    blades = np.clip((fine - 0.55) * 2.2, 0, 1)
    img = img * (1 + blades[:, :, None] * 0.35)
    return img * grain(SIZE, 14, 0.16)[:, :, None]


def dirt():
    n = fbm(SIZE, 8, 5, 21)
    img = tint(SIZE, (0.40, 0.31, 0.21)) * (0.65 + n * 0.8)[:, :, None]
    return img * grain(SIZE, 22, 0.18)[:, :, None]


def concrete():
    n = fbm(SIZE, 8, 5, 31)
    stains = fbm(SIZE, 3, 4, 32)
    img = tint(SIZE, (0.56, 0.55, 0.52)) * (0.80 + n * 0.34)[:, :, None]
    img *= (0.88 + stains * 0.22)[:, :, None]
    # panel seams every quarter tile
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    seam = np.minimum(np.abs(((yy + SIZE // 8) % (SIZE // 2)) - SIZE // 4),
                      np.abs(((xx + SIZE // 8) % (SIZE // 2)) - SIZE // 4))
    line = np.clip(1.0 - (seam - 0.5) / 1.5, 0.72, 1.0)
    img *= line[:, :, None]
    return img * grain(SIZE, 33, 0.10)[:, :, None]


def plaster():
    n = fbm(SIZE, 6, 5, 41)
    img = tint(SIZE, (0.72, 0.68, 0.60)) * (0.86 + n * 0.28)[:, :, None]
    return img * grain(SIZE, 42, 0.08)[:, :, None]


def roof():
    n = fbm(SIZE, 16, 4, 51)
    img = tint(SIZE, (0.33, 0.22, 0.16)) * (0.75 + n * 0.45)[:, :, None]
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    rows = (yy % 64)
    tiles = ((xx + (yy // 64) * 32) % 64)
    shade = 1.0 - np.clip((rows - 56) / 8.0, 0, 1) * 0.35 - np.clip((tiles - 60) / 4.0, 0, 1) * 0.20
    img *= shade[:, :, None]
    return img * grain(SIZE, 52, 0.10)[:, :, None]


def wood():
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    grain_lines = 0.5 + 0.5 * np.sin((xx * 0.09) + fbm(SIZE, 4, 4, 61) * 9.0)
    img = tint(SIZE, (0.40, 0.26, 0.14)) * (0.70 + grain_lines[:, :, None] * 0.55)
    planks = (yy % 128)
    img *= (1.0 - np.clip((planks - 122) / 6.0, 0, 1) * 0.45)[:, :, None]
    return img * grain(SIZE, 62, 0.10)[:, :, None]


def metal():
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    brush = 0.5 + 0.5 * np.sin(yy * 1.7 + fbm(SIZE, 32, 2, 71) * 12.0)
    img = tint(SIZE, (0.42, 0.45, 0.47)) * (0.82 + brush[:, :, None] * 0.20)
    border = np.minimum(np.minimum(xx, SIZE - 1 - xx), np.minimum(yy, SIZE - 1 - yy))
    img *= (1.0 - np.clip((8 - border) / 8.0, 0, 1) * 0.35)[:, :, None]
    # rivets
    for cy in (24, SIZE - 24):
        for cx in (24, SIZE // 2, SIZE - 24):
            d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
            img *= (1.0 + np.clip((7 - d) / 7.0, 0, 1) * 0.35)[:, :, None]
    return np.clip(img * grain(SIZE, 72, 0.07)[:, :, None], 0, 1)


def asphalt():
    n = fbm(SIZE, 24, 3, 81)
    img = tint(SIZE, (0.16, 0.17, 0.18)) * (0.75 + n * 0.55)[:, :, None]
    rng = np.random.default_rng(82)
    specks = rng.random((SIZE, SIZE))
    img = img * (1 + (specks > 0.985)[:, :, None] * 0.55)
    cracks = np.clip((fbm(SIZE, 5, 4, 83) - 0.62) * 6, 0, 1)
    img *= (1 - cracks[:, :, None] * 0.45)
    return img


def sand():
    n = fbm(SIZE, 20, 4, 91)
    img = tint(SIZE, (0.76, 0.66, 0.46)) * (0.85 + n * 0.28)[:, :, None]
    return img * grain(SIZE, 92, 0.12)[:, :, None]


def rock():
    n = fbm(SIZE, 10, 5, 101)
    img = tint(SIZE, (0.48, 0.47, 0.44)) * (0.65 + n * 0.70)[:, :, None]
    cracks = np.clip((fbm(SIZE, 6, 4, 102) - 0.60) * 5, 0, 1)
    img *= (1 - cracks[:, :, None] * 0.40)
    return img * grain(SIZE, 103, 0.12)[:, :, None]


def foliage():
    n = fbm(SIZE, 14, 5, 111)
    blobs = np.clip((fbm(SIZE, 22, 3, 112) - 0.42) * 2.4, 0, 1)
    img = tint(SIZE, (0.16, 0.30, 0.12)) * (0.60 + n * 0.85)[:, :, None]
    img = img * (1 - blobs[:, :, None] * 0.35) + tint(SIZE, (0.10, 0.20, 0.08)) * blobs[:, :, None]
    return img * grain(SIZE, 113, 0.18)[:, :, None]


def bark():
    yy, xx = np.mgrid[0:SIZE, 0:SIZE]
    lines = 0.5 + 0.5 * np.sin(xx * 0.22 + fbm(SIZE, 6, 4, 121) * 14.0)
    img = tint(SIZE, (0.28, 0.20, 0.12)) * (0.60 + lines[:, :, None] * 0.75)
    return img * grain(SIZE, 122, 0.14)[:, :, None]


TEXTURES = {
    "IF_Grass": grass,
    "IF_Dirt": dirt,
    "IF_Concrete": concrete,
    "IF_Plaster": plaster,
    "IF_Roof": roof,
    "IF_Wood": wood,
    "IF_Metal": metal,
    "IF_Asphalt": asphalt,
    "IF_Sand": sand,
    "IF_Rock": rock,
    "IF_Foliage": foliage,
    "IF_Bark": bark,
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, fn in TEXTURES.items():
        img = np.clip(fn(), 0, 1)
        arr = (img * 255.0 + 0.5).astype(np.uint8)
        path = os.path.join(OUT, name + ".png")
        Image.fromarray(arr, mode="RGB").save(path, optimize=True)
        guid = hashlib.md5(("ironfront/textures/" + name).encode()).hexdigest()
        with open(path + ".meta", "w", encoding="utf-8") as f:
            f.write(META.format(guid=guid))
        print("%-12s %6d bytes  guid=%s" % (name, os.path.getsize(path), guid))


if __name__ == "__main__":
    main()
