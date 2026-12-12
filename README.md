# AIhubSkill

[คลังสกิล AIhubSkill](.agents/skills/) สำหรับให้ AI ช่วยทำวิดีโอจากหัวข้อ รูปภาพ เสียง หรือ MIDI มีทั้งคลิปอธิบาย การ์ตูน แอนิเมชัน และเปียโน รองรับโจทย์ภาษาไทยและอังกฤษ

## เริ่มใช้งาน

**ใช้กับ AI** วางลิงก์ `https://github.com/itchampclub/AIhubSkill` ในแชตได้เลย ผู้ช่วยที่อ่าน repo ได้ให้เปิด [คู่มือสำหรับผู้ช่วย AI](AGENTS.md) แล้วถามก่อนว่า **ต้องการอ่านและลองใช้สกิลในแชต ติดตั้งเฉพาะสกิล หรือติดตั้งพร้อม AIhubWebUI?** ถ้าบอกงานที่อยากทำมาด้วย AI จะช่วยเลือกสกิลให้ได้

> เปิด https://github.com/itchampclub/AIhubSkill แล้วอ่าน AGENTS.md ช่วยเลือกสกิลที่เหมาะกับงานของฉัน แล้วถามว่าฉันต้องการลองใช้ในแชต ติดตั้งเฉพาะสกิล หรือเพิ่ม WebUI ด้วย

**ติดตั้งเอง** [ดาวน์โหลดชุดติดตั้ง ZIP](https://github.com/itchampclub/AIhubSkill/archive/refs/heads/main.zip) แล้วแตกไฟล์ เปิด `Install.command` บน macOS, `Install.cmd` บน Windows หรือรัน `python3 install.py` บน Linux เมนูให้เลือกติดตั้งสกิล เปิด WebUI หรือสร้าง ZIP สำหรับอัปโหลดสกิล [วิธีติดตั้งและสิ่งที่ต้องมี](docs/install.md)

## ใช้ผ่าน AIhubWebUI

ติดตั้งเว็บบนเครื่องเพื่อเลือกสกิลจากคลังเดียวกับตัวติดตั้ง มีโหมด Quick และ Advanced, หน้าทดสอบการเชื่อม Gemini, Claude Code และ ChatGPT ผ่าน Codex, คิวงาน และดาวน์โหลด MP4 [ติดตั้ง AIhubWebUI](AIhubWebUI/README.md)

## เลือกสกิลตามงาน

| งาน | สกิล |
| --- | --- |
| อธิบายเทคโนโลยีและวิทยาศาสตร์ | [3D Tech Explainer](.agents/skills/3d-tech-explainer-reel), [Blueprint Story](.agents/skills/blueprint-story-explainer), [Tech Neon Breakdown](.agents/skills/tech-neon-breakdown-reel) |
| อธิบายกลไกของอุปกรณ์ | [Cutaway Lab](.agents/skills/cutaway-lab-reel), [Pixel 3D Mechanical](.agents/skills/pixel-3d-mechanical-reel) |
| เล่าประวัติศาสตร์และภูมิศาสตร์ไทย | [Thai Geo Story](.agents/skills/thai-geo-story-reel) |
| การ์ตูนและลิปซิงก์ | [Chibi Doodle](.agents/skills/chibi-doodle-comedy-reel), [Cultural Cartoon](.agents/skills/cultural-cartoon-reel), [Vocal Lip-Sync](.agents/skills/vocal-lipsync-reel) |
| การ์ตูนสั้นเล่าเรื่อง | [Night Shift Cartoon](.agents/skills/night-shift-cartoon-reel) |
| ธุรกิจ ตัวเลข และการจัดอันดับ | [คำนวณคืนทุน](.agents/skills/business-payback-reel), [จัดอันดับด้วยแท่นสามมิติ](.agents/skills/ranking-podium-reel) |
| เล่าเรื่องด้วยแผนภาพและการแพทย์ | [Diagram Story](.agents/skills/diagram-story-reel), [คลิปพิกเซลการแพทย์](.agents/skills/medical-pixel-explainer-reel) |
| วิเคราะห์คลิปอ้างอิงและตรวจงานภาษาไทย | [Thai Reference Reel](.agents/skills/thai-reference-reel) |
| ภาพเคลื่อนไหวและงานสร้างสรรค์จากโค้ด | [Stardust Particle](.agents/skills/stardust-particle-image), [Ink Neon Cinemagraph](.agents/skills/ink-neon-cinemagraph-reel), [ASCII Code Art](.agents/skills/ascii-code-art-reel), [Live-Code Cozy](.agents/skills/live-code-cozy-reel) |
| เกมสายตาและความจำ | [หาจุดสีต่าง 20 เลเวล](.agents/skills/odd-color-challenge-reel), [นกตัวไหนไม่ขยับ](.agents/skills/still-bird-puzzle-reel), [สลับแก้วตามลูกบอล](.agents/skills/cup-shuffle-challenge-reel), [เกมจำคำภาษาไทย](.agents/skills/thai-word-memory-reel) |
| คลิปอธิบายกลไกพร้อมเสียงพากย์ไทย | [ฮาร์ดดิสก์กับเอสเอสดี](.agents/skills/storage-read-comparison-reel), [หม้อโมก้าภาพพิกเซล](.agents/skills/moka-pixel-cutaway-reel) |
| ทดสอบหูฟัง | [กลองรอบศีรษะ 9 ตำแหน่ง](.agents/skills/spatial-drum-challenge-reel) |
| เปียโนและภาพตามจังหวะโน้ต | [Orbit Melody](.agents/skills/orbit-melody-reel), [Piano Aurora Highway](.agents/skills/piano-aurora-highway-reel), [Piano Neon Pedal](.agents/skills/piano-neon-ped-reel), [Piano Sheet Virtuoso](.agents/skills/piano-sheet-virtuoso-reel) |

สกิลภาษาไทยเพิ่มเติม 14 ตัว

- **เกมและแบบฝึก** [กำมือ–แบมือสองเลน](.agents/skills/hand-coordination-lanes-reel), [หมุนเท้าแล้ววาดเลข 6](.agents/skills/hand-foot-six-challenge-reel), [หาเลขซ่อน 5 รอบ](.agents/skills/five-round-number-hunt-reel), [เกมจำตำแหน่งช่องสี](.agents/skills/spatial-grid-memory-reel), [ภาพติดตา](.agents/skills/thai-afterimage-illusion-reel)
- **กลไกและวิทยาศาสตร์** [เครื่องบดพริกไทย](.agents/skills/pepper-grinder-cutaway-reel), [สว่านไร้สาย](.agents/skills/cordless-drill-cutaway-reel), [หายใจตามปอดการ์ตูน](.agents/skills/breath-along-lungs-reel), [ฟิชชันในโรงไฟฟ้า](.agents/skills/civilian-fission-pixel-reel)
- **เสียงและจังหวะ** [คอเคลียและเสียงสูง](.agents/skills/cochlea-frequency-reel), [แปลงกราฟความร้อนเป็นเสียง](.agents/skills/reactor-decay-heat-sonification-reel), [เปลี่ยนจังหวะ 8 แบบ](.agents/skills/eight-rhythm-switch-reel), [วงโคจรเสียง 7 ชั้น](.agents/skills/layered-orbit-audio-reel), [ฝึกกลองชุดทีละชั้น](.agents/skills/drum-groove-building-reel)

## ลองสั่งงาน

ระบุลายน้ำของคุณในโจทย์ได้ทุกสกิล เช่น `ใส่ลายน้ำ @ชื่อช่องของคุณ` ถ้าไม่ได้กำหนดลายน้ำ คลิปจะไม่มีลายน้ำ [วิธีตั้งลายน้ำตอนเรนเดอร์](docs/install.md#watermark)

> ใช้สกิล stardust-particle-image ทำรูปที่แนบเป็นวิดีโออนุภาคดาวแนวนอน 16:9 โทนสีเดิมของภาพ

> ใช้สกิล thai-geo-story-reel สร้างคลิปภาษาไทยอธิบายที่มาชื่อจังหวัดสุราษฎร์ธานี พร้อมแหล่งอ้างอิง

สกิลที่มีสคริปต์หรือเทมเพลตจะเก็บไว้ในโฟลเดอร์เดียวกับ `SKILL.md` ส่วนสกิลที่เป็นคู่มือจะให้ AI สร้างโปรเจกต์จากโจทย์ของคุณ ดูเครื่องมือที่ต้องใช้ใน [คู่มือติดตั้ง](docs/install.md) และ [สกิลเสริมจากผู้พัฒนาต้นทาง](docs/upstream.md)

สำหรับคลิปเพลง ใช้ไฟล์ที่คุณมีสิทธิ์นำมาทำวิดีโอ ดาวน์โหลด SoundFont จากผู้เผยแพร่โดยตรงตามเงื่อนไขของไฟล์ สกิล Orbit Melody มีเมโลดี้ตัวอย่างสั้น ๆ สำหรับลองเรนเดอร์

## สัญญาอนุญาตและการร่วมพัฒนา

โค้ดและเอกสารของโครงการใช้ [MIT License](LICENSE) ดูสัญญาอนุญาตของสไปรต์และแหล่งที่มาของเสียงประกอบใน [Third-party notices](THIRD_PARTY_NOTICES.md) ไฟล์ ZIP ที่สร้างด้วยตัวติดตั้งมีทั้งสองไฟล์กำกับ

[วิธีร่วมพัฒนา](CONTRIBUTING.md) · [แจ้งประเด็นความปลอดภัย](SECURITY.md)
