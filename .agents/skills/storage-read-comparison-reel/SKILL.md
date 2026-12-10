---
name: storage-read-comparison-reel
description: ภาพอธิบายการอ่านไฟล์ของฮาร์ดดิสก์เทียบเอสเอสดี แสดงหัวอ่าน จานหมุน ชิป และความต่างระหว่างการอ่านต่อเนื่องกับการอ่านแบบสุ่ม
---

# storage-read-comparison-reel

ภาพอธิบายการอ่านไฟล์ของฮาร์ดดิสก์เทียบเอสเอสดี แสดงหัวอ่าน จานหมุน ชิป และความต่างระหว่างการอ่านต่อเนื่องกับการอ่านแบบสุ่ม

ติดตั้ง Python 3.10+, Pillow, NumPy, FFmpeg, Fontconfig และ Pango (`pango-view`) พร้อมฟอนต์ Noto Sans Thai หรือ Thonburi ใช้ `REEL_THAI_FONT` เลือกฟอนต์ตามชื่อ

```bash
python3 scripts/render.py --output example.mp4 --handle "@yourhandle"
```

ใช้ `GEMINI_API_KEY` ของผู้รันเพื่อพากย์ด้วย `gemini-2.5-flash-preview-tts` เสียง Kore โทนเดียวทั้งคลิปและสร้างรวดเดียว โปรแกรมจับช่วงพักเสียงจริงก่อนตัดภาพ และคงเสียงที่ 1.0x หากต้องการคลิปข้อความอย่างเดียวให้ใช้ `--silent`

อธิบายเชิงหลักการด้วยภาพจำลอง หลีกเลี่ยงการอ้างตัวเลขความเร็วเมื่อไม่มีผลวัดของรุ่นที่ระบุ

[เอกสาร Intel เรื่อง latency ของ HDD และ SSD](https://www.intel.com/content/dam/www/public/us/en/documents/technology-briefs/ssd-dc-s3700-quality-of-service-tech-brief.pdf)

ผลลัพธ์คือ MP4 แนวตั้ง 1080×1920 ที่ 30 fps ตรวจวรรณยุกต์ ขอบตัวอักษร และความตรงกันของจังหวะภาพกับเสียงก่อนส่ง ใช้ลายน้ำจากโจทย์หรือค่าเริ่มต้นของพื้นที่ทำงาน หากไม่มีให้ละ `--handle`
