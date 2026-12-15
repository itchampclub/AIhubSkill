import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('.', import.meta.url));
export const skillsRoot = fileURLToPath(new URL('../.agents/skills/', import.meta.url));
export const previewsRoot = fileURLToPath(new URL('../docs/previews/', import.meta.url));

const entries = [
  ['odd-color-challenge-reel', 'หาจุดสีต่าง 20 เลเวล', 'Odd Color Challenge (20 Levels)', 'puzzle',
    'สุ่มชุดสีและตำแหน่งคำตอบในตาราง 4×4 ถึง 9×9',
    'Spot the odd-colored tile across 20 randomized 4×4 to 9×9 levels with shrinking timer', { seeded: true }],
  ['still-bird-puzzle-reel', 'หาสิ่งที่ไม่ขยับในภาพสเก็ตช์', 'Still Object Sketch Puzzle', 'puzzle',
    'เกมสังเกตสิ่งนิ่งในภาพสเก็ตช์ (นก แมว ปลา ใบไม้ ฯลฯ) แล้วตอบเป็นพิกัด',
    'Find the one still object in a hand-sketched grid (birds, cats, leaves, etc.) with row/column reveal', { seeded: true }],
  ['cup-shuffle-challenge-reel', 'สลับแก้วตามลูกบอล', 'Cup Shuffle Challenge', 'puzzle',
    'จำว่าแก้วใบไหนมีลูกบอล แล้วตามให้ทัน',
    'Track the hidden ball under 6 shuffling cups before the numbered reveal', { seeded: true }],
  ['thai-word-memory-reel', 'เกมจำคำศัพท์ (TH / EN)', 'Word Memory Challenge', 'puzzle',
    'จำรายการคำศัพท์แล้วเลือกคำที่เคยเห็นจากตัวเลือก',
    'Memorize a word list, spot previously shown words from choices, and reveal answers', { seeded: true }],
  ['storage-read-comparison-reel', 'เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์', 'Hardware & Tech Comparison', 'explainer',
    'เปรียบเทียบกลไกภายในสองเทคโนโลยีเคียงข้างกัน (HDD vs SSD, RAM, Wi-Fi ฯลฯ)',
    'Side-by-side internal mechanism comparison of two technologies (HDD vs SSD, RAM, Wi-Fi, etc.)', { voiced: true }],
  ['moka-pixel-cutaway-reel', 'ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน', 'Kitchen & Pressure Pixel Cutaway', 'explainer',
    'อธิบายแรงดัน ไอน้ำ และการไหลในเครื่องครัวและเครื่องใช้ไฟฟ้า (หม้อโมก้า หม้อหุงข้าว กาต้มน้ำ ฯลฯ)',
    'Pixel-art cutaway explaining steam pressure and fluid flow inside kitchen appliances', { voiced: true }],
  ['spatial-drum-challenge-reel', 'กลองรอบศีรษะ 9 ตำแหน่ง', 'Spatial Drum Challenge (9-Point Stereo)', 'music',
    'ฟังผ่านหูฟังแล้วระบุตำแหน่งเสียงกลองรอบตัว',
    'Headphone stereo challenge locating drum hits across 9 top-down spatial positions'],
  ['stardust-particle-image', 'แปลงภาพเป็นละอองดาว', 'Stardust Particle Assembly', 'art',
    'ให้อนุภาคเคลื่อนตัวมาประกอบเป็นภาพของคุณ',
    'Swirl 18,000 cosmic stardust particles into any uploaded portrait, logo, or photo', { runner: 'stardust', input: 'image' }],
  ['orbit-melody-reel', 'วงโคจรทำนองเปียโน', 'Orbit Melody Visualizer', 'music',
    'วงแหวนเรืองแสงตามโน้ต ใช้ทำนองตัวอย่างหรือไฟล์ MIDI',
    '60fps radial orbital melody rings synced to realistic piano audio from built-in melodies or MIDI', { runner: 'orbit', input: 'optional-midi' }],
  ['piano-aurora-highway-reel', 'เปียโนทางช้างเผือก', 'Piano Aurora Highway (3D)', 'music',
    'ทางโน้ตแสงออโรราพร้อมแป้นเปียโนที่เล่นตาม MIDI',
    '60fps 3D perspective aurora note highway with chord detection and concert grand piano from MIDI', { runner: 'piano', input: 'midi' }],
  ['piano-neon-ped-reel', 'เปียโนนีออน', 'Piano Neon Glow & Pedal', 'music',
    'ภาพแป้นเปียโน นิ้วมือ และจังหวะแป้นเหยียบจาก MIDI',
    '60fps pitch-black neon falling notes with animated pianist hands and sustain pedal indicator', { runner: 'piano', input: 'midi' }],
  ['piano-sheet-virtuoso-reel', 'เปียโนพร้อมโน้ตเพลง', 'Piano Virtuoso & Live Sheet Music', 'music',
    'เลื่อนโน้ตห้าเส้นตามจังหวะพร้อมเสียงแกรนด์เปียโน',
    '60fps animated 10-finger pianist with live scrolling grand-staff sheet music from MIDI', { runner: 'piano', input: 'midi' }],
  ['cinematic-3d-tech-story', 'เล่าเทคโนโลยี 3D และภาพถ่ายจริง', 'Cinematic 3D Tech Story', 'explainer',
    'โมเดลสามมิติ ภาพถ่ายมีเครดิต และเสียงพากย์ตามเรื่อง',
    'Vertical 3D exploded models paired with credited real photography and Gemini narration', { runner: 'agent', narration: true, requiresAgent: true }],
  ['3d-tech-explainer-reel', 'อธิบายเทคโนโลยี 3D', '3D Tech Cutaway Explainer', 'explainer',
    'เปิดชิ้นส่วนสามมิติแล้วอธิบายการทำงานพร้อมอนุภาคและกราฟ',
    'Three.js 3D cutaway scene with glowing physics particles, callouts, and waveform charts', { runner: 'agent', narration: true }],
  ['blueprint-story-explainer', 'เล่าเรื่องแบบพิมพ์เขียว (16:9)', 'Blueprint Story Explainer (16:9)', 'explainer',
    'สารคดีเส้นพิมพ์เขียว 3–5 นาที อธิบายระบบเบื้องหลังทีละฉาก',
    '3–5 min widescreen blueprint documentary explaining invisible everyday systems step by step', { runner: 'agent', narration: true }],
  ['cutaway-lab-reel', 'เปิดกลไกใกล้ตัว', 'Cutaway Lab Engineering Diagram', 'explainer',
    'กระดานเขียนแบบสีเขียวมรกตพร้อมภาพตัดข้างและกราฟฟิสิกส์',
    'Emerald-slate drafting-board cutaway with macro zoom, PiP mini-map, and live physics telemetry', { runner: 'agent', narration: true }],
  ['pixel-3d-mechanical-reel', 'กลไกสามมิติแบบพิกเซล', 'Pixel 3D Mechanical Cutaway', 'explainer',
    'ภาพตัดข้างอุปกรณ์สไตล์เรโทรพิกเซล 3D พร้อมสโลว์โมชัน',
    'Retro cel-shaded pixel 3D cutaway with X-ray casing, slow-motion speed ramps, and telemetry HUD', { runner: 'agent', narration: true }],
  ['tech-neon-breakdown-reel', 'แกะเทคโนโลยีแสงนีออน', 'Tech Neon Architecture Breakdown', 'explainer',
    'เปรียบเทียบสถาปัตยกรรม ชิป และโปรโตคอลสไตล์นีออน',
    'Dark-neon technical comparison of chips, protocols, and architectures with live data-bus motion', { runner: 'agent', narration: true }],
  ['thai-geo-story-reel', 'เรื่องเล่าจังหวัดและท้องถิ่นไทย', 'Geo & Local History Story', 'explainer',
    'เล่าที่มาของจังหวัด อำเภอ หรือตำบลด้วยแผนที่และเสียงพากย์',
    'Vintage parchment map storytelling exploring regional history, boundaries, and distance arcs', { runner: 'agent', narration: true }],
  ['business-payback-reel', 'ธุรกิจนี้คืนทุนเมื่อไหร่', 'Business Cash Flow & Payback', 'explainer',
    'เทียบเงินลงทุน ต้นทุน และกระแสเงินสดหลายกรณี พร้อมภาพและแหล่งอ้างอิง',
    'Unit-economics & payback breakdown comparing real-world small-business scenarios', { runner: 'agent', narration: true, requiresAgent: true }],
  ['diagram-story-reel', 'เล่าเรื่องด้วยแผนภาพ', 'Dotted-Paper Diagram Story', 'explainer',
    'เปิดแผนภาพบนพื้นกระดาษจุดทีละขั้นตามเสียงพากย์',
    'Progressive dotted-paper diagram explainer with plain-language analogies and clear takeaways', { runner: 'agent', narration: true, requiresAgent: true }],
  ['medical-pixel-explainer-reel', 'อธิบายการแพทย์แบบพิกเซล', 'Medical Pixel Anatomy Explainer', 'explainer',
    'อธิบายกายวิภาคและกลไกด้วยภาพตัดขวาง ป้ายชี้ และเสียงพากย์',
    'Pixel-art medical cross-section diagrams with crisp anatomical callouts and clear narration', { runner: 'agent', narration: true, requiresAgent: true }],
  ['ranking-podium-reel', 'จัดอันดับด้วยแท่นสามมิติ', '3D Ranking Podium Reel', 'explainer',
    'เปรียบเทียบตัวเลขที่ตรวจที่มาได้ ใช้หน่วยเดียวกัน พร้อมแท่น 3D และแหล่งข้อมูล',
    '3D camera-flythrough ranking podiums visualizing verified stats, brands, or sports records', { runner: 'agent', narration: true, requiresAgent: true }],
  ['night-shift-cartoon-reel', 'การ์ตูนสั้นเล่าเรื่อง', 'Night Shift Cinematic Cartoon', 'art',
    'ภาพการ์ตูนแสงแบบภาพยนตร์ ตัวละครขยับ และซับไทย–อังกฤษตามจังหวะเล่า',
    'Moody cinematic 9:16 cartoon short with wide/close shots, graphic inserts, and bilingual captions', { runner: 'agent', narration: true, requiresAgent: true }],
  ['thai-reference-reel', 'วิเคราะห์ Reel อ้างอิง', 'Reference Reel Analyzer (100-pt Rubric)', 'art',
    'เก็บหลักฐานรายช็อตและตรวจภาพ โมชัน เสียง ฟอนต์ ภาษา และการเล่าเรื่องด้วยเกณฑ์ 100 คะแนน',
    'Shot-by-shot reference video analyzer scoring visuals, motion, audio, typography, and story', { runner: 'guide' }],
  ['ascii-code-art-reel', 'แอนิเมชันตัวอักษร ASCII', 'ASCII Code Art Generative Reel', 'art',
    'เปลี่ยนแนวคิดเป็นงานภาพเคลื่อนไหวฟิสิกส์จากตัวอักษรพร้อมหน้าจอโค้ด',
    'Pure-ASCII NumPy physics simulation paired with a live scrolling Python source code pane', { runner: 'agent' }],
  ['chibi-doodle-comedy-reel', 'การ์ตูนจิบิตลก', 'Chibi Doodle Comedy Skit', 'art',
    'มุกสั้นผ่านตัวละครวาดมือแบบจิบิ 8fps พร้อมบทสนทนา',
    'Hand-inked white-canvas chibi comedy dialogue animatic with 8fps line-boil and prop reveals', { runner: 'agent', narration: true }],
  ['cultural-cartoon-reel', 'การ์ตูนวัฒนธรรม', 'Cultural Cartoon Music Reel', 'art',
    'เล่าเรื่องด้วยภาพการ์ตูน ดนตรี และท่าทางตามจังหวะ BPM',
    'BPM-synced 2D cultural cartoon sprite animation locked to music beats and wave visuals', { runner: 'agent' }],
  ['ink-neon-cinemagraph-reel', 'ภาพหมึกนีออนขยับได้', 'Ink & Neon Anime Cinemagraph', 'art',
    'ภาพลายเส้นหมึกที่ขยับเฉพาะแสงนีออนและละอองไฟแล้ววนซ้ำ',
    '12fps-on-2s hand-inked dusk illustration loop with glowing neon light trails and lo-fi ambience', { runner: 'agent' }],
  ['live-code-cozy-reel', 'เขียนโค้ดสร้างฉาก', 'Live-Code Cozy Pixel Reel', 'art',
    'ภาพบรรยากาศอบอุ่นพร้อมหน้าจอโค้ดและภาพเคลื่อนไหว',
    'Nostalgic pixel/shader scene with dynamic lighting, scrolling source code, and lo-fi audio', { runner: 'agent' }],
  ['clay-cartoon-business-reel', 'การ์ตูนธุรกิจ 3D Claymorphism', 'Clay Cartoon Business Story', 'explainer',
    'เล่าเรื่องธุรกิจและกำไรต่อหน่วยด้วยการ์ตูน 2D ฉากหลัง 3D และป้าย Claymorphism',
    'Business & unit-economics storytelling with 2D characters, 3D backdrops, and claymorphic UI', { runner: 'agent', narration: true, requiresAgent: true }],
  ['thai-tax-explainer-reel', 'สิทธิคนไทย กฎหมายใกล้ตัว และภาษี', 'Everyday Rights, Law & Tax Guide', 'explainer',
    'อธิบายภาษี ประกันสังคม แรงงาน บัตรทอง หนี้ บ้าน รถ ผู้บริโภค ครอบครัว และภัยออนไลน์',
    'Practical visual explainers for tax, social security, labor rights, contracts, and consumer law', { runner: 'agent', narration: true, requiresAgent: true }],
  ['warm-health-guide-reel', 'ดูแลก่อนป่วย — สุขภาพและป้องกันโรค', 'Warm Health & Prevention Guide', 'explainer',
    'คลิปสุขภาพโทนอบอุ่นพร้อมโมชันกราฟิกกายวิภาคเฉพาะเรื่องครบ 6 ช่วง และแหล่งอ้างอิงการแพทย์',
    'Warm-tone preventive health explainer with 6-act topic-specific anatomy motion graphics', { runner: 'agent', narration: true, requiresAgent: true }],
  ['photo-compare-guide-reel', 'เทียบภาพจริง แยกของคล้าย', 'Real-Photo Side-by-Side Comparison', 'explainer',
    'วางภาพถ่ายจริง 2 ฝั่งเทียบคู่กันบนพื้นกระดาษครีม มีไฮไลต์สีเหลืองสลับฝั่ง ซับปาดไฮไลต์ และตัวละครชี้ภาพ',
    'Side-by-side licensed real-photo comparison on warm editorial paper with yellow spotlight & 3-pose mascot', { runner: 'agent', narration: true, requiresAgent: true }],
  ['duo-vocab-myth-reel', 'คู่หูทายคำและคลายความเข้าใจผิด', 'Duo Vocab & Myth-Buster', 'explainer',
    'ตัวละครจิบิ 2 ตัวบนพื้นพาสเทล ไล่เฉลยคำศัพท์ ภาษาถิ่น วัฒนธรรม หรือเรื่องที่มักเข้าใจผิดทีละข้อ',
    'Two chibi mascots on pastel polka-dot stage debunking 5 dialect words, false friends, or myths', { runner: 'agent', narration: true, requiresAgent: true }],
  ['navy-mentor-guide-reel', 'โค้ชสติกเกอร์กระดานน้ำเงิน', 'Navy Chalkboard Mentor Guide', 'explainer',
    'คู่มืออาชีพเสริม ฟรีแลนซ์ การเงิน และกฎหมายใกล้ตัว สไตล์โค้ชสติกเกอร์บนกระดานน้ำเงิน',
    'Practical career, freelance, finance, and legal Q&A with die-cut sticker props on blueprint navy', { runner: 'agent', narration: true, requiresAgent: true }],
  ['ink-story-case-reel', 'ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ', 'Ink Story Business Case Study', 'explainer',
    'การ์ตูนลายเส้นหมึกบนกระดาษครีมวินเทจ เจาะเบื้องหลังแบรนด์ โมเดลธุรกิจ และการตลาดพร้อมกราฟแว่นขยาย',
    'Vintage parchment hand-inked cartoon dissecting brand strategies, pricing psychology, and plot twists', { runner: 'agent', narration: true, requiresAgent: true }],
  ['industrial-process-3d-reel', 'สารคดีกระบวนการผลิต 3D', '3D Industrial Process Documentary', 'explainer',
    'เล่ากระบวนการผลิตและวัสดุ 3 มิติ ไล่จากวัตถุดิบถึงชิ้นงานจริงพร้อมภาพตัด',
    '3D manufacturing documentary tracing raw material to finished part with macro cross-sections', { runner: 'agent', narration: true, requiresAgent: true }],
  ['measurement-instrument-cutaway-reel', 'เครื่องมือวัดผ่านภาพตัด', 'Measurement Instrument Cutaway', 'explainer',
    'อธิบายกลไกและการอ่านเครื่องมือวัดจากภาพตัด เช่น นาฬิกาวัด เวอร์เนียร์ ไมโครมิเตอร์',
    'Cutaway explainer demystifying precision gauges, dial indicators, and electrical testers', { runner: 'agent', narration: true, requiresAgent: true }],
  ['skin-ink-reel', 'ร่างกายเล่าได้', 'Body Signals Ink Explainer', 'explainer',
    'เล่าอาการใกล้ตัวด้วยลายเส้นและภาพขยายกายวิภาคเฉพาะเรื่อง',
    'Hand-inked body & skin symptom explainer zooming beneath the surface with clear callouts', { runner: 'agent', narration: true, requiresAgent: true }],
  ['try-it-optics-reel', 'ลองกับตา', 'Interactive Optics & Eye Lab', 'explainer',
    'ให้ลองมองภาพนิ่ง แล้วเผยกลไกด้วยภาพตัดดวงตา',
    'Interactive visual experiment followed by an anatomical cutaway of how the eye perceives it', { runner: 'agent', narration: true, requiresAgent: true }],
  ['gadget-trace-reel', 'แกะรอยอุปกรณ์', 'Everyday Gadget Sensor Trace', 'explainer',
    'ไล่อาการของอุปกรณ์จากภายนอกไปถึงเซ็นเซอร์และวงจร',
    'Trace everyday gadget behaviors from the outer shell right down to the hidden sensor', { runner: 'agent', narration: true, requiresAgent: true }],
  ['home-punchline-reel', 'ที่บ้านเขาว่า', 'Home Myth & Punchline Story', 'explainer',
    'เล่าเรื่องขำและเกร็ดใกล้ตัวในบ้านผ่านของสามชิ้นและประโยคหักมุม',
    'Witty household story using 3 illustrated objects leading into a crisp factual punchline', { runner: 'agent', narration: true, requiresAgent: true }],
  ['memory-paper-lab-reel', 'สมุดทดลองความจำ', 'Memory & Cognition Paper Lab', 'explainer',
    'สาธิตการทำงานของความจำด้วยบัตรคำและกราฟบนกระดาษ',
    'Notebook-style psychology demo using flashcards and live recall curves on textured paper', { runner: 'agent', narration: true, requiresAgent: true }],
  ['price-tag-math-reel', 'คิดก่อนจ่าย', 'Price-Tag Math & Pricing Tricks', 'explainer',
    'พลิกป้ายราคาและแถบสัดส่วนให้เห็นฐานคำนวณแต่ละรอบ',
    'Flip price tags and proportion bars to expose discount math, shrinkflation, and real unit costs', { runner: 'agent', narration: true, requiresAgent: true }],
  ['straight-face-reel', 'สาระเกือบจริง', 'Deadpan Single-Object Twist', 'explainer',
    'บรรยายจริงจังกับวัตถุชิ้นเดียวแล้วหักมุมสองครั้ง',
    'Deadpan documentary-style narration around one everyday object with two clever plot twists', { runner: 'agent', narration: true, requiresAgent: true }],
  ['bright-family-story-reel', 'บ้านนี้ลองดู', 'Family Parenting Comparison Story', 'explainer',
    'เปรียบเทียบสองวิธีชวนลูกเรียนรู้ผ่านภาพครอบครัวโทนสดใส',
    'Warm illustrated parenting & learning story comparing two everyday approaches side by side', { runner: 'agent', narration: true, requiresAgent: true }],
  ['decode-daily-reel', 'แกะรหัสใกล้ตัว', 'Decode Everyday Codes & Labels', 'explainer',
    'ซูมบาร์โค้ด สัญลักษณ์ และตัวเลขบนของใช้ ให้ลองทายก่อนเฉลย',
    'Zoom into hidden barcodes, labels, and numbers on everyday products with a guess-then-reveal beat', { runner: 'agent', narration: true, requiresAgent: true }],
  ['sunny-sketch-science-reel', 'สงสัยข้างโต๊ะ', 'Sunny Desk Science Sketch', 'explainer',
    'อธิบายวิทยาศาสตร์ใกล้ตัวด้วยภาพวาดเคลื่อนไหวบนโต๊ะ',
    'Bright hand-sketched science explainer answering everyday tabletop curiosities', { runner: 'agent', narration: true, requiresAgent: true }],
  ['count-along-reel', 'นับเลขไปด้วยกัน', 'Count Along Bilingual Lessons', 'explainer',
    'ฝึกนับเลขทีละภาษาจาก 0 ถึงหลักล้าน มีเสียงสลับภาษา บัตรคำ และโจทย์ลองอ่าน',
    'Interactive bilingual number lessons from 0 to 1,000,000 with alternating voice & flashcards', { runner: 'agent', narration: true, requiresAgent: true }],
  ['mental-math-tiles-reel', 'คณิตคิดเร็วช่องตัวเลข', 'Mental Math Number Tiles', 'explainer',
    'สอนคณิตคิดเร็วด้วยช่องตัวเลขแยกสี พร้อมโจทย์ให้คิดก่อนเฉลย',
    'Color-coded sliding number tiles teaching fast mental-math shortcuts with a timed challenge', { runner: 'agent', narration: true, requiresAgent: true }],
  ['precision-scale-blueprint-reel', 'สอนอ่านขีดสเกลบลูปรินต์', 'Precision Scale Blueprint Guide', 'explainer',
    'สอนอ่านสเกลเครื่องมือวัดแบบบลูปรินต์พร้อมภาพซูมขีดจริงและคำตอบที่ตรวจย้อนกลับได้',
    'Blueprint macro zoom guide teaching how to read vernier calipers and micrometers accurately', { runner: 'agent', narration: true, requiresAgent: true }],
  ['vocal-lipsync-reel', 'การ์ตูนลิปซิงก์', 'Vocal Anatomy Lip-Sync Reel', 'music',
    'ทำปากและกลไกร้องเพลงตัวการ์ตูนให้ตรงกับเสียงร้องที่คุณมีสิทธิ์ใช้',
    'Anatomical sagittal wireframe singing head synced to pitch, register, and vowel visemes', { runner: 'agent' }],
].map(([id, name, nameEn, category, description, descriptionEn, options]) => ({
  id, name, nameEn, category, description, descriptionEn, runner: 'thai', ...options,
}));

const references = JSON.parse(readFileSync(join(root, 'reference-skills.json'), 'utf8'));
const known = new Map([...entries, ...references].map((item) => [item.id, item]));
export const melodies = JSON.parse(readFileSync(join(skillsRoot, 'orbit-melody-reel/assets/demo-melodies.json'), 'utf8'))
  .map(({ id, title }) => ({ id, title }));

export const skills = readdirSync(skillsRoot, { withFileTypes: true })
  .filter((item) => item.isDirectory() && /^[a-z0-9-]+$/.test(item.name))
  .flatMap(({ name }) => {
    try {
      const source = readFileSync(join(skillsRoot, name, 'SKILL.md'), 'utf8');
      const entry = known.get(name);
      if (entry) return entry;
      const desc = source.match(/^description:\s+(.+)$/m)?.[1] || 'Read skill documentation';
      return { id: name, name, nameEn: name, runner: 'agent', category: 'art', description: desc, descriptionEn: desc };
    } catch (err) {
      if (err.code === 'ENOENT') return [];
      throw err;
    }
  })
  .sort((a, b) => Number(!['agent', 'guide'].includes(b.runner)) - Number(!['agent', 'guide'].includes(a.runner)) ||
    a.name.localeCompare(b.name, 'th'));

export const byId = new Map(skills.map((skill) => [skill.id, skill]));
export const providers = { codex: 'ChatGPT (Codex)', claude: 'Claude Code', gemini: 'Gemini' };
export const languages = { th: 'ไทย (TH)', en: 'English (EN)' };
export const palettes = {
  stardust: ['lavender', 'original', 'cyan', 'gold', 'emerald'],
  orbit: ['rose_gold', 'aurora_cyan', 'sunset_amber', 'violet_dream'],
};
export const instruments = ['felt_piano', 'concert_grand', 'dreamy_celesta', 'lofi_rhodes'];
