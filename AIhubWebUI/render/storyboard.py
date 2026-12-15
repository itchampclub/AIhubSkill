"""Render bounded storyboard data using the built-in animation and Gemini TTS."""
import argparse
import bisect
from functools import lru_cache
import json
import math
from pathlib import Path
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageOps

SKILL = Path(__file__).resolve().parents[2] / ".agents/skills/moka-pixel-cutaway-reel/scripts"
sys.path.insert(0, str(SKILL))
from narration import synthesize
from reelkit import media_duration, thai_family

SIZES = {"9:16": (1080, 1920), "16:9": (1920, 1080), "1:1": (1080, 1080)}
THEMES = {
    "explainer": ("#111d24", "#6ae1bb", "#203843"),
    "art": ("#21162c", "#efb983", "#47345b"),
    "music": ("#151e37", "#a0b3ff", "#2d4169"),
}
FPS = 30


@lru_cache(maxsize=64)
def label(text, width, size, color, weight):
    with tempfile.TemporaryDirectory(prefix="aihub-caption-") as folder:
        path = Path(folder) / "text.png"
        subprocess.run([
            "pango-view", "--no-display", "--pixels", "--margin=3", f"--width={width}",
            "--align=center", "--wrap=word-char", "--background=transparent",
            f"--font={thai_family()} {weight} {size}", f"--foreground={color}",
            f"--text={text}", f"--output={path}",
        ], check=True, capture_output=True)
        with Image.open(path) as bitmap:
            return bitmap.convert("RGBA")


def place(frame, text, width, size, color, y, max_height, weight="Regular"):
    if not text:
        return
    bitmap = label(text, width, size, color, weight)
    if bitmap.height > max_height:
        ratio = max_height / bitmap.height
        bitmap = bitmap.resize((max(1, round(bitmap.width * ratio)), round(max_height)), Image.Resampling.LANCZOS)
    frame.paste(bitmap, ((frame.width - bitmap.width) // 2, round(y)), bitmap)


def animated(draw, mid, radius, visual, t, accent, muted):
    x, y = mid
    if visual == "wave":
        points = [(x + j * radius / 45, y + math.sin(j / 8 - t * 4) * math.cos(j / 40) * radius * .32)
                  for j in range(-45, 46)]
        draw.line(points, fill=accent, width=8)
        return
    if visual == "layers":
        for n in range(5):
            lift = (n - 2) * radius * .25 + math.sin(t * 2 - n / 2) * radius * .07
            draw.polygon([(x-radius, y+lift), (x, y+lift-radius*.37),
                          (x+radius, y+lift), (x, y+lift+radius*.37)],
                         fill=muted, outline=accent, width=4)
        return
    if visual == "grid":
        for row in range(8):
            for col in range(8):
                px, py = x + (col - 3.5) * radius / 4, y + (row - 3.5) * radius / 4
                color = accent if (row + col + int(t * 8)) % 7 < 2 else muted
                r = radius / 11
                draw.rounded_rectangle((px-r, py-r, px+r, py+r), radius=8, fill=color)
        return
    for ring in range(1, 5):
        r = radius * (.28 + ring * .17)
        if visual == "orbit":
            draw.ellipse((x-r, y-r, x+r, y+r), outline=muted, width=6)
        for point in range(ring * 3):
            angle = point * math.tau / (ring * 3) + t * (.28 + ring * .14) + ring
            size = 5 + (point + ring) % 7
            px, py = x + r * math.cos(angle), y + r * math.sin(angle)
            draw.ellipse((px-size, py-size, px+size, py+size), fill=accent)


def reference_photo(photo, job_dir):
    if not isinstance(photo, dict) or photo.get("file") not in ("reference-photo.jpg", "reference-photo.png"):
        return None
    try:
        with Image.open(job_dir / photo["file"]) as src:
            if src.width * src.height > 32_000_000:
                return None
            image = ImageOps.exif_transpose(src).convert("RGB")
            image.thumbnail((1200,1200), Image.Resampling.LANCZOS)
            return image
    except (OSError, ValueError, Image.DecompressionBombError):
        return None


def render(story, output, folder, job_dir):
    width, height = SIZES[story["aspect"]]
    scenes = story["scenes"]
    duration = story["duration"]
    audio = folder / "voice.wav" if story["narration"] else None
    if audio:
        starts, _ = synthesize(audio, "moka", [scene["caption"] for scene in scenes], tone=story.get("tone") or "story")
        duration = media_duration(audio)
    else:
        starts = [i * duration / len(scenes) for i in range(len(scenes))]
    background, accent, muted = THEMES.get(story["category"], THEMES["art"])
    titles_width = round(width * .81)
    reference = reference_photo(story.get("photo"), job_dir)
    still = None
    bases = []
    for i, scene in enumerate(scenes):
        frame = Image.new("RGB", (width, height), background)
        draw = ImageDraw.Draw(frame)
        side = round(width * .055)
        draw.rounded_rectangle((side, round(height*.047), width-side, round(height*.953)),
                               radius=31, outline=muted, width=3)
        place(frame, story["title"], titles_width, 47, accent, height*.08, height*.10, "Bold")
        place(frame, scene["heading"], titles_width, 50, "#f4f6ed", height*.67, height*.085, "Bold")
        place(frame, scene["caption"], titles_width, 37, "#d2ddd9", height*.76, height*.135)
        place(frame, story["watermark"], titles_width, 26, accent, height*.9, height*.047)
        for dot in range(len(scenes)):
            left = width / 2 + (dot - len(scenes)/2) * 31
            draw.rounded_rectangle((left, height*.61, left+19, height*.61+7),
                                   radius=3, fill=accent if dot <= i else muted)
        bases.append(frame)
        if i == 0 and reference:
            still = frame.copy()
            fitted = ImageOps.contain(reference, (round(width*.69), round(height*.36)), Image.Resampling.LANCZOS)
            still.paste(fitted, ((width-fitted.width)//2, round(height*.37-fitted.height/2)))
            credit = f'ภาพถ่าย: {story["photo"]["author"]} · {story["photo"]["license"]}'
            place(still, credit, titles_width, 26, "#deebe9", height*.56, height*.043)
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24",
           "-s", f"{width}x{height}", "-r", str(FPS), "-i", "pipe:0"]
    if audio:
        cmd += ["-i", str(audio), "-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-b:a", "160k"]
    cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "veryfast", "-movflags", "+faststart", str(output)]
    if reference:
        source = story["photo"]
        cmd[-1:-1] = ["-metadata", f'comment=Photo: {source["title"]} — {source["author"]}. '
                                   f'{source["license"]} {source["licenseUrl"]} {source["source"]} (resized).']
    encode_duration = math.ceil(duration * FPS)
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as ffmpeg:
        try:
            for index in range(encode_duration):
                time = index / FPS
                scene = max(0, bisect.bisect_right(starts, time) - 1)
                if still is not None and scene == 0 and time < min(4.5, max(2.5, starts[1] * .70)):
                    frame = still
                else:
                    frame = bases[scene].copy()
                    animated(ImageDraw.Draw(frame), (width/2, height*.39), min(width*.31, height*.18),
                             scenes[scene]["visual"], time - starts[scene], accent, muted)
                ffmpeg.stdin.write(frame.tobytes())
        finally:
            ffmpeg.stdin.close()
        if ffmpeg.wait():
            raise RuntimeError("FFmpeg เรนเดอร์สตอรีบอร์ดไม่สำเร็จ")
    print(json.dumps({"duration": duration, "sceneStarts": starts, "voice": bool(audio)}))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--storyboard", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="aihub-storyboard-") as d:
        render(json.loads(args.storyboard.read_text(encoding="utf-8")), args.output, Path(d), args.storyboard.parent)


if __name__ == "__main__":
    main()
