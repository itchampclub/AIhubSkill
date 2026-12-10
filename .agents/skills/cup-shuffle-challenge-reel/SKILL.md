---
name: cup-shuffle-challenge-reel
description: เกมติดตามลูกบอลใต้แก้ว สุ่มแก้วหกใบ สลับตำแหน่งก่อนให้เลือกหมายเลขแล้วเปิดเฉลย
---

# cup-shuffle-challenge-reel

เกมติดตามลูกบอลใต้แก้ว สุ่มแก้วหกใบ สลับตำแหน่งก่อนให้เลือกหมายเลขแล้วเปิดเฉลย

ติดตั้ง Python 3.10+, Pillow, NumPy, FFmpeg, Fontconfig และ Pango (`pango-view`) พร้อมฟอนต์ Noto Sans Thai หรือ Thonburi ใช้ `REEL_THAI_FONT` เลือกฟอนต์ตามชื่อ

```bash
python3 scripts/render.py --output example.mp4 --handle "@yourhandle"
```

ใช้ `--seed` เพื่อทำซ้ำลำดับสลับ ตรวจว่าภาพเปิดแก้วท้ายคลิปสอดคล้องกับตำแหน่งลูกบอลจริง

ผลลัพธ์คือ MP4 แนวตั้ง 1080×1920 ที่ 30 fps ตรวจวรรณยุกต์ ขอบตัวอักษร และความตรงกันของจังหวะภาพกับเสียงก่อนส่ง ใช้ลายน้ำจากโจทย์หรือค่าเริ่มต้นของพื้นที่ทำงาน หากไม่มีให้ละ `--handle`
