#!/usr/bin/env python3
"""Deterministic chroma-key matting and bottom-center sprite normalization for 长安幻梦."""

from __future__ import annotations

import argparse
from collections import deque
from pathlib import Path
from PIL import Image


def sample_corner_color(img: Image.Image) -> tuple[float, float, float]:
    w, h = img.size
    px = img.load()
    samples = []
    for cx, cy in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]:
        for dx in range(min(8, w)):
            for dy in range(min(8, h)):
                x = cx + dx if cx == 0 else cx - dx
                y = cy + dy if cy == 0 else cy - dy
                r, g, b = px[x, y][:3]
                samples.append((r, g, b))
    n = len(samples)
    return (
        sum(c[0] for c in samples) / n,
        sum(c[1] for c in samples) / n,
        sum(c[2] for c in samples) / n,
    )


def color_dist(r: int, g: int, b: int, bg: tuple[float, float, float]) -> float:
    dr = r - bg[0]
    dg = g - bg[1]
    db = b - bg[2]
    return (dr * dr + dg * dg + db * db) ** 0.5


def is_green_key(bg: tuple[float, float, float]) -> bool:
    return bg[1] > bg[0] + 45 and bg[1] > bg[2] + 45


def is_magenta_key(bg: tuple[float, float, float]) -> bool:
    return bg[0] > bg[1] + 45 and bg[2] > bg[1] + 45


def remove_chroma_bg(img: Image.Image, tol: float = 95.0, soft: float = 45.0) -> Image.Image:
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    bg = sample_corner_color(rgba)
    green_mode = is_green_key(bg)
    magenta_mode = is_magenta_key(bg)

    # 1) Flood-fill exterior background from all 4 borders
    visited = bytearray(w * h)
    bg_mask = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def matches_bg(r: int, g: int, b: int, threshold: float) -> bool:
        if color_dist(r, g, b, bg) <= threshold:
            return True
        if green_mode and g > 135 and (g - max(r, b)) > 55:
            return True
        if magenta_mode and r > 135 and b > 135 and (min(r, b) - g) > 55:
            return True
        return False

    for x in range(w):
        for y in (0, h - 1):
            idx = y * w + x
            if not visited[idx]:
                r, g, b, _ = px[x, y]
                if matches_bg(r, g, b, tol):
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            idx = y * w + x
            if not visited[idx]:
                r, g, b, _ = px[x, y]
                if matches_bg(r, g, b, tol):
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        bg_mask[cy * w + cx] = 1
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx]:
                    r, g, b, _ = px[nx, ny]
                    if matches_bg(r, g, b, tol):
                        visited[nidx] = 1
                        q.append((nx, ny))

    # 2) Also clear tight interior holes (between legs/arms/weapon) that strongly match pure chroma key
    if green_mode or magenta_mode:
        for y in range(h):
            for x in range(w):
                idx = y * w + x
                if not bg_mask[idx]:
                    r, g, b, _ = px[x, y]
                    if green_mode and g > 185 and (g - max(r, b)) > 105:
                        bg_mask[idx] = 1
                    elif magenta_mode and r > 185 and b > 185 and (min(r, b) - g) > 105:
                        bg_mask[idx] = 1

    # 3) Apply alpha + feather 1-2px fringe + despill chroma tint
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            r, g, b, _ = px[x, y]
            if bg_mask[idx]:
                px[x, y] = (0, 0, 0, 0)
                continue

            # Check if adjacent to background
            near_bg = False
            for dy in (-2, -1, 0, 1, 2):
                for dx in (-2, -1, 0, 1, 2):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and bg_mask[ny * w + nx]:
                        near_bg = True
                        break
                if near_bg:
                    break

            if near_bg:
                # Spill suppression on border pixels
                if green_mode:
                    spill = g - max(r, b)
                    if spill > 0:
                        g = max(r, b)
                    d = color_dist(px[x, y][0], px[x, y][1], px[x, y][2], bg)
                    if d < tol + soft:
                        alpha = int(max(0, min(255, (d - tol * 0.72) / (soft + tol * 0.28) * 255)))
                    else:
                        alpha = 255
                elif magenta_mode:
                    spill = min(r, b) - g
                    if spill > 0:
                        r = max(g, r - spill)
                        b = max(g, b - spill)
                    d = color_dist(px[x, y][0], px[x, y][1], px[x, y][2], bg)
                    if d < tol + soft:
                        alpha = int(max(0, min(255, (d - tol * 0.72) / (soft + tol * 0.28) * 255)))
                    else:
                        alpha = 255
                else:
                    alpha = 255
                px[x, y] = (r, g, b, alpha)

    # 4) Remove tiny isolated 1-2px islands caused by JPEG/generation noise
    alpha_ch = rgba.getchannel("A")
    apx = alpha_ch.load()
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if apx[x, y] > 0:
                neighbors = 0
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        if (dx or dy) and apx[x + dx, y + dy] > 32:
                            neighbors += 1
                if neighbors <= 1:
                    px[x, y] = (0, 0, 0, 0)

    # 5) Color-bleed RGB from opaque neighbors into fully transparent pixels (prevents dark/green halos under linear filtering)
    w_a, h_a = rgba.size
    px_b = rgba.load()
    for _pass in range(3):
        updates = []
        for y in range(h_a):
            for x in range(w_a):
                if px_b[x, y][3] == 0:
                    sr = sg = sb = cnt = 0
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            nx, ny = x + dx, y + dy
                            if 0 <= nx < w_a and 0 <= ny < h_a:
                                nr, ng, nb, na = px_b[nx, ny]
                                if na > 64:
                                    sr += nr
                                    sg += ng
                                    sb += nb
                                    cnt += 1
                    if cnt > 0:
                        updates.append((x, y, (sr // cnt, sg // cnt, sb // cnt, 0)))
        for ux, uy, col in updates:
            px_b[ux, uy] = col

    return rgba


def normalize_sprite(
    src: Path,
    dst: Path,
    canvas_size: int = 512,
    content_max: int = 468,
    bottom_pad: int = 20,
    flip_x: bool = False,
) -> None:
    with Image.open(src) as img:
        img.load()
        matted = remove_chroma_bg(img)
        if flip_x:
            matted = matted.transpose(Image.FLIP_LEFT_RIGHT)

        # Find tight bbox of visible pixels (alpha >= 24)
        alpha = matted.getchannel("A")
        mask = alpha.point(lambda a: 255 if a >= 24 else 0)
        bbox = mask.getbbox()
        if not bbox:
            raise RuntimeError(f"Empty sprite after chroma removal: {src}")

        cropped = matted.crop(bbox)
        cw, ch = cropped.size
        scale = min(content_max / cw, content_max / ch)
        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

        out = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
        ox = (canvas_size - nw) // 2
        oy = canvas_size - bottom_pad - nh
        out.paste(resized, (ox, max(4, oy)), resized)

        dst.parent.mkdir(parents=True, exist_ok=True)
        out.save(dst, format="PNG", optimize=True)


def normalize_bg(src: Path, dst: Path, width: int = 1280, height: int = 720) -> None:
    with Image.open(src) as img:
        img.load()
        rgb = img.convert("RGB")
        sw, sh = rgb.size
        target_ratio = width / height
        src_ratio = sw / sh
        if src_ratio > target_ratio:
            new_w = int(round(sh * target_ratio))
            left = (sw - new_w) // 2
            rgb = rgb.crop((left, 0, left + new_w, sh))
        elif src_ratio < target_ratio:
            new_h = int(round(sw / target_ratio))
            top = (sh - new_h) // 2
            rgb = rgb.crop((0, top, sw, top + new_h))
        resized = rgb.resize((width, height), Image.Resampling.LANCZOS)
        dst.parent.mkdir(parents=True, exist_ok=True)
        resized.save(dst, format="PNG", optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=["sprite", "bg"], required=True)
    parser.add_argument("--src", type=Path, required=True)
    parser.add_argument("--dst", type=Path, required=True)
    parser.add_argument("--flip-x", action="store_true")
    parser.add_argument("--size", type=int, default=512)
    args = parser.parse_args()
    if args.mode == "bg":
        normalize_bg(args.src, args.dst)
    else:
        cmax = int(round(args.size * 0.91))
        bpad = max(10, int(round(args.size * 0.04)))
        normalize_sprite(args.src, args.dst, canvas_size=args.size, content_max=cmax, bottom_pad=bpad, flip_x=args.flip_x)
    print(f"Normalized {args.src.name} -> {args.dst}")


if __name__ == "__main__":
    main()
