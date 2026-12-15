---
name: cup-shuffle-challenge-reel
description: เกมติดตามลูกบอลใต้แก้ว สุ่มแก้วหกใบ สลับตำแหน่งก่อนให้เลือกหมายเลขแล้วเปิดเฉลย
---

# cup-shuffle-challenge-reel

เกมติดตามลูกบอลใต้แก้ว สุ่มแก้วหกใบ สลับตำแหน่งก่อนให้เลือกหมายเลขแล้วเปิดเฉลย

ติดตั้ง Python 3.10+, Pillow, NumPy, FFmpeg, Fontconfig และ Pango (`pango-view`) พร้อมฟอนต์ Noto Sans Thai หรือ Thonburi ใช้ `REEL_THAI_FONT` เลือกฟอนต์ตามชื่อ

```bash
python3 scripts/render.py --output example.mp4
```

ใช้ `--seed` เพื่อทำซ้ำลำดับสลับ ตรวจว่าภาพเปิดแก้วท้ายคลิปสอดคล้องกับตำแหน่งลูกบอลจริง

ผลลัพธ์คือ MP4 แนวตั้ง 1080×1920 ที่ 30 fps ตรวจวรรณยุกต์ ขอบตัวอักษร และความตรงกันของจังหวะภาพกับเสียงก่อนส่ง

## ลายน้ำของผู้สร้าง

ใช้ข้อความลายน้ำที่ผู้สร้างระบุในโจทย์ โดยส่งผ่าน `--handle` ถ้าไม่ได้ส่ง ระบบจะใช้ `VIDEO_HANDLE` ที่ผู้สร้างตั้งไว้ ค่าเริ่มต้นเมื่อไม่ได้ตั้งทั้งสองอย่างคือไม่แสดงลายน้ำ ใช้ `--handle ""` เพื่อปิดลายน้ำเฉพาะงาน

## Quality, Typography & Anti-Flicker Standards
- **Typography & Optional Watermark:** Use crisp **Noto Sans Thai** for any Thai titles or labels (`font-display: block` in HTML/browser renders), apply an optional watermark only when requested by the user (blank by default), and never display raw video timestamps (`00:00`).
- **Zero-Flicker Verification:** Avoid `mixBlendMode: 'screen'` or heavy full-frame blurs that cause compositor flashes, and run `python3 scripts/verify_flicker.py <output.mp4>` on the final MP4 to confirm **0 non-transition flicker frames** before delivery.
