"""Generate and time one continuous Gemini 2.5 Flash TTS narration."""
import base64
import itertools
import json
import os
import re
import subprocess
from urllib.error import HTTPError
from urllib.request import Request, urlopen
import wave

MODEL = "gemini-2.5-flash-preview-tts"
VOICE = "Kore"
STYLE = (
    "คุณเป็นผู้บรรยายภาษาไทยกลางเจ้าของภาษา เล่าเรื่องเทคโนโลยีด้วยโทนอบอุ่น "
    "ออกเสียงชัด ใช้ความเร็วพูดธรรมชาติ โทนและระดับเสียงคงที่ "
    "ให้อ่านเฉพาะข้อความใต้คำว่าบทพากย์ตามตัวอักษรครบทุกประโยค "
    "หยุดเงียบประมาณหนึ่งวินาทีระหว่างแต่ละย่อหน้า ห้ามอ่านคำสั่งนี้\n\nบทพากย์\n"
)

SCRIPTS = {
    "storage": [
        "ถ้าข้อมูลอยู่ติดกัน ฮาร์ดดิสก์อ่านต่อเนื่องได้ เพราะหัวอ่านไม่ต้องย้ายตำแหน่งบ่อย",
        "ถ้าข้อมูลกระจาย หัวอ่านต้องเลื่อนไปอีกแทร็ก และรอให้จานหมุนมาถึงตำแหน่งที่ต้องการ",
        "เอส เอส ดี ไม่มีจานหมุนหรือหัวอ่านที่ต้องเคลื่อนที่ เวลาอ่านไฟล์ชิ้นเล็กแบบสุ่มจึงมักตอบสนองได้เร็วกว่า",
    ],
    "moka": [
        "เมื่อหม้อโมก้าร้อนขึ้น ไอน้ำสะสมเหนือผิวน้ำในห้องล่าง แล้วเพิ่มแรงดันภายใน",
        "แรงดันดันน้ำร้อนขึ้นทางกรวย ผ่านผงกาแฟในตะกร้ากรอง",
        "น้ำกาแฟไหลออกจากปลายท่อตรงกลาง แล้วค่อยค่อยสะสมในห้องด้านบน",
    ],
}


def speech_paragraphs(kind, paragraphs):
    return paragraphs or SCRIPTS[kind]


def pause_bounds(path, paragraphs, duration):
    max_take = max(30, sum(map(len, paragraphs)) * .17 + 7)
    if not 4 <= duration <= max_take:
        raise RuntimeError("ความยาวเสียงพากย์ผิดปกติ")
    # Score pauses against the rough relative lengths of paragraphs, then cut at recorded pauses.
    run = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(path), "-af",
                          "silencedetect=n=-37dB:d=0.18", "-f", "null", "-"],
                         text=True, capture_output=True, check=True)
    gaps = [(float(e) - float(d), float(e), float(d)) for e, d in re.findall(
        r"silence_end: ([\d.]+)\s+\|\s+silence_duration: ([\d.]+)", run.stderr
    )]
    active_start = next((end for start, end, _ in gaps if start < .03), 0)
    active_end = next((start for start, end, _ in reversed(gaps) if end > duration - .06), duration)
    if active_end - active_start < 4:
        raise RuntimeError("Gemini TTS returned insufficient speech")
    if any(length > 3.0 and start > active_start and end < active_end for start, end, length in gaps):
        raise RuntimeError("พบช่วงเงียบยาวผิดปกติกลางเสียงพากย์")
    internal = [(end - .06, length) for start, end, length in gaps
                if start > active_start + 1.2 and end < active_end - 1.2]
    total_chars = sum(map(len, paragraphs))
    expected = [active_start + (active_end-active_start) * sum(map(len, paragraphs[:i])) / total_chars
                for i in range(1, len(paragraphs))]
    valid = []
    for group in itertools.combinations(internal, len(expected)):
        times = [t for t, _ in group]
        if (all(abs(t-e) < 2.6 for t, e in zip(times, expected))
                and all(b-a > 1.15 for a, b in zip([active_start, *times], [*times, active_end]))):
            score = sum(abs(t-e) * .35 - min(gap, 1.2) for (t,gap),e in zip(group,expected))
            valid.append((score, times))
    if not valid:
        raise RuntimeError("Could not verify narration paragraph boundaries from the recorded pauses")
    return active_start, active_end, min(valid)[1]


def synthesize_take(destination, paragraphs):
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise RuntimeError("กรุณาตั้งค่า GEMINI_API_KEY สำหรับเสียงพากย์")
    endpoint = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    request = Request(endpoint, data=json.dumps({
        "contents": [{"parts": [{"text": STYLE + "\n\n".join(paragraphs)}]}],
        "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {
            "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}
        }},
    }).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
    try:
        with urlopen(request, timeout=100) as response:
            result = json.load(response)
    except HTTPError as error:
        raise RuntimeError(f"Gemini 2.5 Flash TTS HTTP {error.code}") from None
    parts = result["candidates"][0]["content"]["parts"]
    inline = next(p["inlineData"] for p in parts if p.get("inlineData", {}).get("data"))
    pcm = base64.b64decode(inline["data"])
    rate = int(re.search(r"rate=(\d+)", inline.get("mimeType", "")).group(1)) if "rate=" in inline.get("mimeType", "") else 24000
    raw = destination.with_name("raw-narration.wav")
    with wave.open(str(raw), "wb") as wav:
        wav.setparams((1, 2, rate, 0, "NONE", "not compressed"))
        wav.writeframes(pcm)
    duration = len(pcm) / (2 * rate)
    start, end, cuts = pause_bounds(raw, paragraphs, duration)
    lead, tail = max(0, start - .12), min(duration, end + .20)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(lead), "-to", str(tail),
                    "-i", str(raw), "-ar", "48000", str(destination)], check=True)
    return [0, *[round(t-lead, 3) for t in cuts]], paragraphs


def synthesize(destination, kind, paragraphs=None):
    paragraphs = speech_paragraphs(kind, paragraphs)
    for attempt in range(2):
        try:
            return synthesize_take(destination, paragraphs)
        except (RuntimeError, StopIteration, KeyError, IndexError) as error:
            if "HTTP " in str(error) or "GEMINI_API_KEY" in str(error):
                raise
            if attempt == 1:
                raise RuntimeError(f"ตรวจเสียงพากย์ไม่ผ่านหลังลองทั้งบทสองครั้ง: {error}") from None
