"""Compress gallery JPEGs for faster web loading (in-place)."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "images"
GALLERY = ROOT / "gallery"
SITE_IMAGES = [ROOT / name for name in (
    "hero.jpg",
    "home-showcase.jpg",
    "dreams-confidence.jpg",
    "culture-portrait-girl.jpg",
    "culture-portrait-boy.jpg",
)]
MAX_EDGE = 1280
JPEG_QUALITY = 82


def compress(path: Path) -> tuple[int, int]:
    before = path.stat().st_size
    with Image.open(path) as im:
        im = im.convert("RGB")
        w, h = im.size
        scale = min(1.0, MAX_EDGE / max(w, h))
        if scale < 1.0:
            im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
        im.save(path, "JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)
    after = path.stat().st_size
    return before, after


def main() -> None:
    paths = sorted(GALLERY.glob("*.jpg")) + [p for p in SITE_IMAGES if p.is_file()]
    total_before = total_after = 0
    for path in paths:
        b, a = compress(path)
        total_before += b
        total_after += a
        print(f"{path.name}: {b // 1024}KB -> {a // 1024}KB")
    print(f"Total: {total_before // 1024}KB -> {total_after // 1024}KB")


if __name__ == "__main__":
    main()
