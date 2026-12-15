# AIhubSkill

[คลังสกิล AIhubSkill](.agents/skills/) สำหรับให้ AI ช่วยทำวิดีโอจากหัวข้อ รูปภาพ เสียง หรือ MIDI ครบ 66 สกิลแยกตามหมวดหมู่ มีทั้งคลิปสุขภาพและป้องกันโรค อธิบายกลไกและเทคโนโลยี กฎหมายและธุรกิจ การ์ตูน แอนิเมชัน เกมฝึกสมอง และเปียโน รองรับโจทย์ภาษาไทยและอังกฤษ

## เริ่มใช้งาน

**ใช้กับ AI** วางลิงก์ `https://github.com/itchampclub/AIhubSkill` ในแชตได้เลย ผู้ช่วยที่อ่าน repo ได้ให้เปิด [คู่มือสำหรับผู้ช่วย AI](AGENTS.md) แล้วถามก่อนว่า **ต้องการอ่านและลองใช้สกิลในแชต ติดตั้งเฉพาะสกิล หรือติดตั้งพร้อม AIhubWebUI?** ถ้าบอกงานที่อยากทำมาด้วย AI จะช่วยเลือกสกิลให้ได้

> เปิด https://github.com/itchampclub/AIhubSkill แล้วอ่าน AGENTS.md ช่วยเลือกสกิลที่เหมาะกับงานของฉัน แล้วถามว่าฉันต้องการลองใช้ในแชต ติดตั้งเฉพาะสกิล หรือเพิ่ม WebUI ด้วย

**ติดตั้งเอง** [ดาวน์โหลดชุดติดตั้ง ZIP](https://github.com/itchampclub/AIhubSkill/archive/refs/heads/main.zip) แล้วแตกไฟล์ เปิด `Install.command` บน macOS, `Install.cmd` บน Windows หรือรัน `python3 install.py` บน Linux เมนูให้เลือกติดตั้งสกิล เปิด WebUI หรือสร้าง ZIP สำหรับอัปโหลดสกิล [วิธีติดตั้งและสิ่งที่ต้องมี](docs/install.md)

## ใช้ผ่าน AIhubWebUI

ติดตั้งเว็บบนเครื่องเพื่อเลือกสกิลจากคลังเดียวกับตัวติดตั้ง มีโหมด Quick และ Advanced, หน้าทดสอบการเชื่อม Gemini, Claude Code และ ChatGPT ผ่าน Codex, คิวงาน และดาวน์โหลด MP4 [ติดตั้ง AIhubWebUI](AIhubWebUI/README.md)

## เลือกสกิลตามหมวดหมู่ (66 สกิล)

| หมวดหมู่ | สกิล |
| --- | --- |
| สุขภาพ การแพทย์ และร่างกาย | [ดูแลก่อนป่วย](.agents/skills/warm-health-guide-reel), [คลิปพิกเซลการแพทย์](.agents/skills/medical-pixel-explainer-reel), [ร่างกายเล่าได้](.agents/skills/skin-ink-reel), [ฝึกหายใจตามภาพอวัยวะ](.agents/skills/breath-along-lungs-reel) |
| ธุรกิจ กฎหมาย สิทธิคนไทย และตัวเลข | [Clay Cartoon Business](.agents/skills/clay-cartoon-business-reel), [สิทธิคนไทย กฎหมายใกล้ตัว และภาษี](.agents/skills/thai-tax-explainer-reel), [โค้ชสติกเกอร์กระดานน้ำเงิน](.agents/skills/navy-mentor-guide-reel), [ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ](.agents/skills/ink-story-case-reel), [คำนวณคืนทุน](.agents/skills/business-payback-reel), [คณิตคิดเร็วช่องตัวเลข](.agents/skills/mental-math-tiles-reel), [คิดก่อนจ่าย](.agents/skills/price-tag-math-reel), [จัดอันดับด้วยแท่นสามมิติ](.agents/skills/ranking-podium-reel) |
| อธิบายเทคโนโลยี วิทยาศาสตร์ และพลังงาน | [3D Tech Explainer](.agents/skills/3d-tech-explainer-reel), [Cinematic 3D Tech Story](.agents/skills/cinematic-3d-tech-story), [Blueprint Story](.agents/skills/blueprint-story-explainer), [Tech Neon Breakdown](.agents/skills/tech-neon-breakdown-reel), [สารคดีกระบวนการผลิต 3D](.agents/skills/industrial-process-3d-reel), [เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์](.agents/skills/storage-read-comparison-reel), [จำลองฟิสิกส์และพลังงานแบบพิกเซล](.agents/skills/civilian-fission-pixel-reel) |
| อธิบายกลไก อุปกรณ์ และเครื่องมือวัด | [Cutaway Lab](.agents/skills/cutaway-lab-reel), [Pixel 3D Mechanical](.agents/skills/pixel-3d-mechanical-reel), [เครื่องมือวัดผ่านภาพตัด](.agents/skills/measurement-instrument-cutaway-reel), [สอนอ่านสเกลบลูปรินต์](.agents/skills/precision-scale-blueprint-reel), [ภาพตัดข้างเครื่องมือไฟฟ้าและเฟือง](.agents/skills/cordless-drill-cutaway-reel), [ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน](.agents/skills/moka-pixel-cutaway-reel), [ภาพตัดข้างของใช้กลไกมือ](.agents/skills/pepper-grinder-cutaway-reel) |
| เล่าเรื่องใกล้ตัว การทดลอง และความรู้ทั่วไป | [คู่หูทายคำและคลายความเข้าใจผิด](.agents/skills/duo-vocab-myth-reel), [Diagram Story](.agents/skills/diagram-story-reel), [Thai Geo Story](.agents/skills/thai-geo-story-reel), [บ้านนี้ลองดู](.agents/skills/bright-family-story-reel), [แกะรหัสใกล้ตัว](.agents/skills/decode-daily-reel), [สงสัยข้างโต๊ะ](.agents/skills/sunny-sketch-science-reel), [ลองกับตา](.agents/skills/try-it-optics-reel), [แกะรอยอุปกรณ์](.agents/skills/gadget-trace-reel), [ที่บ้านเขาว่า](.agents/skills/home-punchline-reel), [สมุดทดลองความจำ](.agents/skills/memory-paper-lab-reel), [สาระเกือบจริง](.agents/skills/straight-face-reel), [Thai Reference Reel](.agents/skills/thai-reference-reel) |
| การ์ตูน แอนิเมชัน และงานสร้างสรรค์จากโค้ด | [Chibi Doodle](.agents/skills/chibi-doodle-comedy-reel), [Cultural Cartoon](.agents/skills/cultural-cartoon-reel), [Night Shift Cartoon](.agents/skills/night-shift-cartoon-reel), [Vocal Lip-Sync](.agents/skills/vocal-lipsync-reel), [Stardust Particle](.agents/skills/stardust-particle-image), [Ink Neon Cinemagraph](.agents/skills/ink-neon-cinemagraph-reel), [ASCII Code Art](.agents/skills/ascii-code-art-reel), [Live-Code Cozy](.agents/skills/live-code-cozy-reel) |
| เปียโน เสียง อะคูสติก และจังหวะ | [Orbit Melody](.agents/skills/orbit-melody-reel), [Piano Aurora Highway](.agents/skills/piano-aurora-highway-reel), [Piano Neon Pedal](.agents/skills/piano-neon-ped-reel), [Piano Sheet Virtuoso](.agents/skills/piano-sheet-virtuoso-reel), [กลองรอบศีรษะ 9 ตำแหน่ง](.agents/skills/spatial-drum-challenge-reel), [ทดสอบการได้ยินและคลื่นเสียง](.agents/skills/cochlea-frequency-reel), [แปลงกราฟข้อมูลและสมการเป็นเสียง CRT](.agents/skills/reactor-decay-heat-sonification-reel), [เปลี่ยนจังหวะ 8 แบบ](.agents/skills/eight-rhythm-switch-reel), [วงโคจรเสียง 7 ชั้น](.agents/skills/layered-orbit-audio-reel), [ฝึกกลองชุดทีละชั้น](.agents/skills/drum-groove-building-reel) |
| เกมสายตา ความจำ ภาษา และฝึกสมอง | [หาจุดสีต่าง 20 เลเวล](.agents/skills/odd-color-challenge-reel), [หาสิ่งที่ไม่ขยับในภาพสเก็ตช์](.agents/skills/still-bird-puzzle-reel), [สลับแก้วตามลูกบอล](.agents/skills/cup-shuffle-challenge-reel), [เกมจำคำภาษาไทย](.agents/skills/thai-word-memory-reel), [กำมือ–แบมือสองเลน](.agents/skills/hand-coordination-lanes-reel), [เกมฝึกประสานมือ–เท้าและสมอง](.agents/skills/hand-foot-six-challenge-reel), [หาเลขซ่อน 5 รอบ](.agents/skills/five-round-number-hunt-reel), [เกมจำตำแหน่งช่องสี](.agents/skills/spatial-grid-memory-reel), [ภาพลวงตาและการรับรู้ทางสายตา](.agents/skills/thai-afterimage-illusion-reel), [นับเลขไปด้วยกัน](.agents/skills/count-along-reel) |

## ตัวอย่างภาพผลลัพธ์ของแต่ละสกิล (66 สกิล)

คลิกที่ภาพหรือชื่อสกิลเพื่อเปิดคู่มือ `SKILL.md` และไฟล์ตัวอย่างของสกิลนั้น (ภาพตัวอย่างทุกสกิลปรับเป็นขนาด `360×640` เท่ากันทั้งหมดและไม่มีลายน้ำส่วนตัว หากต้องการใส่ลายน้ำสามารถระบุในโจทย์ตอนสั่งงานได้)

### สุขภาพ การแพทย์ และร่างกาย (4 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/warm-health-guide-reel"><img src="docs/previews/warm-health-guide-reel.jpg" width="180" height="320" alt="ดูแลก่อนป่วย" /><br /><b>ดูแลก่อนป่วย</b></a><br /><sub>คลิปสุขภาพโทนอบอุ่นพร้อมโมชันกายวิภาคเฉพาะเรื่องครบ 6 ช่วง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/medical-pixel-explainer-reel"><img src="docs/previews/medical-pixel-explainer-reel.jpg" width="180" height="320" alt="คลิปพิกเซลการแพทย์" /><br /><b>คลิปพิกเซลการแพทย์</b></a><br /><sub>ภาพตัดพิกเซลอธิบายกลไกร่างกายและการแพทย์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/skin-ink-reel"><img src="docs/previews/skin-ink-reel.jpg" width="180" height="320" alt="ร่างกายเล่าได้" /><br /><b>ร่างกายเล่าได้</b></a><br /><sub>เล่าอาการใกล้ตัวด้วยลายเส้นและภาพขยายกายวิภาคเฉพาะเรื่อง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/breath-along-lungs-reel"><img src="docs/previews/breath-along-lungs-reel.jpg" width="180" height="320" alt="ฝึกหายใจตามภาพอวัยวะ" /><br /><b>ฝึกหายใจตามภาพอวัยวะ</b></a><br /><sub>ฝึกหายใจผ่อนคลายทุกรูปแบบ (3-3-3-3, Box, 4-7-8, 4-6)</sub></td>
  </tr>
</table>

### ธุรกิจ กฎหมาย สิทธิคนไทย และตัวเลข (8 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/clay-cartoon-business-reel"><img src="docs/previews/clay-cartoon-business-reel.jpg" width="180" height="320" alt="Clay Cartoon Business" /><br /><b>Clay Cartoon Business</b></a><br /><sub>การ์ตูนธุรกิจ 2D/2.5D + ป้าย Claymorphism</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-tax-explainer-reel"><img src="docs/previews/thai-tax-explainer-reel.jpg" width="180" height="320" alt="สิทธิคนไทย กฎหมายใกล้ตัว และภาษี" /><br /><b>สิทธิคนไทย กฎหมาย และภาษี</b></a><br /><sub>ภาษี ประกันสังคม แรงงาน บัตรทอง หนี้ บ้าน รถ และภัยออนไลน์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/navy-mentor-guide-reel"><img src="docs/previews/navy-mentor-guide-reel.jpg" width="180" height="320" alt="โค้ชสติกเกอร์กระดานน้ำเงิน" /><br /><b>โค้ชสติกเกอร์กระดานน้ำเงิน</b></a><br /><sub>คู่มืออาชีพเสริม ฟรีแลนซ์ การเงิน และกฎหมายสไตล์สติกเกอร์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ink-story-case-reel"><img src="docs/previews/ink-story-case-reel.jpg" width="180" height="320" alt="ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ" /><br /><b>ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ</b></a><br /><sub>การ์ตูนหมึกกระดาษครีมเจาะโมเดลแบรนด์และการตลาด</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/business-payback-reel"><img src="docs/previews/business-payback-reel.jpg" width="180" height="320" alt="คำนวณคืนทุน" /><br /><b>คำนวณคืนทุน</b></a><br /><sub>วิเคราะห์กระแสเงินสดและจุดคุ้มทุนธุรกิจ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/mental-math-tiles-reel"><img src="docs/previews/mental-math-tiles-reel.jpg" width="180" height="320" alt="คณิตคิดเร็วช่องตัวเลข" /><br /><b>คณิตคิดเร็วช่องตัวเลข</b></a><br /><sub>แตกโจทย์เปอร์เซ็นต์เป็นช่องภาพเข้าใจง่าย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/price-tag-math-reel"><img src="docs/previews/price-tag-math-reel.jpg" width="180" height="320" alt="คิดก่อนจ่าย" /><br /><b>คิดก่อนจ่าย</b></a><br /><sub>พลิกป้ายราคาและแถบสัดส่วนให้เห็นฐานคำนวณแต่ละรอบ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ranking-podium-reel"><img src="docs/previews/ranking-podium-reel.jpg" width="180" height="320" alt="จัดอันดับแท่นสามมิติ" /><br /><b>จัดอันดับแท่นสามมิติ</b></a><br /><sub>กล้องไล่แท่น 3D จัดอันดับข้อมูลและสถิติ</sub></td>
  </tr>
</table>

### อธิบายเทคโนโลยี วิทยาศาสตร์ และกลไก (14 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/3d-tech-explainer-reel"><img src="docs/previews/3d-tech-explainer-reel.jpg" width="180" height="320" alt="3D Tech Explainer" /><br /><b>3D Tech Explainer</b></a><br /><sub>ภาพตัด 3D เว็บแกล + อนุภาคและกราฟคลื่น</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cinematic-3d-tech-story"><img src="docs/previews/cinematic-3d-tech-story.jpg" width="180" height="320" alt="Cinematic 3D Tech Story" /><br /><b>Cinematic 3D Tech Story</b></a><br /><sub>เล่ากลไกเทคโนโลยีแนวตั้งด้วยโมเดล 3D</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/blueprint-story-explainer"><img src="docs/previews/blueprint-story-explainer.jpg" width="180" height="320" alt="Blueprint Story (16:9)" /><br /><b>Blueprint Story (16:9)</b></a><br /><sub>สารคดีเส้นพิมพ์เขียวยาว 3–5 นาที</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/tech-neon-breakdown-reel"><img src="docs/previews/tech-neon-breakdown-reel.jpg" width="180" height="320" alt="Tech Neon Breakdown" /><br /><b>Tech Neon Breakdown</b></a><br /><sub>เปรียบเทียบสถาปัตยกรรมและชิปสไตล์นีออน</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/industrial-process-3d-reel"><img src="docs/previews/industrial-process-3d-reel.jpg" width="180" height="320" alt="สารคดีกระบวนการผลิต 3D" /><br /><b>สารคดีกระบวนการผลิต 3D</b></a><br /><sub>เล่าสายการผลิตโรงงานทีละขั้นตอน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cutaway-lab-reel"><img src="docs/previews/cutaway-lab-reel.jpg" width="180" height="320" alt="Cutaway Lab" /><br /><b>Cutaway Lab</b></a><br /><sub>กระดานเขียนแบบสีเขียวมรกต + กราฟฟิสิกส์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/pixel-3d-mechanical-reel"><img src="docs/previews/pixel-3d-mechanical-reel.jpg" width="180" height="320" alt="Pixel 3D Mechanical" /><br /><b>Pixel 3D Mechanical</b></a><br /><sub>ภาพตัดเครื่องมือกลไกสไตล์เรโทรพิกเซล 3D</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/measurement-instrument-cutaway-reel"><img src="docs/previews/measurement-instrument-cutaway-reel.jpg" width="180" height="320" alt="เครื่องมือวัดผ่านภาพตัด" /><br /><b>เครื่องมือวัดผ่านภาพตัด</b></a><br /><sub>ผ่ากลไกเกจและเครื่องมือวัดความละเอียด</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/precision-scale-blueprint-reel"><img src="docs/previews/precision-scale-blueprint-reel.jpg" width="180" height="320" alt="สอนอ่านสเกลบลูปรินต์" /><br /><b>สอนอ่านสเกลบลูปรินต์</b></a><br /><sub>ฝึกอ่านขีดสเกลไมโครมิเตอร์และเวอร์เนียร์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/storage-read-comparison-reel"><img src="docs/previews/storage-read-comparison-reel.jpg" width="180" height="320" alt="เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์" /><br /><b>เปรียบเทียบฮาร์ดแวร์และระบบ</b></a><br /><sub>เทียบกลไกภายในสองเทคโนโลยี (HDD/SSD, RAM, Wi-Fi ฯลฯ)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/moka-pixel-cutaway-reel"><img src="docs/previews/moka-pixel-cutaway-reel.jpg" width="180" height="320" alt="ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน" /><br /><b>ภาพพิกเซลเครื่องครัวและแรงดัน</b></a><br /><sub>ผ่าแรงดันไอน้ำและของไหล (หม้อโมก้า หม้อหุงข้าว กาต้มน้ำ ฯลฯ)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/pepper-grinder-cutaway-reel"><img src="docs/previews/pepper-grinder-cutaway-reel.jpg" width="180" height="320" alt="ภาพตัดข้างของใช้กลไกมือ" /><br /><b>ภาพตัดข้างของใช้กลไกมือ</b></a><br /><sub>ผ่ากลไกมือหมุนและอุปกรณ์ใกล้ตัว (เครื่องบด กุญแจ ปากกา ซิป)</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cordless-drill-cutaway-reel"><img src="docs/previews/cordless-drill-cutaway-reel.jpg" width="180" height="320" alt="ภาพตัดข้างเครื่องมือไฟฟ้าและเฟือง" /><br /><b>ภาพตัดข้างเครื่องมือไฟฟ้า</b></a><br /><sub>ผ่ามอเตอร์ ชุดเฟือง และกลไกหมุนของเครื่องมือช่างทุกชนิด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/civilian-fission-pixel-reel"><img src="docs/previews/civilian-fission-pixel-reel.jpg" width="180" height="320" alt="จำลองฟิสิกส์และพลังงานแบบพิกเซล" /><br /><b>จำลองฟิสิกส์และพลังงานพิกเซล</b></a><br /><sub>จำลองระดับอนุภาค (ฟิชชัน โซลาร์เซลล์ แบตเตอรี่ พลังงานลม)</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

### เล่าเรื่องใกล้ตัว การทดลอง แผนภาพ และภูมิศาสตร์ (12 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/diagram-story-reel"><img src="docs/previews/diagram-story-reel.jpg" width="180" height="320" alt="Diagram Story" /><br /><b>Diagram Story</b></a><br /><sub>อธิบายเรื่องใกล้ตัวด้วยแผนภาพกระดาษจุด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-geo-story-reel"><img src="docs/previews/thai-geo-story-reel.jpg" width="180" height="320" alt="Thai Geo Story" /><br /><b>Thai Geo Story</b></a><br /><sub>แผนที่ประวัติศาสตร์และภูมิศาสตร์จังหวัดไทย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/bright-family-story-reel"><img src="docs/previews/bright-family-story-reel.jpg" width="180" height="320" alt="บ้านนี้ลองดู" /><br /><b>บ้านนี้ลองดู</b></a><br /><sub>เปรียบเทียบสองวิธีชวนลูกเรียนรู้ผ่านภาพครอบครัว</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/decode-daily-reel"><img src="docs/previews/decode-daily-reel.jpg" width="180" height="320" alt="แกะรหัสใกล้ตัว" /><br /><b>แกะรหัสใกล้ตัว</b></a><br /><sub>ซูมบาร์โค้ดและตัวเลขบนของใช้ ให้ลองทายก่อนเฉลย</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/sunny-sketch-science-reel"><img src="docs/previews/sunny-sketch-science-reel.jpg" width="180" height="320" alt="สงสัยข้างโต๊ะ" /><br /><b>สงสัยข้างโต๊ะ</b></a><br /><sub>อธิบายวิทยาศาสตร์ใกล้ตัวด้วยภาพวาดเคลื่อนไหว</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/try-it-optics-reel"><img src="docs/previews/try-it-optics-reel.jpg" width="180" height="320" alt="ลองกับตา" /><br /><b>ลองกับตา</b></a><br /><sub>ให้ลองมองภาพนิ่ง แล้วเผยกลไกด้วยภาพตัดดวงตา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/gadget-trace-reel"><img src="docs/previews/gadget-trace-reel.jpg" width="180" height="320" alt="แกะรอยอุปกรณ์" /><br /><b>แกะรอยอุปกรณ์</b></a><br /><sub>ไล่อาการของอุปกรณ์จากภายนอกไปถึงเซ็นเซอร์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/home-punchline-reel"><img src="docs/previews/home-punchline-reel.jpg" width="180" height="320" alt="ที่บ้านเขาว่า" /><br /><b>ที่บ้านเขาว่า</b></a><br /><sub>เล่าเรื่องขำในบ้านผ่านของสามชิ้นและประโยคหักมุม</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/memory-paper-lab-reel"><img src="docs/previews/memory-paper-lab-reel.jpg" width="180" height="320" alt="สมุดทดลองความจำ" /><br /><b>สมุดทดลองความจำ</b></a><br /><sub>สาธิตความจำด้วยบัตรคำและกราฟบนกระดาษ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/straight-face-reel"><img src="docs/previews/straight-face-reel.jpg" width="180" height="320" alt="สาระเกือบจริง" /><br /><b>สาระเกือบจริง</b></a><br /><sub>บรรยายจริงจังกับวัตถุชิ้นเดียวแล้วหักมุมสองครั้ง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-reference-reel"><img src="docs/previews/thai-reference-reel.jpg" width="180" height="320" alt="Thai Reference Reel" /><br /><b>Thai Reference Reel</b></a><br /><sub>ถอดโครงสร้างและตรวจมาตรฐานคลิปอ้างอิงไทย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/duo-vocab-myth-reel"><img src="docs/previews/duo-vocab-myth-reel.jpg" width="180" height="320" alt="คู่หูทายคำและคลายความเข้าใจผิด" /><br /><b>คู่หูทายคำและคลายความเข้าใจผิด</b></a><br /><sub>คู่หูจิบิ 2 ตัวบนพื้นพาสเทล เฉลยภาษาถิ่น คำศัพท์ และความเข้าใจผิด</sub></td>
  </tr>
</table>

### การ์ตูน แอนิเมชัน และงานสร้างสรรค์จากโค้ด (8 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/chibi-doodle-comedy-reel"><img src="docs/previews/chibi-doodle-comedy-reel.jpg" width="180" height="320" alt="Chibi Doodle" /><br /><b>Chibi Doodle</b></a><br /><sub>การ์ตูนลายเส้นมุกตลก 2 ตัวละคร</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cultural-cartoon-reel"><img src="docs/previews/cultural-cartoon-reel.jpg" width="180" height="320" alt="Cultural Cartoon" /><br /><b>Cultural Cartoon</b></a><br /><sub>แอนิเมชันสไปรต์ 2D ซิงก์จังหวะเพลง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/night-shift-cartoon-reel"><img src="docs/previews/night-shift-cartoon-reel.jpg" width="180" height="320" alt="Night Shift Cartoon" /><br /><b>Night Shift Cartoon</b></a><br /><sub>การ์ตูนสั้นเล่าเรื่องโทนแสงเงาและซับสองภาษา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/vocal-lipsync-reel"><img src="docs/previews/vocal-lipsync-reel.jpg" width="180" height="320" alt="Vocal Lip-Sync" /><br /><b>Vocal Lip-Sync</b></a><br /><sub>อนาโตมีเส้นเสียงและขยับปากตามโน้ตเพลง</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/stardust-particle-image"><img src="docs/previews/stardust-particle-image.jpg" width="180" height="320" alt="Stardust Particle" /><br /><b>Stardust Particle</b></a><br /><sub>เปลี่ยนภาพนิ่งเป็นอนุภาคดาว 18,000 จุด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ink-neon-cinemagraph-reel"><img src="docs/previews/ink-neon-cinemagraph-reel.jpg" width="180" height="320" alt="Ink Neon Cinemagraph" /><br /><b>Ink Neon Cinemagraph</b></a><br /><sub>ภาพวาดหมึกซีนีมากราฟลูปแสงนีออน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ascii-code-art-reel"><img src="docs/previews/ascii-code-art-reel.jpg" width="180" height="320" alt="ASCII Code Art" /><br /><b>ASCII Code Art</b></a><br /><sub>ฟิสิกส์อักขระ ASCII คู่หน้าต่างโค้ดเลื่อน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/live-code-cozy-reel"><img src="docs/previews/live-code-cozy-reel.jpg" width="180" height="320" alt="Live-Code Cozy" /><br /><b>Live-Code Cozy</b></a><br /><sub>ฉากพิกเซลอบอุ่นคู่โค้ดสดและเสียงโลไฟ</sub></td>
  </tr>
</table>

### เปียโน เสียง อะคูสติก และจังหวะ (10 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/orbit-melody-reel"><img src="docs/previews/orbit-melody-reel.jpg" width="180" height="320" alt="Orbit Melody" /><br /><b>Orbit Melody</b></a><br /><sub>ทายชื่อเพลงจากโน้ตวงโคจร 60fps</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-aurora-highway-reel"><img src="docs/previews/piano-aurora-highway-reel.jpg" width="180" height="320" alt="Piano Aurora Highway" /><br /><b>Piano Aurora Highway</b></a><br /><sub>ไฮเวย์โน้ตเปียโน 3D แสงเหนือ + ป้ายคอร์ด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-neon-ped-reel"><img src="docs/previews/piano-neon-ped-reel.jpg" width="180" height="320" alt="Piano Neon Pedal" /><br /><b>Piano Neon Pedal</b></a><br /><sub>เปียโนนีออนพร้อมมือเล่นและสัญญาณเหยียบ Ped.</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-sheet-virtuoso-reel"><img src="docs/previews/piano-sheet-virtuoso-reel.jpg" width="180" height="320" alt="Piano Sheet Virtuoso" /><br /><b>Piano Sheet Virtuoso</b></a><br /><sub>เปียโน 10 นิ้วพร้อมโน้ตสากลเลื่อนตามจริง</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/spatial-drum-challenge-reel"><img src="docs/previews/spatial-drum-challenge-reel.jpg" width="180" height="320" alt="กลองรอบศีรษะ 9 ตำแหน่ง" /><br /><b>กลองรอบศีรษะ 9 ตำแหน่ง</b></a><br /><sub>ทดสอบหูฟังสเตอริโอ 9 ทิศทาง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cochlea-frequency-reel"><img src="docs/previews/cochlea-frequency-reel.jpg" width="180" height="320" alt="ทดสอบการได้ยินและคลื่นเสียง" /><br /><b>ทดสอบการได้ยินและคลื่นเสียง</b></a><br /><sub>แผนภาพหู-คอเคลียและคลื่นความถี่เสียงจริงทุกย่าน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/reactor-decay-heat-sonification-reel"><img src="docs/previews/reactor-decay-heat-sonification-reel.jpg" width="180" height="320" alt="แปลงกราฟข้อมูลและสมการเป็นเสียง CRT" /><br /><b>แปลงกราฟและสมการเป็นเสียง</b></a><br /><sub>จำลองจอ CRT และดนตรีจากกราฟข้อมูลหรือสมการ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/eight-rhythm-switch-reel"><img src="docs/previews/eight-rhythm-switch-reel.jpg" width="180" height="320" alt="เปลี่ยนจังหวะ 8 แบบ" /><br /><b>เปลี่ยนจังหวะ 8 แบบ</b></a><br /><sub>ฝึกตบมือตามวงกลม 8 รูปแบบบนจังหวะคงที่</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/layered-orbit-audio-reel"><img src="docs/previews/layered-orbit-audio-reel.jpg" width="180" height="320" alt="วงโคจรเสียง 7 ชั้น" /><br /><b>วงโคจรเสียง 7 ชั้น</b></a><br /><sub>ซ้อนเครื่องดนตรีสเตอริโอทีละวงโคจร</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/drum-groove-building-reel"><img src="docs/previews/drum-groove-building-reel.jpg" width="180" height="320" alt="ฝึกกลองชุดทีละชั้น" /><br /><b>ฝึกกลองชุดทีละชั้น</b></a><br /><sub>เพิ่มไฮแฮต สแนร์ กระเดื่องทีละจังหวะ</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

### เกมสายตา ความจำ ภาษา และฝึกสมอง (10 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/odd-color-challenge-reel"><img src="docs/previews/odd-color-challenge-reel.jpg" width="180" height="320" alt="หาจุดสีต่าง 20 เลเวล" /><br /><b>หาจุดสีต่าง 20 เลเวล</b></a><br /><sub>ไล่ระดับ 4×4 ถึง 9×9 ตามค่าสี CIEDE2000</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/still-bird-puzzle-reel"><img src="docs/previews/still-bird-puzzle-reel.jpg" width="180" height="320" alt="หาสิ่งที่ไม่ขยับในภาพสเก็ตช์" /><br /><b>หาสิ่งนิ่งในภาพสเก็ตช์</b></a><br /><sub>เกมสังเกตสิ่งไม่ขยับพร้อมพิกัดแถว-คอลัมน์ (ปรับธีมได้)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cup-shuffle-challenge-reel"><img src="docs/previews/cup-shuffle-challenge-reel.jpg" width="180" height="320" alt="สลับแก้วตามลูกบอล" /><br /><b>สลับแก้วตามลูกบอล</b></a><br /><sub>สุ่มสลับแก้ว 6 ใบแล้วเปิดเฉลย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-word-memory-reel"><img src="docs/previews/thai-word-memory-reel.jpg" width="180" height="320" alt="เกมจำคำภาษาไทย" /><br /><b>เกมจำคำภาษาไทย</b></a><br /><sub>แสดงชุดคำแล้วซ่อนให้เลือกคำที่เคยเห็น</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/hand-coordination-lanes-reel"><img src="docs/previews/hand-coordination-lanes-reel.jpg" width="180" height="320" alt="กำมือ–แบมือสองเลน" /><br /><b>กำมือ–แบมือสองเลน</b></a><br /><sub>ฝึกประสานมือซ้าย-ขวาตามแถบสี 3 ด่าน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/hand-foot-six-challenge-reel"><img src="docs/previews/hand-foot-six-challenge-reel.jpg" width="180" height="320" alt="เกมฝึกประสานมือ–เท้าและสมอง" /><br /><b>ฝึกประสานมือ–เท้าและสมอง</b></a><br /><sub>เกมประสานร่างกายสองฝั่งมุมมองผู้เล่นหลายรูปแบบ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/five-round-number-hunt-reel"><img src="docs/previews/five-round-number-hunt-reel.jpg" width="180" height="320" alt="หาเลขซ่อน 5 รอบ" /><br /><b>หาเลขซ่อน 5 รอบ</b></a><br /><sub>สุ่มเลขซ่อนในตาราง รอบละ 10 วินาที</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/spatial-grid-memory-reel"><img src="docs/previews/spatial-grid-memory-reel.jpg" width="180" height="320" alt="เกมจำตำแหน่งช่องสี" /><br /><b>เกมจำตำแหน่งช่องสี</b></a><br /><sub>ฝึกความจำเชิงพื้นที่จากตารางสี</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-afterimage-illusion-reel"><img src="docs/previews/thai-afterimage-illusion-reel.jpg" width="180" height="320" alt="ภาพลวงตาและการรับรู้ทางสายตา" /><br /><b>ภาพลวงตาและการมองเห็น</b></a><br /><sub>ทดลองภาพติดตา สีตัดกัน จุดบอด พร้อมเฉลยกลไกตา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/count-along-reel"><img src="docs/previews/count-along-reel.jpg" width="180" height="320" alt="นับเลขไปด้วยกัน" /><br /><b>นับเลขไปด้วยกัน</b></a><br /><sub>ฟังเสียงไทยสลับภาษาที่เรียน แล้วลองอ่านเลขสี่หลัก</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

## ลองสั่งงาน

ระบุลายน้ำของคุณในโจทย์ได้ทุกสกิล เช่น `ใส่ลายน้ำ @ชื่อช่องของคุณ` ถ้าไม่ได้กำหนดลายน้ำ คลิปจะไม่มีลายน้ำ [วิธีตั้งลายน้ำตอนเรนเดอร์](docs/install.md#watermark)

> ใช้สกิล warm-health-guide-reel ทำคลิปสุขภาพโทนอบอุ่นเรื่อง การดูแลจุดซ่อนเร้นและสมดุลค่า pH พร้อมแผนภาพกายวิภาคเฉพาะเรื่องครบ 6 ช่วง

> ใช้สกิล stardust-particle-image ทำรูปที่แนบเป็นวิดีโออนุภาคดาวแนวนอน 16:9 โทนสีเดิมของภาพ

> ใช้สกิล thai-geo-story-reel สร้างคลิปภาษาไทยอธิบายที่มาชื่อจังหวัดสุราษฎร์ธานี พร้อมแหล่งอ้างอิง

สกิลที่มีสคริปต์หรือเทมเพลตจะเก็บไว้ในโฟลเดอร์เดียวกับ `SKILL.md` ส่วนสกิลที่เป็นคู่มือจะให้ AI สร้างโปรเจกต์จากโจทย์ของคุณ ดูเครื่องมือที่ต้องใช้ใน [คู่มือติดตั้ง](docs/install.md) และ [สกิลเสริมจากผู้พัฒนาต้นทาง](docs/upstream.md)

สำหรับคลิปเพลง ใช้ไฟล์ที่คุณมีสิทธิ์นำมาทำวิดีโอ ดาวน์โหลด SoundFont จากผู้เผยแพร่โดยตรงตามเงื่อนไขของไฟล์ สกิล Orbit Melody มีเมโลดี้ตัวอย่างสั้น ๆ สำหรับลองเรนเดอร์

## สัญญาอนุญาตและการร่วมพัฒนา

โค้ดและเอกสารของโครงการใช้ [MIT License](LICENSE) ดูสัญญาอนุญาตของสไปรต์และแหล่งที่มาของเสียงประกอบใน [Third-party notices](THIRD_PARTY_NOTICES.md) ไฟล์ ZIP ที่สร้างด้วยตัวติดตั้งมีทั้งสองไฟล์กำกับ

[วิธีร่วมพัฒนา](CONTRIBUTING.md) · [แจ้งประเด็นความปลอดภัย](SECURITY.md)
