# AIhubSkill

24 สกิลสำหรับให้ AI ช่วยทำวิดีโอจากหัวข้อ รูปภาพ เสียง หรือ MIDI มีทั้งคลิปอธิบาย การ์ตูน แอนิเมชัน และเปียโน รองรับโจทย์ภาษาไทยและอังกฤษ

**เริ่มจาก [คู่มือติดตั้ง](docs/install.md)** สำหรับ Codex, Claude Code, Claude.ai, Gemini CLI, Antigravity, Cursor, GitHub Copilot และ ChatGPT

## เลือกสกิลตามงาน

| งาน | สกิล |
| --- | --- |
| อธิบายเทคโนโลยีและวิทยาศาสตร์ | [3D Tech Explainer](.agents/skills/3d-tech-explainer-reel), [Blueprint Story](.agents/skills/blueprint-story-explainer), [Tech Neon Breakdown](.agents/skills/tech-neon-breakdown-reel) |
| อธิบายกลไกของอุปกรณ์ | [Cutaway Lab](.agents/skills/cutaway-lab-reel), [Pixel 3D Mechanical](.agents/skills/pixel-3d-mechanical-reel) |
| เล่าประวัติศาสตร์และภูมิศาสตร์ไทย | [Thai Geo Story](.agents/skills/thai-geo-story-reel) |
| การ์ตูนและลิปซิงก์ | [Chibi Doodle](.agents/skills/chibi-doodle-comedy-reel), [Cultural Cartoon](.agents/skills/cultural-cartoon-reel), [Vocal Lip-Sync](.agents/skills/vocal-lipsync-reel) |
| ภาพเคลื่อนไหวและงานสร้างสรรค์จากโค้ด | [Stardust Particle](.agents/skills/stardust-particle-image), [Ink Neon Cinemagraph](.agents/skills/ink-neon-cinemagraph-reel), [ASCII Code Art](.agents/skills/ascii-code-art-reel), [Live-Code Cozy](.agents/skills/live-code-cozy-reel) |
| เกมสายตาและความจำ | [หาจุดสีต่าง 20 เลเวล](.agents/skills/odd-color-challenge-reel), [นกตัวไหนไม่ขยับ](.agents/skills/still-bird-puzzle-reel), [สลับแก้วตามลูกบอล](.agents/skills/cup-shuffle-challenge-reel), [เกมจำคำภาษาไทย](.agents/skills/thai-word-memory-reel) |
| คลิปอธิบายกลไกพร้อมเสียงพากย์ไทย | [ฮาร์ดดิสก์กับเอสเอสดี](.agents/skills/storage-read-comparison-reel), [หม้อโมก้าภาพพิกเซล](.agents/skills/moka-pixel-cutaway-reel) |
| ทดสอบหูฟัง | [กลองรอบศีรษะ 9 ตำแหน่ง](.agents/skills/spatial-drum-challenge-reel) |
| เปียโนและภาพตามจังหวะโน้ต | [Orbit Melody](.agents/skills/orbit-melody-reel), [Piano Aurora Highway](.agents/skills/piano-aurora-highway-reel), [Piano Neon Pedal](.agents/skills/piano-neon-ped-reel), [Piano Sheet Virtuoso](.agents/skills/piano-sheet-virtuoso-reel) |

## ลองสั่งงาน

ระบุลายน้ำของคุณในโจทย์ได้ทุกสกิล เช่น `ใส่ลายน้ำ @ชื่อช่องของคุณ` ถ้าไม่ได้กำหนดลายน้ำ คลิปจะไม่มีลายน้ำ [วิธีตั้งลายน้ำตอนเรนเดอร์](docs/install.md#watermark)

> ใช้สกิล stardust-particle-image ทำรูปที่แนบเป็นวิดีโออนุภาคดาวแนวนอน 16:9 โทนสีเดิมของภาพ

> ใช้สกิล thai-geo-story-reel สร้างคลิปภาษาไทยอธิบายที่มาชื่อจังหวัดสุราษฎร์ธานี พร้อมแหล่งอ้างอิง

สกิลที่มีสคริปต์หรือเทมเพลตจะเก็บไว้ในโฟลเดอร์เดียวกับ `SKILL.md` ส่วนสกิลที่เป็นคู่มือจะให้ AI สร้างโปรเจกต์จากโจทย์ของคุณ ดูเครื่องมือที่ต้องใช้ใน [คู่มือติดตั้ง](docs/install.md) และ [สกิลเสริมจากผู้พัฒนาต้นทาง](docs/upstream.md)

สำหรับคลิปเพลง ใช้ไฟล์ที่คุณมีสิทธิ์นำมาทำวิดีโอ ดาวน์โหลด SoundFont จากผู้เผยแพร่โดยตรงตามเงื่อนไขของไฟล์ สกิล Orbit Melody มีเมโลดี้ตัวอย่างสั้น ๆ สำหรับลองเรนเดอร์
