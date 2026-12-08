#!/usr/bin/env python3
"""Prepare the V04 showcase media from the pinned V03 capture pack.

Every image written here is either a lossless-resolution WebP derivative of an
original product capture or an exact rectangular crop of one. Nothing inside a
screen area is retouched. Crops and their source rectangles are recorded in
showcase/media/PROVENANCE.csv so each published pixel can be traced back.

Usage:
    python3 showcase/tools/prepare_media.py /path/to/Doyofy_Showcase_V03

The V03 pack is the dated capture set of main @ 0927cb63 (7 December 2026).
"""
from __future__ import annotations

import csv
import hashlib
import sys
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "media"
COMMIT = "0927cb63de2ee6e1912a3822368006aff21bf485"

# Full captures used by the reader (DPR 2 originals, re-encoded only).
FULL = [
    "phone-home", "phone-guest-cover", "phone-reveal-1", "phone-reveal-2", "phone-reveal-3",
    "phone-invitation-card", "phone-guest-rsvp", "phone-guest-pass", "phone-gate", "phone-gate-search",
    "phone-gate-party", "phone-party", "phone-seating", "phone-overview", "phone-overview-dark",
    "phone-catering", "phone-editor-tools", "phone-create-design", "phone-create-details",
    "phone-occasion", "phone-share-queue", "phone-templates", "phone-guests", "phone-replies-unmatched",
    "desk-overview", "desk-overview-dark", "desk-editor", "desk-guests", "desk-seating", "desk-gate-search",
    "desk-replies-unmatched", "desk-catering", "desk-home", "desk-share-queue",
    "tablet-overview", "tablet-seating", "tablet-editor",
]

# Exact crops: name -> (source capture, (left, top, width, height) in source pixels, note)
CROPS = {
    "crop-party-confirmed": ("phone-party", (140, 190, 620, 470), "Al Harbi party: four confirmed, Table 1"),
    "crop-party-opened": ("phone-party", (20, 670, 740, 140), "Invitation opened on 18 November, recorded by the platform"),
    "crop-seat-table1": ("desk-seating", (1280, 750, 330, 340), "Table 1 — elders at 13/12, highlighted as over capacity"),
    "crop-seat-warning": ("desk-seating", (70, 1520, 1560, 150), "Over-capacity warning with two corrective actions"),
    "crop-seat-map": ("desk-seating", (78, 490, 1540, 992), "Hall view: occupancy, tables and capacity rings"),
    "crop-gate-party": ("phone-gate-party", (24, 330, 732, 650), "Arrival: four confirmed, two arrived, two entering now"),
    "crop-guest-chips": ("desk-guests", (720, 630, 1640, 110), "Status filters with live counts"),
    "crop-guest-row": ("desk-guests", (60, 1295, 2300, 160), "Confirmed party without a table: the next action sits in the row"),
    "crop-envelope": ("phone-guest-cover", (40, 700, 700, 560), "Guest view: the sealed envelope before opening"),
}

ARCHIVE = {
    "archive-candlelit-3d": ("assets/archive/desktop-wine-candlelit-3d-low.png", None,
                             "Retired 3D candlelit environment; design-book preview, capture date unknown"),
    "archive-face-1": ("assets/archive/signature-faces.png", (77, 509, 294, 414),
                           "Signature ribbon face 1; design-book preview, capture date unknown"),
    "archive-face-2": ("assets/archive/signature-faces.png", (391, 509, 294, 414),
                           "Signature ribbon face 2; design-book preview, capture date unknown"),
    "archive-face-3": ("assets/archive/signature-faces.png", (705, 509, 294, 414),
                           "Signature ribbon face 3; design-book preview, capture date unknown"),
    "archive-face-4": ("assets/archive/signature-faces.png", (1019, 509, 294, 414),
                           "Signature ribbon face 4; design-book preview, capture date unknown"),
    "archive-face-5": ("assets/archive/signature-faces.png", (1333, 509, 294, 414),
                           "Signature ribbon face 5; design-book preview, capture date unknown"),
    "archive-face-6": ("assets/archive/signature-faces.png", (1647, 509, 294, 414),
                           "Signature ribbon face 6; design-book preview, capture date unknown"),
}


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save_webp(img: Image.Image, dest: Path) -> None:
    img.convert("RGB").save(dest, "WEBP", quality=90, method=6)


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    v03 = Path(sys.argv[1]).resolve()
    caps = v03 / "captures"
    if not caps.is_dir():
        print(f"captures/ not found under {v03}")
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    rows = []
    for name in FULL:
        src = caps / f"{name}.png"
        dest = OUT / f"{name}.webp"
        with Image.open(src) as im:
            save_webp(im, dest)
            size = im.size
        rows.append([dest.name, f"captures/{src.name}", sha(src), "full", f"{size[0]}x{size[1]}", COMMIT, ""])
    for name, (cap, box, note) in CROPS.items():
        src = caps / f"{cap}.png"
        dest = OUT / f"{name}.webp"
        l, t, w, h = box
        with Image.open(src) as im:
            save_webp(im.crop((l, t, l + w, t + h)), dest)
        rows.append([dest.name, f"captures/{src.name}", sha(src), f"crop {l},{t},{w},{h}", f"{w}x{h}", COMMIT, note])
    for name, (rel, box, note) in ARCHIVE.items():
        src = v03 / rel
        dest = OUT / f"{name}.webp"
        with Image.open(src) as im:
            out = im.crop((box[0], box[1], box[0] + box[2], box[1] + box[3])) if box else im
            save_webp(out, dest)
            size = out.size
        rows.append([dest.name, rel, sha(src), f"crop {box}" if box else "full", f"{size[0]}x{size[1]}",
                     "archive (studio-design-book/previews)", note])
    with (OUT / "PROVENANCE.csv").open("w", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["file", "source", "source_sha256", "operation", "pixels", "commit", "note"])
        w.writerows(rows)
    print(f"wrote {len(rows)} media files to {OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
