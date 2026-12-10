---
name: moka-pixel-cutaway-reel
description: ภาพพิกเซลตัดข้างหม้อโมก้า อธิบายแรงดัน น้ำผ่านผงกาแฟ และการไหลเข้าสู่ห้องบน
---

# moka-pixel-cutaway-reel

ภาพพิกเซลตัดข้างหม้อโมก้า อธิบายแรงดัน น้ำผ่านผงกาแฟ และการไหลเข้าสู่ห้องบน

ติดตั้ง Python 3.10+, Pillow, NumPy, FFmpeg, Fontconfig และ Pango (`pango-view`) พร้อมฟอนต์ Noto Sans Thai หรือ Thonburi ใช้ `REEL_THAI_FONT` เลือกฟอนต์ตามชื่อ

```bash
python3 scripts/render.py --output example.mp4 --handle "@yourhandle"
```

ใช้ `GEMINI_API_KEY` ของผู้รันเพื่อพากย์ด้วย `gemini-2.5-flash-preview-tts` เสียง Kore โทนเดียวทั้งคลิปและสร้างรวดเดียว โปรแกรมจับช่วงพักเสียงจริงก่อนตัดภาพ และคงเสียงที่ 1.0x หากต้องการคลิปข้อความอย่างเดียวให้ใช้ `--silent`

นี่เป็นภาพอธิบายกลไก ปรับคำพากย์ให้ตรงกับชิ้นส่วนในภาพ

[หลักการทำงานของหม้อโมก้าจาก Bialetti](https://www.bialetti.com/us_en/learn-and-brew/post/how-the-moka-works-lift-the-lid-and-discover-all-its-secrets)

ผลลัพธ์คือ MP4 แนวตั้ง 1080×1920 ที่ 30 fps ตรวจวรรณยุกต์ ขอบตัวอักษร และความตรงกันของจังหวะภาพกับเสียงก่อนส่ง ใช้ลายน้ำจากโจทย์หรือค่าเริ่มต้นของพื้นที่ทำงาน หากไม่มีให้ละ `--handle`
