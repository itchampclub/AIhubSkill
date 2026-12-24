# AIhubSkill

> 🌐 **ภาษาไทย (Thai)** | [English](README.en.md)

[คลังสกิล AIhubSkill](.agents/skills/) สำหรับให้ AI ช่วยสร้างวิดีโอจากหัวข้อ ภาพถ่ายจริง รูปภาพ เสียง หรือ MIDI ครบ **89 สกิล** แยกตามหมวดหมู่ **รองรับการสร้างคลิปได้ทั้งภาษาไทย (TH) และภาษาอังกฤษ (EN)** ทุกสกิล พร้อมฟอนต์ไทย SIL OFL เฉพาะแนวและระบบเสียง CC0/CC-BY ธรรมชาติ มาพร้อมหน้าเว็บสตูดิโอ 2 ภาษา ([AIhubWebUI](AIhubWebUI/README.md))

## เริ่มใช้งาน (รองรับ TH / EN)

**1. ใช้ผ่านแชตกับ AI** วางลิงก์ `https://github.com/itchampclub/AIhubSkill` ลงแชตได้เลย ผู้ช่วยที่อ่าน repo ได้จะเปิด [คู่มือผู้ช่วย AI](AGENTS.md) แล้วช่วยเลือกสกิลและภาษาคลิป (**ไทย TH** หรือ **อังกฤษ EN**) ให้ทันที

> เปิด https://github.com/itchampclub/AIhubSkill แล้วอ่าน AGENTS.md ช่วยเลือกสกิลที่เหมาะกับงานของฉัน และเลือกว่าจะสร้างคลิปเป็นภาษาไทย (TH) หรือภาษาอังกฤษ (EN)

**2. ติดตั้งเองในเครื่อง** [ดาวน์โหลดชุดติดตั้ง ZIP](https://github.com/itchampclub/AIhubSkill/archive/refs/heads/main.zip) แล้วแตกไฟล์ เปิด `Install.command` บน macOS, `Install.cmd` บน Windows หรือรัน `python3 install.py` บน Linux [คู่มือการติดตั้ง](docs/install.md)

## ใช้ผ่าน AIhubWebUI (โมเดิร์น • รองรับ 2 ภาษา TH / EN)

สตูดิโอบนเครื่องที่ใช้งานง่ายและทันสมัย มีปุ่มสลับภาษา UI (**ไทย | EN**), ตัวเลือกภาษาคลิป (**TH / EN**), แกลเลอรีภาพตัวอย่างทุกสกิล, โหมด **Quick** และ **Advanced**, เชื่อมต่อ Gemini / Claude Code / ChatGPT (Codex), คิวงาน และดาวน์โหลด MP4 [ดูคู่มือ AIhubWebUI](AIhubWebUI/README.md)

<table>
  <tr>
    <td align="center" width="50%">
      <a href="docs/webui/webui-th.png"><img src="docs/webui/webui-th.png" alt="ตัวอย่างหน้าจอ AIhubWebUI ภาษาไทย (TH)" width="100%" /></a><br />
      <b>หน้าจอภาษาไทย (TH)</b><br />
      <sub>เลือกสกิลจากภาพตัวอย่าง พร้อมสลับภาษาคลิป ไทย / อังกฤษ</sub>
    </td>
    <td align="center" width="50%">
      <a href="docs/webui/webui-en.png"><img src="docs/webui/webui-en.png" alt="AIhubWebUI English Interface (EN)" width="100%" /></a><br />
      <b>หน้าจอภาษาอังกฤษ (EN)</b><br />
      <sub>สลับภาษา UI ได้ทันทีที่ปุ่ม <code>ไทย | EN</code> มุมขวาบน</sub>
    </td>
  </tr>
</table>

## เลือกสกิลตามหมวดหมู่ (89 สกิล)

| หมวดหมู่ | สกิล |
| --- | --- |
| สุขภาพ การแพทย์ และร่างกาย | [ดูแลก่อนป่วย — สุขภาพและป้องกันโรค](.agents/skills/warm-health-guide-reel), [สารคดีกลไกสมองและร่างกายโทนดาร์ก](.agents/skills/dark-neuro-explainer-reel), [อธิบายการแพทย์แบบพิกเซล](.agents/skills/medical-pixel-explainer-reel), [ร่างกายเล่าได้](.agents/skills/skin-ink-reel), [ฝึกหายใจและผ่อนคลายตามภาพอวัยวะ](.agents/skills/breath-along-lungs-reel) |
| ธุรกิจ กฎหมาย สิทธิใกล้ตัว และตัวเลข | [สารคดีกระดาษฉีกเล่าเรื่องลึก](.agents/skills/torn-paper-doc-reel), [คู่หูถาม-ตอบการ์ดสรุปความรู้ (2 เสียง)](.agents/skills/duo-card-qa-reel), [พิสูจน์คณิตศาสตร์และอัลกอริทึมด้วยภาพจำลอง](.agents/skills/math-visual-proof-reel), [การ์ตูนธุรกิจ 3D Claymorphism](.agents/skills/clay-cartoon-business-reel), [สิทธิคนไทย กฎหมายใกล้ตัว และภาษี](.agents/skills/thai-tax-explainer-reel), [โค้ชสติกเกอร์กระดานน้ำเงิน](.agents/skills/navy-mentor-guide-reel), [ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ](.agents/skills/ink-story-case-reel), [ธุรกิจนี้คืนทุนเมื่อไหร่](.agents/skills/business-payback-reel), [คณิตคิดเร็วช่องตัวเลข](.agents/skills/mental-math-tiles-reel), [คิดก่อนจ่าย](.agents/skills/price-tag-math-reel), [จัดอันดับด้วยแท่นสามมิติ](.agents/skills/ranking-podium-reel) |
| เปรียบเทียบภาพจริง เล่าเรื่องใกล้ตัว และความรู้ทั่วไป | [หมู่บ้านที่เปลี่ยนไปบนแผนที่](.agents/skills/changing-village-map-reel), [กล่องทดลองพฤติกรรม](.agents/skills/behavior-box-story-reel), [สารคดีท้องถิ่นบนแผนที่ 3 มิติ](.agents/skills/terrain-folk-story-reel), [สรุปงบเที่ยวบนแผนที่ 3 มิติ](.agents/skills/travel-wallet-map-reel), [เทียบภาพจริง แยกของคล้าย](.agents/skills/photo-compare-guide-reel), [แผนที่ดาวเทียมเล่าสถิติและภูมิศาสตร์](.agents/skills/satellite-map-data-reel), [ชาเลนจ์วิทยาศาสตร์ชวนลองพร้อมกราฟวิจัย](.agents/skills/interactive-science-challenge-reel), [คู่มือจัดผังพื้นที่มุมสูง (แอนิเมชันย้ายผัง)](.agents/skills/topdown-layout-guide-reel), [ท่องเที่ยวโลก 3D โลว์โพลีอธิบายเรื่องรอบตัว](.agents/skills/lowpoly-3d-journey-reel), [เกร็ดหน้าตายเวกเตอร์มินิมอล](.agents/skills/deadpan-vector-twist-reel), [คู่หูทายคำและคลายความเข้าใจผิด](.agents/skills/duo-vocab-myth-reel), [เล่าเรื่องด้วยแผนภาพ](.agents/skills/diagram-story-reel), [เรื่องเล่าจังหวัดและท้องถิ่นไทย](.agents/skills/thai-geo-story-reel), [บ้านนี้ลองดู](.agents/skills/bright-family-story-reel), [แกะรหัสใกล้ตัว](.agents/skills/decode-daily-reel), [สงสัยข้างโต๊ะ](.agents/skills/sunny-sketch-science-reel), [ลองกับตา](.agents/skills/try-it-optics-reel), [แกะรอยอุปกรณ์](.agents/skills/gadget-trace-reel), [ที่บ้านเขาว่า](.agents/skills/home-punchline-reel), [สมุดทดลองความจำ](.agents/skills/memory-paper-lab-reel), [สาระเกือบจริง](.agents/skills/straight-face-reel), [วิเคราะห์ Reel อ้างอิง](.agents/skills/thai-reference-reel) |
| อธิบายเทคโนโลยี วิทยาศาสตร์ และกลไก | [ห้องทดลองช่วงล่างรถ](.agents/skills/chassis-road-lab-reel), [แกะชิ้นส่วนในโรงรถ](.agents/skills/workshop-assembly-reel), [ผ่ากลไกสัตว์ป่า](.agents/skills/wildlife-motion-cutaway-reel), [คู่มือเปรียบเทียบของใช้ด้วยภาพอุปมาโทนอุ่น](.agents/skills/warm-analogy-guide-reel), [ไทม์แลปส์วิทยาศาสตร์พิกเซล 16-bit](.agents/skills/pixel-timelapse-science-reel), [อธิบายเทคโนโลยี 3D](.agents/skills/3d-tech-explainer-reel), [เล่าเทคโนโลยี 3D และภาพถ่ายจริง](.agents/skills/cinematic-3d-tech-story), [เล่าเรื่องแบบพิมพ์เขียว (16:9)](.agents/skills/blueprint-story-explainer), [แกะเทคโนโลยีแสงนีออน](.agents/skills/tech-neon-breakdown-reel), [สารคดีกระบวนการผลิต 3D](.agents/skills/industrial-process-3d-reel), [เปิดกลไกใกล้ตัว](.agents/skills/cutaway-lab-reel), [กลไกสามมิติแบบพิกเซล](.agents/skills/pixel-3d-mechanical-reel), [เครื่องมือวัดผ่านภาพตัด](.agents/skills/measurement-instrument-cutaway-reel), [สอนอ่านขีดสเกลบลูปรินต์](.agents/skills/precision-scale-blueprint-reel), [เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์](.agents/skills/storage-read-comparison-reel), [ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน](.agents/skills/moka-pixel-cutaway-reel), [ภาพตัดข้างเครื่องมือไฟฟ้าและเฟือง](.agents/skills/cordless-drill-cutaway-reel), [ภาพตัดข้างของใช้กลไกมือ](.agents/skills/pepper-grinder-cutaway-reel), [จำลองฟิสิกส์และพลังงานแบบพิกเซล](.agents/skills/civilian-fission-pixel-reel) |
| การ์ตูน แอนิเมชัน และงานสร้างสรรค์จากโค้ด | [ละครสั้นแอนิเมชัน 2.5D เล่าเรื่องเป็นตอน](.agents/skills/flat25d-drama-series-reel), [การ์ตูนจิบิตลก](.agents/skills/chibi-doodle-comedy-reel), [การ์ตูนวัฒนธรรม](.agents/skills/cultural-cartoon-reel), [การ์ตูนสั้นเล่าเรื่อง](.agents/skills/night-shift-cartoon-reel), [การ์ตูนลิปซิงก์](.agents/skills/vocal-lipsync-reel), [แปลงภาพเป็นละอองดาว](.agents/skills/stardust-particle-image), [ภาพหมึกนีออนขยับได้](.agents/skills/ink-neon-cinemagraph-reel), [แอนิเมชันตัวอักษร ASCII](.agents/skills/ascii-code-art-reel), [เขียนโค้ดสร้างฉาก](.agents/skills/live-code-cozy-reel) |
| เปียโน เสียง อะคูสติก และจังหวะ | [วงเต้นโครงลวด 3D และกราฟประสานเสียง](.agents/skills/wireframe-chorus-reel), [ห้องทดลองลวงหูและจิตวิทยาการรับรู้](.agents/skills/audio-illusion-lab-reel), [วงโคจรทำนองเปียโน](.agents/skills/orbit-melody-reel), [เปียโนทางช้างเผือก](.agents/skills/piano-aurora-highway-reel), [เปียโนนีออน](.agents/skills/piano-neon-ped-reel), [เปียโนพร้อมโน้ตเพลง](.agents/skills/piano-sheet-virtuoso-reel), [กลองรอบศีรษะ 9 ตำแหน่ง](.agents/skills/spatial-drum-challenge-reel), [ทดสอบการได้ยินและคลื่นเสียง](.agents/skills/cochlea-frequency-reel), [แปลงกราฟข้อมูลและสมการเป็นเสียง CRT](.agents/skills/reactor-decay-heat-sonification-reel), [เปลี่ยนจังหวะ 8 แบบ](.agents/skills/eight-rhythm-switch-reel), [วงโคจรเสียง 7 ชั้น](.agents/skills/layered-orbit-audio-reel), [ฝึกกลองชุดทีละชั้น](.agents/skills/drum-groove-building-reel) |
| เกมสายตา ความจำ ภาษา และฝึกสมอง | [ทำหน้าตามจังหวะ](.agents/skills/face-cue-rhythm-reel), [หาจุดสีต่าง 20 เลเวล](.agents/skills/odd-color-challenge-reel), [หาสิ่งที่ไม่ขยับในภาพสเก็ตช์](.agents/skills/still-bird-puzzle-reel), [สลับแก้วตามลูกบอล](.agents/skills/cup-shuffle-challenge-reel), [เกมจำคำศัพท์ (TH / EN)](.agents/skills/thai-word-memory-reel), [กำมือ–แบมือสองเลน](.agents/skills/hand-coordination-lanes-reel), [เกมฝึกประสานมือ–เท้าและสมอง](.agents/skills/hand-foot-six-challenge-reel), [หาเลขซ่อน 5 รอบ](.agents/skills/five-round-number-hunt-reel), [เกมจำตำแหน่งช่องสี](.agents/skills/spatial-grid-memory-reel), [ภาพลวงตาและการรับรู้ทางสายตา](.agents/skills/thai-afterimage-illusion-reel), [นับเลขไปด้วยกัน](.agents/skills/count-along-reel) |

## แกลเลอรีตัวอย่างผลลัพธ์ (89 สกิล)

คลิกที่ภาพหรือชื่อสกิลเพื่อเปิดคู่มือ `SKILL.md` และไฟล์ตัวอย่าง (ภาพตัวอย่างทุกสกิลขนาด `360×640` เท่ากันทั้งหมดและปลอดลายน้ำส่วนตัว รองรับสร้างคลิปได้ทั้ง **ภาษาไทย TH** และ **ภาษาอังกฤษ EN**)

### สุขภาพ การแพทย์ และร่างกาย (5 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/warm-health-guide-reel"><img src="docs/previews/warm-health-guide-reel.jpg" width="180" height="320" alt="ดูแลก่อนป่วย — สุขภาพและป้องกันโรค" /><br /><b>ดูแลก่อนป่วย — สุขภาพและป้องกันโรค</b></a><br /><sub>คลิปสุขภาพโทนอบอุ่นพร้อมโมชันกราฟิกกายวิภาคเฉพาะเรื่องครบ 6 ช่วง และแหล่งอ้างอิงการแพทย์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/dark-neuro-explainer-reel"><img src="docs/previews/dark-neuro-explainer-reel.jpg" width="180" height="320" alt="สารคดีกลไกสมองและร่างกายโทนดาร์ก" /><br /><b>สารคดีกลไกสมองและร่างกายโทนดาร์ก</b></a><br /><sub>สารคดีประสาทวิทยาโทนดาร์กอบอุ่น ภาพตัดสมองและเส้นประสาทเรืองแสงสีอำพัน กราฟคลื่นหัวใจ ECG สด และซับด้านบน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/medical-pixel-explainer-reel"><img src="docs/previews/medical-pixel-explainer-reel.jpg" width="180" height="320" alt="อธิบายการแพทย์แบบพิกเซล" /><br /><b>อธิบายการแพทย์แบบพิกเซล</b></a><br /><sub>อธิบายกายวิภาคและกลไกด้วยภาพตัดขวาง ป้ายชี้ และเสียงพากย์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/skin-ink-reel"><img src="docs/previews/skin-ink-reel.jpg" width="180" height="320" alt="ร่างกายเล่าได้" /><br /><b>ร่างกายเล่าได้</b></a><br /><sub>เล่าอาการใกล้ตัวด้วยลายเส้นและภาพขยายกายวิภาคเฉพาะเรื่อง</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/breath-along-lungs-reel"><img src="docs/previews/breath-along-lungs-reel.jpg" width="180" height="320" alt="ฝึกหายใจและผ่อนคลายตามภาพอวัยวะ" /><br /><b>ฝึกหายใจและผ่อนคลายตามภาพอวัยวะ</b></a><br /><sub>ภาพปอดและจังหวะหายใจเข้า-พัก-ออก รองรับทุกรูปแบบ (3-3-3-3, Box 4-4-4-4, 4-7-8, 4-6)</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

### ธุรกิจ กฎหมาย สิทธิใกล้ตัว และตัวเลข (11 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/torn-paper-doc-reel"><img src="docs/previews/torn-paper-doc-reel.jpg" width="180" height="320" alt="สารคดีกระดาษฉีกเล่าเรื่องลึก" /><br /><b>สารคดีกระดาษฉีกเล่าเรื่องลึก</b></a><br /><sub>สารคดีกระดาษฉีกขอบขาวบนพื้นหนังสือพิมพ์เข้ม พร้อมโน้ตเหลืองคั่นบท กราฟวงแหวน/แท่ง ภาพถ่ายจริงขาวดำ และบทเรียน 3 ข้อ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/duo-card-qa-reel"><img src="docs/previews/duo-card-qa-reel.jpg" width="180" height="320" alt="คู่หูถาม-ตอบการ์ดสรุปความรู้ (2 เสียง)" /><br /><b>คู่หูถาม-ตอบการ์ดสรุปความรู้ (2 เสียง)</b></a><br /><sub>การ์ดสรุปเอียงขอบหมึกพร้อมริบบิ้นสีส้มแดง ตารางสรุปกดหยุดอ่าน และตัวละครจิบิ 2 เสียงถาม-ตอบปาดไฮไลต์เหลือง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/math-visual-proof-reel"><img src="docs/previews/math-visual-proof-reel.jpg" width="180" height="320" alt="พิสูจน์คณิตศาสตร์และอัลกอริทึมด้วยภาพจำลอง" /><br /><b>พิสูจน์คณิตศาสตร์และอัลกอริทึมด้วยภาพจำลอง</b></a><br /><sub>พื้นกระดาษครีมอุ่นลายเส้นสีเลือดหมู-ชาร์โคล จำลองความน่าจะเป็น กราฟเส้นโค้ง และตารางสุ่ม 100 รอบพร้อมเสียงพากย์ไทย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/clay-cartoon-business-reel"><img src="docs/previews/clay-cartoon-business-reel.jpg" width="180" height="320" alt="การ์ตูนธุรกิจ 3D Claymorphism" /><br /><b>การ์ตูนธุรกิจ 3D Claymorphism</b></a><br /><sub>เล่าเรื่องธุรกิจและกำไรต่อหน่วยด้วยการ์ตูน 2D ฉากหลัง 3D และป้าย Claymorphism</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-tax-explainer-reel"><img src="docs/previews/thai-tax-explainer-reel.jpg" width="180" height="320" alt="สิทธิคนไทย กฎหมายใกล้ตัว และภาษี" /><br /><b>สิทธิคนไทย กฎหมายใกล้ตัว และภาษี</b></a><br /><sub>อธิบายภาษี ประกันสังคม แรงงาน บัตรทอง หนี้ บ้าน รถ ผู้บริโภค ครอบครัว และภัยออนไลน์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/navy-mentor-guide-reel"><img src="docs/previews/navy-mentor-guide-reel.jpg" width="180" height="320" alt="โค้ชสติกเกอร์กระดานน้ำเงิน" /><br /><b>โค้ชสติกเกอร์กระดานน้ำเงิน</b></a><br /><sub>คู่มืออาชีพเสริม ฟรีแลนซ์ การเงิน และกฎหมายใกล้ตัว สไตล์โค้ชสติกเกอร์บนกระดานน้ำเงิน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ink-story-case-reel"><img src="docs/previews/ink-story-case-reel.jpg" width="180" height="320" alt="ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ" /><br /><b>ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ</b></a><br /><sub>การ์ตูนลายเส้นหมึกบนกระดาษครีมวินเทจ เจาะเบื้องหลังแบรนด์ โมเดลธุรกิจ และการตลาดพร้อมกราฟแว่นขยาย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/business-payback-reel"><img src="docs/previews/business-payback-reel.jpg" width="180" height="320" alt="ธุรกิจนี้คืนทุนเมื่อไหร่" /><br /><b>ธุรกิจนี้คืนทุนเมื่อไหร่</b></a><br /><sub>เทียบเงินลงทุน ต้นทุน และกระแสเงินสดหลายกรณี พร้อมภาพและแหล่งอ้างอิง</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/mental-math-tiles-reel"><img src="docs/previews/mental-math-tiles-reel.jpg" width="180" height="320" alt="คณิตคิดเร็วช่องตัวเลข" /><br /><b>คณิตคิดเร็วช่องตัวเลข</b></a><br /><sub>สอนคณิตคิดเร็วด้วยช่องตัวเลขแยกสี พร้อมโจทย์ให้คิดก่อนเฉลย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/price-tag-math-reel"><img src="docs/previews/price-tag-math-reel.jpg" width="180" height="320" alt="คิดก่อนจ่าย" /><br /><b>คิดก่อนจ่าย</b></a><br /><sub>พลิกป้ายราคาและแถบสัดส่วนให้เห็นฐานคำนวณแต่ละรอบ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ranking-podium-reel"><img src="docs/previews/ranking-podium-reel.jpg" width="180" height="320" alt="จัดอันดับด้วยแท่นสามมิติ" /><br /><b>จัดอันดับด้วยแท่นสามมิติ</b></a><br /><sub>เปรียบเทียบตัวเลขที่ตรวจที่มาได้ ใช้หน่วยเดียวกัน พร้อมแท่น 3D และแหล่งข้อมูล</sub></td>
    <td width="25%"></td>
  </tr>
</table>

### เปรียบเทียบภาพจริง เล่าเรื่องใกล้ตัว และความรู้ทั่วไป (22 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/changing-village-map-reel"><img src="docs/previews/changing-village-map-reel.jpg" width="180" height="320" alt="หมู่บ้านที่เปลี่ยนไปบนแผนที่" /><br /><b>หมู่บ้านที่เปลี่ยนไปบนแผนที่</b></a><br /><sub>ซูมจากกาญจนบุรีลงไปที่สังขละบุรี ดูวัดเก่าจมหายแล้วปรากฏอีกครั้งตามระดับน้ำ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/behavior-box-story-reel"><img src="docs/previews/behavior-box-story-reel.jpg" width="180" height="320" alt="กล่องทดลองพฤติกรรม" /><br /><b>กล่องทดลองพฤติกรรม</b></a><br /><sub>เปรียบเทียบนกพิราบจำลองสองตัวที่ได้อาหารเท่ากันคนละกติกา แล้วโยงกลับมาที่การเช็กแชต</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/terrain-folk-story-reel"><img src="docs/previews/terrain-folk-story-reel.jpg" width="180" height="320" alt="สารคดีท้องถิ่นบนแผนที่ 3 มิติ" /><br /><b>สารคดีท้องถิ่นบนแผนที่ 3 มิติ</b></a><br /><sub>บินตามถนนสู่บ่อเกลือ จ.น่าน เล่าตำนานผ่านหมู่บ้านสามมิติ แล้วดูน้ำเกลือผุดผ่านชั้นหินและตกผลึกในกระทะ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/travel-wallet-map-reel"><img src="docs/previews/travel-wallet-map-reel.jpg" width="180" height="320" alt="สรุปงบเที่ยวบนแผนที่ 3 มิติ" /><br /><b>สรุปงบเที่ยวบนแผนที่ 3 มิติ</b></a><br /><sub>ตามเส้นทางพร้อมหมุดภาพสถานที่ หักค่าใช้จ่ายทีละรายการแล้วสรุปเงินเหลือต่อคน มีตัวอย่างสิงคโปร์และบาหลี</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/photo-compare-guide-reel"><img src="docs/previews/photo-compare-guide-reel.jpg" width="180" height="320" alt="เทียบภาพจริง แยกของคล้าย" /><br /><b>เทียบภาพจริง แยกของคล้าย</b></a><br /><sub>วางภาพถ่ายจริง 2 ฝั่งเทียบคู่กันบนพื้นกระดาษครีม มีไฮไลต์สีเหลืองสลับฝั่ง ซับปาดไฮไลต์ และตัวละครชี้ภาพ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/satellite-map-data-reel"><img src="docs/previews/satellite-map-data-reel.jpg" width="180" height="320" alt="แผนที่ดาวเทียมเล่าสถิติและภูมิศาสตร์" /><br /><b>แผนที่ดาวเทียมเล่าสถิติและภูมิศาสตร์</b></a><br /><sub>แผนที่ดาวเทียมจริงซ้อนขอบเขต GeoJSON เรืองแสง ซูมกล้องหาจังหวัด/ประเทศ พร้อมเรดาร์ ภาพถ่ายจริงมีเครดิต และซับสีเหลือง-ขาว</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/interactive-science-challenge-reel"><img src="docs/previews/interactive-science-challenge-reel.jpg" width="180" height="320" alt="ชาเลนจ์วิทยาศาสตร์ชวนลองพร้อมกราฟวิจัย" /><br /><b>ชาเลนจ์วิทยาศาสตร์ชวนลองพร้อมกราฟวิจัย</b></a><br /><sub>ชวนคนดูเล่นชาเลนจ์ตั้งแต่ต้นคลิปพร้อมป้ายนับคะแนนมุมขวาบน ตัดสลับกราฟวิจัย ตราประทับปี ค.ศ. และสไลเดอร์ข้อมูล</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/topdown-layout-guide-reel"><img src="docs/previews/topdown-layout-guide-reel.jpg" width="180" height="320" alt="คู่มือจัดผังพื้นที่มุมสูง (แอนิเมชันย้ายผัง)" /><br /><b>คู่มือจัดผังพื้นที่มุมสูง (แอนิเมชันย้ายผัง)</b></a><br /><sub>แปลนมุมสูงสถาปัตยกรรมที่โต๊ะ เก้าอี้ และตัวละครขยับเปลี่ยนผังลื่นไหลทีละแบบ จบด้วยตารางรวมทุกผังให้กดเซฟ</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/lowpoly-3d-journey-reel"><img src="docs/previews/lowpoly-3d-journey-reel.jpg" width="180" height="320" alt="ท่องเที่ยวโลก 3D โลว์โพลีอธิบายเรื่องรอบตัว" /><br /><b>ท่องเที่ยวโลก 3D โลว์โพลีอธิบายเรื่องรอบตัว</b></a><br /><sub>ฉากถนนและเมือง 3D โลว์โพลีแสงแดดสดใสไล่สู่พระอาทิตย์ตก รถเปิดประทุนพาแล่นผ่านป้ายและจุดสำคัญพร้อมบอลลูนอธิบาย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/deadpan-vector-twist-reel"><img src="docs/previews/deadpan-vector-twist-reel.jpg" width="180" height="320" alt="เกร็ดหน้าตายเวกเตอร์มินิมอล" /><br /><b>เกร็ดหน้าตายเวกเตอร์มินิมอล</b></a><br /><sub>พื้นเขียวเข้มมินิมอล ไอคอนเวกเตอร์กลางจอพร้อมป้ายสลับสถานะ เสียงบรรยายสารคดีหน้าตาย และหักมุมหลอดไฟสว่าง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/duo-vocab-myth-reel"><img src="docs/previews/duo-vocab-myth-reel.jpg" width="180" height="320" alt="คู่หูทายคำและคลายความเข้าใจผิด" /><br /><b>คู่หูทายคำและคลายความเข้าใจผิด</b></a><br /><sub>ตัวละครจิบิ 2 ตัวบนพื้นพาสเทล ไล่เฉลยคำศัพท์ ภาษาถิ่น วัฒนธรรม หรือเรื่องที่มักเข้าใจผิดทีละข้อ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/diagram-story-reel"><img src="docs/previews/diagram-story-reel.jpg" width="180" height="320" alt="เล่าเรื่องด้วยแผนภาพ" /><br /><b>เล่าเรื่องด้วยแผนภาพ</b></a><br /><sub>เปิดแผนภาพบนพื้นกระดาษจุดทีละขั้นตามเสียงพากย์</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-geo-story-reel"><img src="docs/previews/thai-geo-story-reel.jpg" width="180" height="320" alt="เรื่องเล่าจังหวัดและท้องถิ่นไทย" /><br /><b>เรื่องเล่าจังหวัดและท้องถิ่นไทย</b></a><br /><sub>เล่าที่มาของจังหวัด อำเภอ หรือตำบลด้วยแผนที่และเสียงพากย์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/bright-family-story-reel"><img src="docs/previews/bright-family-story-reel.jpg" width="180" height="320" alt="บ้านนี้ลองดู" /><br /><b>บ้านนี้ลองดู</b></a><br /><sub>เปรียบเทียบสองวิธีชวนลูกเรียนรู้ผ่านภาพครอบครัวโทนสดใส</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/decode-daily-reel"><img src="docs/previews/decode-daily-reel.jpg" width="180" height="320" alt="แกะรหัสใกล้ตัว" /><br /><b>แกะรหัสใกล้ตัว</b></a><br /><sub>ซูมบาร์โค้ด สัญลักษณ์ และตัวเลขบนของใช้ ให้ลองทายก่อนเฉลย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/sunny-sketch-science-reel"><img src="docs/previews/sunny-sketch-science-reel.jpg" width="180" height="320" alt="สงสัยข้างโต๊ะ" /><br /><b>สงสัยข้างโต๊ะ</b></a><br /><sub>อธิบายวิทยาศาสตร์ใกล้ตัวด้วยภาพวาดเคลื่อนไหวบนโต๊ะ</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/try-it-optics-reel"><img src="docs/previews/try-it-optics-reel.jpg" width="180" height="320" alt="ลองกับตา" /><br /><b>ลองกับตา</b></a><br /><sub>ให้ลองมองภาพนิ่ง แล้วเผยกลไกด้วยภาพตัดดวงตา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/gadget-trace-reel"><img src="docs/previews/gadget-trace-reel.jpg" width="180" height="320" alt="แกะรอยอุปกรณ์" /><br /><b>แกะรอยอุปกรณ์</b></a><br /><sub>ไล่อาการของอุปกรณ์จากภายนอกไปถึงเซ็นเซอร์และวงจร</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/home-punchline-reel"><img src="docs/previews/home-punchline-reel.jpg" width="180" height="320" alt="ที่บ้านเขาว่า" /><br /><b>ที่บ้านเขาว่า</b></a><br /><sub>เล่าเรื่องขำและเกร็ดใกล้ตัวในบ้านผ่านของสามชิ้นและประโยคหักมุม</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/memory-paper-lab-reel"><img src="docs/previews/memory-paper-lab-reel.jpg" width="180" height="320" alt="สมุดทดลองความจำ" /><br /><b>สมุดทดลองความจำ</b></a><br /><sub>สาธิตการทำงานของความจำด้วยบัตรคำและกราฟบนกระดาษ</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/straight-face-reel"><img src="docs/previews/straight-face-reel.jpg" width="180" height="320" alt="สาระเกือบจริง" /><br /><b>สาระเกือบจริง</b></a><br /><sub>บรรยายจริงจังกับวัตถุชิ้นเดียวแล้วหักมุมสองครั้ง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-reference-reel"><img src="docs/previews/thai-reference-reel.jpg" width="180" height="320" alt="วิเคราะห์ Reel อ้างอิง" /><br /><b>วิเคราะห์ Reel อ้างอิง</b></a><br /><sub>เก็บหลักฐานรายช็อตและตรวจภาพ โมชัน เสียง ฟอนต์ ภาษา และการเล่าเรื่องด้วยเกณฑ์ 100 คะแนน</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

### อธิบายเทคโนโลยี วิทยาศาสตร์ และกลไก (19 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/chassis-road-lab-reel"><img src="docs/previews/chassis-road-lab-reel.jpg" width="180" height="320" alt="ห้องทดลองช่วงล่างรถ" /><br /><b>ห้องทดลองช่วงล่างรถ</b></a><br /><sub>รถขึ้นลูกระนาดครั้งเดียว ทำไมเด้งหลายที ดูสปริงกับโช้คทำงานผ่านโครงรถสามมิติ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/workshop-assembly-reel"><img src="docs/previews/workshop-assembly-reel.jpg" width="180" height="320" alt="แกะชิ้นส่วนในโรงรถ" /><br /><b>แกะชิ้นส่วนในโรงรถ</b></a><br /><sub>แกะดิสก์เบรกทีละชิ้น หมุนดูด้านข้างว่าลูกสูบเดียวพาผ้าเบรกมาหนีบจานทั้งสองด้านได้อย่างไร</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/wildlife-motion-cutaway-reel"><img src="docs/previews/wildlife-motion-cutaway-reel.jpg" width="180" height="320" alt="ผ่ากลไกสัตว์ป่า" /><br /><b>ผ่ากลไกสัตว์ป่า</b></a><br /><sub>ตามนกหัวขวานตั้งแต่เกาะต้นไม้ เจาะเปลือก จนเห็นทางเดินลิ้นที่ช่วยดึงหนอนออกมา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/warm-analogy-guide-reel"><img src="docs/previews/warm-analogy-guide-reel.jpg" width="180" height="320" alt="คู่มือเปรียบเทียบของใช้ด้วยภาพอุปมาโทนอุ่น" /><br /><b>คู่มือเปรียบเทียบของใช้ด้วยภาพอุปมาโทนอุ่น</b></a><br /><sub>กระดาษครีมอุ่นโทนส้มอิฐ ใช้ภาพอุปมาเปรียบเทียบเข้าใจง่าย เกจวัดพลังงาน และการ์ดรูปถ่ายสินค้าจริงช่วยตัดสินใจซื้อ</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/pixel-timelapse-science-reel"><img src="docs/previews/pixel-timelapse-science-reel.jpg" width="180" height="320" alt="ไทม์แลปส์วิทยาศาสตร์พิกเซล 16-bit" /><br /><b>ไทม์แลปส์วิทยาศาสตร์พิกเซล 16-bit</b></a><br /><sub>ภาพพิกเซล 16-bit แท้ (ซูมคมไม่เบลอ) ผ่ากระบวนการเคมี-ชีววิทยาพร้อมแถบเร่งเวลา (นาที→เดือน→ปี) และดนตรีชิปจูน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/3d-tech-explainer-reel"><img src="docs/previews/3d-tech-explainer-reel.jpg" width="180" height="320" alt="อธิบายเทคโนโลยี 3D" /><br /><b>อธิบายเทคโนโลยี 3D</b></a><br /><sub>เปิดชิ้นส่วนสามมิติแล้วอธิบายการทำงานพร้อมอนุภาคและกราฟ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cinematic-3d-tech-story"><img src="docs/previews/cinematic-3d-tech-story.jpg" width="180" height="320" alt="เล่าเทคโนโลยี 3D และภาพถ่ายจริง" /><br /><b>เล่าเทคโนโลยี 3D และภาพถ่ายจริง</b></a><br /><sub>โมเดลสามมิติ ภาพถ่ายมีเครดิต และเสียงพากย์ตามเรื่อง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/blueprint-story-explainer"><img src="docs/previews/blueprint-story-explainer.jpg" width="180" height="320" alt="เล่าเรื่องแบบพิมพ์เขียว (16:9)" /><br /><b>เล่าเรื่องแบบพิมพ์เขียว (16:9)</b></a><br /><sub>สารคดีเส้นพิมพ์เขียว 3–5 นาที อธิบายระบบเบื้องหลังทีละฉาก</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/tech-neon-breakdown-reel"><img src="docs/previews/tech-neon-breakdown-reel.jpg" width="180" height="320" alt="แกะเทคโนโลยีแสงนีออน" /><br /><b>แกะเทคโนโลยีแสงนีออน</b></a><br /><sub>เปรียบเทียบสถาปัตยกรรม ชิป และโปรโตคอลสไตล์นีออน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/industrial-process-3d-reel"><img src="docs/previews/industrial-process-3d-reel.jpg" width="180" height="320" alt="สารคดีกระบวนการผลิต 3D" /><br /><b>สารคดีกระบวนการผลิต 3D</b></a><br /><sub>เล่ากระบวนการผลิตและวัสดุ 3 มิติ ไล่จากวัตถุดิบถึงชิ้นงานจริงพร้อมภาพตัด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cutaway-lab-reel"><img src="docs/previews/cutaway-lab-reel.jpg" width="180" height="320" alt="เปิดกลไกใกล้ตัว" /><br /><b>เปิดกลไกใกล้ตัว</b></a><br /><sub>กระดานเขียนแบบสีเขียวมรกตพร้อมภาพตัดข้างและกราฟฟิสิกส์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/pixel-3d-mechanical-reel"><img src="docs/previews/pixel-3d-mechanical-reel.jpg" width="180" height="320" alt="กลไกสามมิติแบบพิกเซล" /><br /><b>กลไกสามมิติแบบพิกเซล</b></a><br /><sub>ภาพตัดข้างอุปกรณ์สไตล์เรโทรพิกเซล 3D พร้อมสโลว์โมชัน</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/measurement-instrument-cutaway-reel"><img src="docs/previews/measurement-instrument-cutaway-reel.jpg" width="180" height="320" alt="เครื่องมือวัดผ่านภาพตัด" /><br /><b>เครื่องมือวัดผ่านภาพตัด</b></a><br /><sub>อธิบายกลไกและการอ่านเครื่องมือวัดจากภาพตัด เช่น นาฬิกาวัด เวอร์เนียร์ ไมโครมิเตอร์</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/precision-scale-blueprint-reel"><img src="docs/previews/precision-scale-blueprint-reel.jpg" width="180" height="320" alt="สอนอ่านขีดสเกลบลูปรินต์" /><br /><b>สอนอ่านขีดสเกลบลูปรินต์</b></a><br /><sub>สอนอ่านสเกลเครื่องมือวัดแบบบลูปรินต์พร้อมภาพซูมขีดจริงและคำตอบที่ตรวจย้อนกลับได้</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/storage-read-comparison-reel"><img src="docs/previews/storage-read-comparison-reel.jpg" width="180" height="320" alt="เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์" /><br /><b>เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์</b></a><br /><sub>เปรียบเทียบกลไกภายในสองเทคโนโลยีเคียงข้างกัน (HDD vs SSD, RAM, Wi-Fi ฯลฯ)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/moka-pixel-cutaway-reel"><img src="docs/previews/moka-pixel-cutaway-reel.jpg" width="180" height="320" alt="ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน" /><br /><b>ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน</b></a><br /><sub>อธิบายแรงดัน ไอน้ำ และการไหลในเครื่องครัวและเครื่องใช้ไฟฟ้า (หม้อโมก้า หม้อหุงข้าว กาต้มน้ำ ฯลฯ)</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cordless-drill-cutaway-reel"><img src="docs/previews/cordless-drill-cutaway-reel.jpg" width="180" height="320" alt="ภาพตัดข้างเครื่องมือไฟฟ้าและเฟือง" /><br /><b>ภาพตัดข้างเครื่องมือไฟฟ้าและเฟือง</b></a><br /><sub>ผ่ามอเตอร์ ชุดเฟือง และกลไกหมุนของเครื่องมือไฟฟ้าและเครื่องใช้บ้าน (สว่าน เครื่องปั่น พัดลม ฯลฯ)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/pepper-grinder-cutaway-reel"><img src="docs/previews/pepper-grinder-cutaway-reel.jpg" width="180" height="320" alt="ภาพตัดข้างของใช้กลไกมือ" /><br /><b>ภาพตัดข้างของใช้กลไกมือ</b></a><br /><sub>ผ่ากลไกของใช้มือหมุนและอุปกรณ์ใกล้ตัว (เครื่องบดพริกไทย กุญแจ ปากกา ซิป ฯลฯ)</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/civilian-fission-pixel-reel"><img src="docs/previews/civilian-fission-pixel-reel.jpg" width="180" height="320" alt="จำลองฟิสิกส์และพลังงานแบบพิกเซล" /><br /><b>จำลองฟิสิกส์และพลังงานแบบพิกเซล</b></a><br /><sub>ภาพพิกเซลระดับอะตอมอธิบายพลังงานและฟิสิกส์ (ฟิชชัน โซลาร์เซลล์ แบตเตอรี่ ลม ฯลฯ)</sub></td>
    <td width="25%"></td>
  </tr>
</table>

### การ์ตูน แอนิเมชัน และงานสร้างสรรค์จากโค้ด (9 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/flat25d-drama-series-reel"><img src="docs/previews/flat25d-drama-series-reel.jpg" width="180" height="320" alt="ละครสั้นแอนิเมชัน 2.5D เล่าเรื่องเป็นตอน" /><br /><b>ละครสั้นแอนิเมชัน 2.5D เล่าเรื่องเป็นตอน</b></a><br /><sub>ละครสั้นตัวละคร 2.5D แสงเงาละมุนมีป้ายชื่อติดอก เปลี่ยนฉากหลายสถานที่ ช็อตซูมหลักฐาน และพากย์หลายเสียงแยกตัวละคร</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/chibi-doodle-comedy-reel"><img src="docs/previews/chibi-doodle-comedy-reel.jpg" width="180" height="320" alt="การ์ตูนจิบิตลก" /><br /><b>การ์ตูนจิบิตลก</b></a><br /><sub>มุกสั้นผ่านตัวละครวาดมือแบบจิบิ 8fps พร้อมบทสนทนา</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cultural-cartoon-reel"><img src="docs/previews/cultural-cartoon-reel.jpg" width="180" height="320" alt="การ์ตูนวัฒนธรรม" /><br /><b>การ์ตูนวัฒนธรรม</b></a><br /><sub>เล่าเรื่องด้วยภาพการ์ตูน ดนตรี และท่าทางตามจังหวะ BPM</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/night-shift-cartoon-reel"><img src="docs/previews/night-shift-cartoon-reel.jpg" width="180" height="320" alt="การ์ตูนสั้นเล่าเรื่อง" /><br /><b>การ์ตูนสั้นเล่าเรื่อง</b></a><br /><sub>ภาพการ์ตูนแสงแบบภาพยนตร์ ตัวละครขยับ และซับไทย–อังกฤษตามจังหวะเล่า</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/vocal-lipsync-reel"><img src="docs/previews/vocal-lipsync-reel.jpg" width="180" height="320" alt="การ์ตูนลิปซิงก์" /><br /><b>การ์ตูนลิปซิงก์</b></a><br /><sub>ทำปากและกลไกร้องเพลงตัวการ์ตูนให้ตรงกับเสียงร้องที่คุณมีสิทธิ์ใช้</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/stardust-particle-image"><img src="docs/previews/stardust-particle-image.jpg" width="180" height="320" alt="แปลงภาพเป็นละอองดาว" /><br /><b>แปลงภาพเป็นละอองดาว</b></a><br /><sub>ให้อนุภาคเคลื่อนตัวมาประกอบเป็นภาพของคุณ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ink-neon-cinemagraph-reel"><img src="docs/previews/ink-neon-cinemagraph-reel.jpg" width="180" height="320" alt="ภาพหมึกนีออนขยับได้" /><br /><b>ภาพหมึกนีออนขยับได้</b></a><br /><sub>ภาพลายเส้นหมึกที่ขยับเฉพาะแสงนีออนและละอองไฟแล้ววนซ้ำ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/ascii-code-art-reel"><img src="docs/previews/ascii-code-art-reel.jpg" width="180" height="320" alt="แอนิเมชันตัวอักษร ASCII" /><br /><b>แอนิเมชันตัวอักษร ASCII</b></a><br /><sub>เปลี่ยนแนวคิดเป็นงานภาพเคลื่อนไหวฟิสิกส์จากตัวอักษรพร้อมหน้าจอโค้ด</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/live-code-cozy-reel"><img src="docs/previews/live-code-cozy-reel.jpg" width="180" height="320" alt="เขียนโค้ดสร้างฉาก" /><br /><b>เขียนโค้ดสร้างฉาก</b></a><br /><sub>ภาพบรรยากาศอบอุ่นพร้อมหน้าจอโค้ดและภาพเคลื่อนไหว</sub></td>
    <td width="25%"></td>
    <td width="25%"></td>
    <td width="25%"></td>
  </tr>
</table>

### เปียโน เสียง อะคูสติก และจังหวะ (12 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/wireframe-chorus-reel"><img src="docs/previews/wireframe-chorus-reel.jpg" width="180" height="320" alt="วงเต้นโครงลวด 3D และกราฟประสานเสียง" /><br /><b>วงเต้นโครงลวด 3D และกราฟประสานเสียง</b></a><br /><sub>แอนิเมชันนักเต้นโครงลวด 3D 9 คนซิงก์ท่ากับคอร์ดและกราฟเสียงประสานหลายไลน์ (C3–C6) พร้อมป้ายพยางค์ลอย</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/audio-illusion-lab-reel"><img src="docs/previews/audio-illusion-lab-reel.jpg" width="180" height="320" alt="ห้องทดลองลวงหูและจิตวิทยาการรับรู้" /><br /><b>ห้องทดลองลวงหูและจิตวิทยาการรับรู้</b></a><br /><sub>มินิมอลโทนครีม-เขียวหม่น สร้างไฟล์เสียงลวงหูด้วย DSP จริง (Noise-Vocoded Speech) ซิงก์คลื่นเสียงสด เฉลย แล้วเปิดไฟล์เดิมซ้ำ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/orbit-melody-reel"><img src="docs/previews/orbit-melody-reel.jpg" width="180" height="320" alt="วงโคจรทำนองเปียโน" /><br /><b>วงโคจรทำนองเปียโน</b></a><br /><sub>วงแหวนเรืองแสงตามโน้ต ใช้ทำนองตัวอย่างหรือไฟล์ MIDI</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-aurora-highway-reel"><img src="docs/previews/piano-aurora-highway-reel.jpg" width="180" height="320" alt="เปียโนทางช้างเผือก" /><br /><b>เปียโนทางช้างเผือก</b></a><br /><sub>ทางโน้ตแสงออโรราพร้อมแป้นเปียโนที่เล่นตาม MIDI</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-neon-ped-reel"><img src="docs/previews/piano-neon-ped-reel.jpg" width="180" height="320" alt="เปียโนนีออน" /><br /><b>เปียโนนีออน</b></a><br /><sub>ภาพแป้นเปียโน นิ้วมือ และจังหวะแป้นเหยียบจาก MIDI</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/piano-sheet-virtuoso-reel"><img src="docs/previews/piano-sheet-virtuoso-reel.jpg" width="180" height="320" alt="เปียโนพร้อมโน้ตเพลง" /><br /><b>เปียโนพร้อมโน้ตเพลง</b></a><br /><sub>เลื่อนโน้ตห้าเส้นตามจังหวะพร้อมเสียงแกรนด์เปียโน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/spatial-drum-challenge-reel"><img src="docs/previews/spatial-drum-challenge-reel.jpg" width="180" height="320" alt="กลองรอบศีรษะ 9 ตำแหน่ง" /><br /><b>กลองรอบศีรษะ 9 ตำแหน่ง</b></a><br /><sub>ฟังผ่านหูฟังแล้วระบุตำแหน่งเสียงกลองรอบตัว</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cochlea-frequency-reel"><img src="docs/previews/cochlea-frequency-reel.jpg" width="180" height="320" alt="ทดสอบการได้ยินและคลื่นเสียง" /><br /><b>ทดสอบการได้ยินและคลื่นเสียง</b></a><br /><sub>แผนภาพหู คอเคลีย และคลื่นความถี่เสียงจริง รองรับทุกย่านความถี่ (ปรับเสียงเบา)</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/reactor-decay-heat-sonification-reel"><img src="docs/previews/reactor-decay-heat-sonification-reel.jpg" width="180" height="320" alt="แปลงกราฟข้อมูลและสมการเป็นเสียง CRT" /><br /><b>แปลงกราฟข้อมูลและสมการเป็นเสียง CRT</b></a><br /><sub>กราฟจำลองบนจอซีอาร์ทีและเสียงดนตรีที่สร้างจากสมการวิทยาศาสตร์หรือข้อมูลสถิติ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/eight-rhythm-switch-reel"><img src="docs/previews/eight-rhythm-switch-reel.jpg" width="180" height="320" alt="เปลี่ยนจังหวะ 8 แบบ" /><br /><b>เปลี่ยนจังหวะ 8 แบบ</b></a><br /><sub>ฝึกตบมือหรือเคาะตามวงกลม แปดรูปแบบบนจังหวะหลักคงที่</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/layered-orbit-audio-reel"><img src="docs/previews/layered-orbit-audio-reel.jpg" width="180" height="320" alt="วงโคจรเสียง 7 ชั้น" /><br /><b>วงโคจรเสียง 7 ชั้น</b></a><br /><sub>จุดวิ่งผ่านโน้ตบนวงแหวน เพิ่มชั้นเสียงทีละชั้นและแพนตามตำแหน่ง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/drum-groove-building-reel"><img src="docs/previews/drum-groove-building-reel.jpg" width="180" height="320" alt="ฝึกกลองชุดทีละชั้น" /><br /><b>ฝึกกลองชุดทีละชั้น</b></a><br /><sub>เล่นจังหวะต้นฉบับ 90 จังหวะต่อนาที เพิ่มกระเดื่อง สแนร์ และไฮแฮตตามลำดับ</sub></td>
  </tr>
</table>

### เกมสายตา ความจำ ภาษา และฝึกสมอง (11 สกิล)

<table>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/face-cue-rhythm-reel"><img src="docs/previews/face-cue-rhythm-reel.jpg" width="180" height="320" alt="ทำหน้าตามจังหวะ" /><br /><b>ทำหน้าตามจังหวะ</b></a><br /><sub>ขยิบตา ยกคิ้ว แลบลิ้นตามแมวส้ม เมื่อไอคอนแตะวงให้ทำตาม ถ้ามีหางให้ค้างไว้</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/odd-color-challenge-reel"><img src="docs/previews/odd-color-challenge-reel.jpg" width="180" height="320" alt="หาจุดสีต่าง 20 เลเวล" /><br /><b>หาจุดสีต่าง 20 เลเวล</b></a><br /><sub>สุ่มชุดสีและตำแหน่งคำตอบในตาราง 4×4 ถึง 9×9</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/still-bird-puzzle-reel"><img src="docs/previews/still-bird-puzzle-reel.jpg" width="180" height="320" alt="หาสิ่งที่ไม่ขยับในภาพสเก็ตช์" /><br /><b>หาสิ่งที่ไม่ขยับในภาพสเก็ตช์</b></a><br /><sub>เกมสังเกตสิ่งนิ่งในภาพสเก็ตช์ (นก แมว ปลา ใบไม้ ฯลฯ) แล้วตอบเป็นพิกัด</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/cup-shuffle-challenge-reel"><img src="docs/previews/cup-shuffle-challenge-reel.jpg" width="180" height="320" alt="สลับแก้วตามลูกบอล" /><br /><b>สลับแก้วตามลูกบอล</b></a><br /><sub>จำว่าแก้วใบไหนมีลูกบอล แล้วตามให้ทัน</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-word-memory-reel"><img src="docs/previews/thai-word-memory-reel.jpg" width="180" height="320" alt="เกมจำคำศัพท์ (TH / EN)" /><br /><b>เกมจำคำศัพท์ (TH / EN)</b></a><br /><sub>จำรายการคำศัพท์แล้วเลือกคำที่เคยเห็นจากตัวเลือก</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/hand-coordination-lanes-reel"><img src="docs/previews/hand-coordination-lanes-reel.jpg" width="180" height="320" alt="กำมือ–แบมือสองเลน" /><br /><b>กำมือ–แบมือสองเลน</b></a><br /><sub>ทำท่าตามแถบที่วิ่งลงมาถึงเส้น มือซ้ายกับขวาแยกสี เล่นสามด่าน</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/hand-foot-six-challenge-reel"><img src="docs/previews/hand-foot-six-challenge-reel.jpg" width="180" height="320" alt="เกมฝึกประสานมือ–เท้าและสมอง" /><br /><b>เกมฝึกประสานมือ–เท้าและสมอง</b></a><br /><sub>ภาพมุมมองผู้เล่นชวนลองทำท่าประสานมือ-เท้าและสมองสองซีกหลายรูปแบบ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/five-round-number-hunt-reel"><img src="docs/previews/five-round-number-hunt-reel.jpg" width="180" height="320" alt="หาเลขซ่อน 5 รอบ" /><br /><b>หาเลขซ่อน 5 รอบ</b></a><br /><sub>สุ่มเลขและตำแหน่ง รอบละสิบวินาที พร้อมเฉลยรอบละสองวินาที</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/spatial-grid-memory-reel"><img src="docs/previews/spatial-grid-memory-reel.jpg" width="180" height="320" alt="เกมจำตำแหน่งช่องสี" /><br /><b>เกมจำตำแหน่งช่องสี</b></a><br /><sub>จำช่องสี เลือกจากสามตาราง แล้วดูเฉลย สุ่มห้ารอบ</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/thai-afterimage-illusion-reel"><img src="docs/previews/thai-afterimage-illusion-reel.jpg" width="180" height="320" alt="ภาพลวงตาและการรับรู้ทางสายตา" /><br /><b>ภาพลวงตาและการรับรู้ทางสายตา</b></a><br /><sub>ทดลองภาพลวงตา (ภาพติดตา สีตัดกัน จุดบอด การเคลื่อนไหว) พร้อมเฉลยกลไกตาและสมอง</sub></td>
    <td align="center" valign="top" width="25%"><a href=".agents/skills/count-along-reel"><img src="docs/previews/count-along-reel.jpg" width="180" height="320" alt="นับเลขไปด้วยกัน" /><br /><b>นับเลขไปด้วยกัน</b></a><br /><sub>ฝึกนับเลขทีละภาษาจาก 0 ถึงหลักล้าน มีเสียงสลับภาษา บัตรคำ และโจทย์ลองอ่าน</sub></td>
    <td width="25%"></td>
  </tr>
</table>

## ลายน้ำและภาษาในการสร้างคลิป

- **ภาษาคลิป (TH / EN):** ระบุในโจทย์หรือเลือกปุ่มภาษาใน `AIhubWebUI` ได้ทันที เช่น `ทำคลิปเป็นภาษาอังกฤษ` หรือ `Create this video in Thai`
- **ลายน้ำ:** ระบุลายน้ำในโจทย์ได้ทุกสกิล เช่น `ใส่ลายน้ำ @ชื่อช่องของคุณ` หากไม่ได้กำหนด คลิปจะปลอดลายน้ำเป็นค่าเริ่มต้น [วิธีตั้งลายน้ำตอนเรนเดอร์](docs/install.md#watermark)

## สัญญาอนุญาต

โค้ดและคู่มือสกิลเผยแพร่ใต้ [MIT License](LICENSE) ส่วนฟอนต์ ซาวด์ฟอนต์ และสื่อโอเพนซอร์สที่มากับแต่ละสกิลดูรายละเอียดได้ที่ [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
