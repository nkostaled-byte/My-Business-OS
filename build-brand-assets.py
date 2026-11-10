"""Build My Business OS brand assets from the official logo PNG.

Source of truth: the supplied logo image (icon + wordmark on white).
Everything is cut from those pixels, so the artwork is exact — no redrawing.

Outputs
  public/brand/logo/    icon + light/dark lockups (PNG and SVG)
  public/brand/         site-referenced lockups (same paths as before)
  public/icons/         favicons, apple-touch, android chrome, manifest
  public/brand/social/  1200x630 Open Graph card
"""

from __future__ import annotations

import base64
import io
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SOURCE = Path(r"C:\Users\Administrator\Downloads\My Business OS Colourful Icon Logo.png")
PROJECT = Path(r"C:\Users\Administrator\Documents\Projects\My-Business-OS")
PUBLIC = PROJECT / "public"
BRAND_DIR = PUBLIC / "brand"
LOGO_DIR = BRAND_DIR / "logo"
SOCIAL_DIR = BRAND_DIR / "social"
ICONS_DIR = PUBLIC / "icons"

for d in (BRAND_DIR, LOGO_DIR, SOCIAL_DIR, ICONS_DIR):
    d.mkdir(parents=True, exist_ok=True)

CYAN = "#18B9E8"
CHARCOAL = "#13212F"
MUTED = "#8FA3B8"

# Crop bands found from the source's row density
ICON_BAND = (100, 760)
WORDMARK_BAND = (760, 1000)

FONT_SEMI = r"C:\Windows\Fonts\seguisb.ttf"

# Lockup proportions taken from the original artwork
WORD_TO_ICON = 0.225


# ---------------------------------------------------------------------------
# Extraction
# ---------------------------------------------------------------------------
def content_bbox(img: Image.Image, band: tuple[int, int]) -> tuple[int, int, int, int]:
    a = np.asarray(img)
    sub = a[band[0] : band[1]]
    mask = sub.astype(int).sum(2) < 720
    ys, xs = np.where(mask)
    return (
        int(xs.min()),
        int(ys.min()) + band[0],
        int(xs.max()) + 1,
        int(ys.max()) + band[0] + 1,
    )


def cutout_icon(img: Image.Image, bbox: tuple[int, int, int, int]) -> Image.Image:
    """Remove the white plate and un-mix the antialiased edge."""
    crop = np.asarray(img.crop(bbox)).astype(np.float32)
    minc = crop.min(2)

    alpha = np.clip((255.0 - minc) / 235.0, 0.0, 1.0)
    alpha[alpha < 0.12] = 0.0

    safe = np.maximum(alpha, 1e-3)[:, :, None]
    rgb = np.clip((crop - 255.0 * (1.0 - safe)) / safe, 0, 255)

    out = Image.fromarray(np.dstack([rgb, alpha * 255.0]).astype(np.uint8), "RGBA")
    return out.crop(out.getbbox())


def cutout_wordmark(
    img: Image.Image, bbox: tuple[int, int, int, int], dark_background: bool
) -> Image.Image:
    """Recover the wordmark with coverage alpha from its white plate.

    Alpha comes from the darkest channel, so antialiasing stays exact and the
    enclosed counters (B, e, s) become transparent instead of white.
    Cyan stays cyan; neutral ink becomes white for dark backgrounds.
    """
    crop = np.asarray(img.crop(bbox)).astype(np.float32)
    minc = crop.min(2)
    sat = crop.max(2) - minc

    alpha = (255.0 - minc) / 255.0
    neutral = sat < 40
    alpha = np.where(neutral, np.clip(alpha * 1.09, 0, 1), np.clip(alpha, 0, 1))

    rgb = crop.copy()
    ink = np.array([12, 19, 29] if not dark_background else [248, 250, 252], np.float32)
    for channel in range(3):
        rgb[:, :, channel] = np.where(neutral, ink[channel], crop[:, :, channel])

    out = Image.fromarray(np.dstack([rgb, alpha * 255.0]).astype(np.uint8), "RGBA")
    return out.crop(out.getbbox())


# ---------------------------------------------------------------------------
# Composition helpers
# ---------------------------------------------------------------------------
def square_icon(icon: Image.Image, size: int, pad: float = 0.04) -> Image.Image:
    inner = int(size * (1 - pad * 2))
    scale = min(inner / icon.width, inner / icon.height)
    resized = icon.resize(
        (max(1, round(icon.width * scale)), max(1, round(icon.height * scale))),
        Image.LANCZOS,
    )
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(
        resized, ((size - resized.width) // 2, (size - resized.height) // 2)
    )
    return canvas


def petals_only() -> Image.Image:
    """The four coloured shapes without the dark plate.

    App icons are masked by the OS, so carrying the logo's own rounded square
    creates a visible second frame. Dropping it keeps the mark's negative-space
    centre and composites seamlessly on any tile.
    """
    arr = np.asarray(ICON_CUT).astype(np.float32)
    rgb, alpha = arr[:, :, :3], arr[:, :, 3] / 255.0
    sat = rgb.max(2) - rgb.min(2)
    keep = np.clip((sat - 30.0) / 70.0, 0.0, 1.0) * alpha
    out = Image.fromarray(
        np.dstack([rgb, keep * 255.0]).astype(np.uint8), "RGBA"
    )
    return out.crop(out.getbbox())


def icon_on(size: int, pad: float = 0.10) -> Image.Image:
    """App-icon tile: flat brand ground with the petal mark centred.

    A flat fill avoids palette banding in the dark gradient at 128 colours.
    """
    tile = Image.new("RGBA", (size, size), CHARCOAL)
    inner = int(size * (1 - pad * 2))
    mark = petals_only()
    scale = min(inner / mark.width, inner / mark.height)
    mark = mark.resize(
        (max(1, round(mark.width * scale)), max(1, round(mark.height * scale))),
        Image.LANCZOS,
    )
    tile.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    return tile


def small_favicon(size: int) -> Image.Image:
    """Tight, lightly sharpened render — 16px has no room for padding."""
    tile = square_icon(ICON_CUT, size * 4, pad=0.0).resize((size, size), Image.LANCZOS)
    return tile.filter(ImageFilter.UnsharpMask(radius=0.6, percent=90, threshold=0))


def lockup(icon_h: int, dark: bool, gap_ratio: float = 0.17, pad_ratio: float = 0.16):
    word = WORD_DARK if dark else WORD_LIGHT
    icon = ICON_CUT.resize((icon_h, icon_h), Image.LANCZOS)
    word_h = round(icon_h * WORD_TO_ICON)
    word_img = word.resize(
        (round(word.width * word_h / word.height), word_h), Image.LANCZOS
    )
    gap = round(icon_h * gap_ratio)
    pad = round(icon_h * pad_ratio)

    canvas = Image.new(
        "RGBA", (pad * 2 + icon.width + gap + word_img.width, pad * 2 + icon.height)
    )
    canvas.alpha_composite(icon, (pad, pad))
    canvas.alpha_composite(
        word_img, (pad + icon.width + gap, (canvas.height - word_img.height) // 2)
    )
    return canvas


def compact(img: Image.Image, colors: int = 128) -> Image.Image:
    """Flat brand art quantises cleanly and cuts file weight ~5x."""
    if img.mode != "RGBA":
        return img
    return img.quantize(colors=colors, method=Image.FASTOCTREE).convert("RGBA")


def save_png(img: Image.Image, path: Path) -> None:
    compact(img).save(path, optimize=True)


def save_flat(img: Image.Image, path: Path) -> None:
    """Opaque icons: drop the source's faint noise, keep the file small."""
    img.convert("RGB").quantize(colors=128, method=Image.FASTOCTREE).save(
        path, optimize=True
    )


def png_bytes(img: Image.Image) -> bytes:
    buf = io.BytesIO()
    compact(img).save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def svg_wrap(img: Image.Image) -> str:
    """Exact artwork inside an SVG container so existing .svg paths keep working."""
    data = base64.b64encode(png_bytes(img)).decode("ascii")
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="0 0 {img.width} {img.height}" '
        f'width="{img.width}" height="{img.height}" role="img">\n'
        f'  <image width="{img.width}" height="{img.height}" '
        f'href="data:image/png;base64,{data}"/>\n'
        "</svg>\n"
    )


# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
SRC = Image.open(SOURCE).convert("RGB")
ICON_CUT = cutout_icon(SRC, content_bbox(SRC, ICON_BAND))
WORD_LIGHT = cutout_wordmark(SRC, content_bbox(SRC, WORDMARK_BAND), False)
WORD_DARK = cutout_wordmark(SRC, content_bbox(SRC, WORDMARK_BAND), True)

print(f"icon {ICON_CUT.size}   wordmark {WORD_LIGHT.size}")

# --- icons -----------------------------------------------------------------
save_png(square_icon(ICON_CUT, 512), ICONS_DIR / "icon-512.png")
save_png(square_icon(ICON_CUT, 512), LOGO_DIR / "my-business-os-icon.png")

small_favicon(16).save(ICONS_DIR / "favicon-16x16.png")
small_favicon(32).save(ICONS_DIR / "favicon-32x32.png")

save_flat(icon_on(180, pad=0.12), ICONS_DIR / "apple-touch-icon.png")
save_flat(
    icon_on(192, pad=0.10), ICONS_DIR / "android-chrome-192x192.png"
)
save_flat(
    icon_on(512, pad=0.10), ICONS_DIR / "android-chrome-512x512.png"
)
# Maskable: art inside the 80% safe circle
save_flat(
    icon_on(512, pad=0.14), ICONS_DIR / "icon-maskable-512.png"
)

ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
small_favicon(64).save(ICONS_DIR / "favicon.ico", format="ICO", sizes=ico_sizes)

(ICONS_DIR / "favicon.svg").write_text(
    svg_wrap(square_icon(ICON_CUT, 64)), encoding="utf-8"
)
(ICONS_DIR / "icon-192.svg").write_text(
    svg_wrap(square_icon(ICON_CUT, 128)), encoding="utf-8"
)

# --- lockups ---------------------------------------------------------------
primary = lockup(320, dark=False)
primary_dark = lockup(320, dark=True)

save_png(primary, LOGO_DIR / "my-business-os-primary.png")
save_png(primary_dark, LOGO_DIR / "my-business-os-dark.png")

for target in (
    LOGO_DIR / "my-business-os-primary.svg",
    LOGO_DIR / "my-business-os-horizontal.svg",
    BRAND_DIR / "my-business-os.svg",
):
    target.write_text(svg_wrap(primary), encoding="utf-8")

for target in (
    LOGO_DIR / "my-business-os-dark.svg",
    LOGO_DIR / "my-business-os-horizontal-dark.svg",
    BRAND_DIR / "my-business-os-dark.svg",
):
    target.write_text(svg_wrap(primary_dark), encoding="utf-8")

(LOGO_DIR / "my-business-os-icon.svg").write_text(
    svg_wrap(square_icon(ICON_CUT, 512)), encoding="utf-8"
)

# --- Open Graph card -------------------------------------------------------
SCALE = 2
W, H = 1200 * SCALE, 630 * SCALE


def build_og(dark: bool = True) -> Image.Image:
    bg_top = (11, 17, 24) if dark else (250, 251, 252)
    bg_bottom = (17, 26, 36) if dark else (240, 243, 247)
    card = Image.new("RGB", (W, H), bg_top)
    draw = ImageDraw.Draw(card, "RGBA")

    for y in range(H):
        t = y / H
        draw.line(
            [(0, y), (W, y)],
            fill=tuple(
                round(bg_top[i] + (bg_bottom[i] - bg_top[i]) * t) for i in range(3)
            ),
        )

    step = 40 * SCALE
    grid = (255, 255, 255, 9) if dark else (12, 19, 29, 9)
    for x in range(0, W, step):
        draw.line([(x, 0), (x, H)], fill=grid, width=1)
    for y in range(0, H, step):
        draw.line([(0, y), (W, y)], fill=grid, width=1)

    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    r = 460 * SCALE
    gdraw.ellipse(
        [W - r // 2 - 120 * SCALE, -r // 2, W - 120 * SCALE + r // 2, r],
        fill=(24, 185, 232, 46 if dark else 26),
    )
    gdraw.ellipse(
        [-r // 3, H - r // 2, r * 2 // 3, H + r // 2],
        fill=(217, 54, 145, 34 if dark else 18),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(90 * SCALE))
    card = Image.alpha_composite(card.convert("RGBA"), glow).convert("RGB")
    draw = ImageDraw.Draw(card, "RGBA")

    icon_h = 176 * SCALE
    icon = ICON_CUT.resize((icon_h, icon_h), Image.LANCZOS)
    word = WORD_DARK if dark else WORD_LIGHT
    word_h = round(icon_h * 0.235)
    word_img = word.resize(
        (round(word.width * word_h / word.height), word_h), Image.LANCZOS
    )
    gap = round(icon_h * 0.20)
    total = icon.width + gap + word_img.width
    left = (W - total) // 2
    top = 280 * SCALE - icon_h // 2

    card.paste(icon, (left, top), icon)
    card.paste(
        word_img,
        (left + icon.width + gap, top + (icon.height - word_img.height) // 2),
        word_img,
    )

    tag_y = top + icon.height + 58 * SCALE
    draw.line(
        [(W // 2 - 32 * SCALE, tag_y), (W // 2 + 32 * SCALE, tag_y)],
        fill=(24, 185, 232, 210),
        width=2 * SCALE,
    )

    tag_font = ImageFont.truetype(FONT_SEMI, 21 * SCALE)
    url_font = ImageFont.truetype(FONT_SEMI, 15 * SCALE)

    tagline = "ONE SYSTEM. EVERY BUSINESS FUNCTION."
    draw.text(
        ((W - draw.textlength(tagline, font=tag_font)) // 2, tag_y + 26 * SCALE),
        tagline,
        font=tag_font,
        fill=(143, 163, 184) if dark else (90, 106, 122),
    )

    url = "dashboard.mygrafixmedia.com"
    draw.text(
        ((W - draw.textlength(url, font=url_font)) // 2, tag_y + 74 * SCALE),
        url,
        font=url_font,
        fill=(92, 112, 134) if dark else (130, 145, 160),
    )
    return card


og = build_og(dark=True).resize((1200, 630), Image.LANCZOS)
og.save(SOCIAL_DIR / "my-business-os-og.png", optimize=True)
og.convert("RGB").save(
    SOCIAL_DIR / "my-business-os-og.jpg", quality=90, optimize=True, progressive=True
)
build_og(dark=False).resize((1200, 630), Image.LANCZOS).save(
    SOCIAL_DIR / "my-business-os-og-light.png", optimize=True
)

# --- Manifest --------------------------------------------------------------
(ICONS_DIR / "site.webmanifest").write_text(
    """{
  "name": "My Business OS",
  "short_name": "My Business OS",
  "description": "Bookings, orders, point of sale, inventory and analytics in one platform.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#13212F",
  "theme_color": "#13212F",
  "icons": [
    { "src": "/icons/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icons/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
""",
    encoding="utf-8",
)

print("Brand assets rebuilt from the official logo.")