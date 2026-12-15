import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('.', import.meta.url));
export const skillsRoot = fileURLToPath(new URL('../.agents/skills/', import.meta.url));

const entries = [
  ['odd-color-challenge-reel', 'หาจุดสีต่าง 20 เลเวล', 'puzzle', 'สุ่มชุดสีและตำแหน่งคำตอบในตาราง 4×4 ถึง 9×9', { seeded: true }],
  ['still-bird-puzzle-reel', 'หาสิ่งที่ไม่ขยับในภาพสเก็ตช์', 'puzzle', 'เกมสังเกตสิ่งนิ่งในภาพสเก็ตช์ (นก แมว ปลา ใบไม้ ฯลฯ) แล้วตอบเป็นพิกัด', { seeded: true }],
  ['cup-shuffle-challenge-reel', 'สลับแก้วตามลูกบอล', 'puzzle', 'จำว่าแก้วใบไหนมีลูกบอล แล้วตามให้ทัน', { seeded: true }],
  ['thai-word-memory-reel', 'เกมจำคำภาษาไทย', 'puzzle', 'จำรายการคำศัพท์แล้วเลือกคำที่เคยเห็น', { seeded: true }],
  ['storage-read-comparison-reel', 'เปรียบเทียบเทคโนโลยีและฮาร์ดแวร์', 'explainer', 'เปรียบเทียบกลไกภายในสองเทคโนโลยีเคียงข้างกัน (HDD vs SSD, RAM, Wi-Fi ฯลฯ)', { voiced: true }],
  ['moka-pixel-cutaway-reel', 'ภาพพิกเซลตัดข้างเครื่องครัวและแรงดัน', 'explainer', 'อธิบายแรงดัน ไอน้ำ และการไหลในเครื่องครัวและเครื่องใช้ไฟฟ้า (หม้อโมก้า หม้อหุงข้าว กาต้มน้ำ ฯลฯ)', { voiced: true }],
  ['spatial-drum-challenge-reel', 'กลองรอบศีรษะ 9 ตำแหน่ง', 'music', 'ฟังผ่านหูฟังแล้วระบุตำแหน่งเสียงกลอง'],
  ['stardust-particle-image', 'แปลงภาพเป็นละอองดาว', 'art', 'ให้อนุภาคเคลื่อนตัวมาประกอบเป็นภาพของคุณ', { runner: 'stardust', input: 'image' }],
  ['orbit-melody-reel', 'วงโคจรทำนองเปียโน', 'music', 'วงแหวนเรืองแสงตามโน้ต ใช้ทำนองตัวอย่างหรือไฟล์ MIDI', { runner: 'orbit', input: 'optional-midi' }],
  ['piano-aurora-highway-reel', 'เปียโนทางช้างเผือก', 'music', 'ทางโน้ตแสงออโรราพร้อมแป้นเปียโนที่เล่นตาม MIDI', { runner: 'piano', input: 'midi' }],
  ['piano-neon-ped-reel', 'เปียโนนีออน', 'music', 'ภาพแป้นเปียโน นิ้วมือ และจังหวะแป้นเหยียบจาก MIDI', { runner: 'piano', input: 'midi' }],
  ['piano-sheet-virtuoso-reel', 'เปียโนพร้อมโน้ตเพลง', 'music', 'เลื่อนโน้ตห้าเส้นตามจังหวะพร้อมเสียงแกรนด์เปียโน', { runner: 'piano', input: 'midi' }],
  ['cinematic-3d-tech-story', 'เล่าเทคโนโลยี 3D และภาพถ่ายจริง', 'explainer', 'โมเดลสามมิติ ภาพถ่ายมีเครดิต และเสียงพากย์ตามเรื่อง', { runner: 'agent', narration: true, requiresAgent: true }],
  ['3d-tech-explainer-reel', 'อธิบายเทคโนโลยี 3D', 'explainer', 'เปิดชิ้นส่วนสามมิติแล้วอธิบายการทำงาน', { runner: 'agent', narration: true }],
  ['blueprint-story-explainer', 'เล่าเรื่องแบบพิมพ์เขียว', 'explainer', 'ใช้เส้นและภาพเขียนแบบเล่าเรื่องทีละฉาก', { runner: 'agent', narration: true }],
  ['cutaway-lab-reel', 'เปิดกลไกใกล้ตัว', 'explainer', 'ภาพตัดข้างพร้อมป้ายอธิบายชิ้นส่วน', { runner: 'agent', narration: true }],
  ['pixel-3d-mechanical-reel', 'กลไกสามมิติแบบพิกเซล', 'explainer', 'ภาพตัดข้างอุปกรณ์สไตล์พิกเซล', { runner: 'agent', narration: true }],
  ['tech-neon-breakdown-reel', 'แกะเทคโนโลยีแสงนีออน', 'explainer', 'ภาพเคลื่อนไหวอธิบายแนวคิดทางเทคนิค', { runner: 'agent', narration: true }],
  ['thai-geo-story-reel', 'เรื่องเล่าจังหวัดและท้องถิ่นไทย', 'explainer', 'เล่าที่มาของจังหวัด อำเภอ หรือตำบลด้วยแผนที่และเสียงพากย์', { runner: 'agent', narration: true }],
  ['business-payback-reel', 'ธุรกิจนี้คืนทุนเมื่อไหร่', 'explainer', 'เทียบเงินลงทุน ต้นทุน และกระแสเงินสดหลายกรณี พร้อมภาพและแหล่งอ้างอิง', { runner: 'agent', narration: true, requiresAgent: true }],
  ['diagram-story-reel', 'เล่าเรื่องด้วยแผนภาพ', 'explainer', 'เปิดแผนภาพบนพื้นกระดาษจุดทีละขั้นตามเสียงพากย์ไทย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['medical-pixel-explainer-reel', 'อธิบายการแพทย์แบบพิกเซล', 'explainer', 'อธิบายกายวิภาคและกลไกด้วยภาพตัดขวาง ป้ายชี้ และเสียงพากย์ไทย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['ranking-podium-reel', 'จัดอันดับด้วยแท่นสามมิติ', 'explainer', 'เปรียบเทียบตัวเลขที่ตรวจที่มาได้ ใช้หน่วยเดียวกัน พร้อมแท่นและแหล่งข้อมูลรายรายการ', { runner: 'agent', narration: true, requiresAgent: true }],
  ['night-shift-cartoon-reel', 'การ์ตูนสั้นเล่าเรื่อง', 'art', 'ภาพการ์ตูนแสงแบบภาพยนตร์ ตัวละครขยับ และซับไทย–อังกฤษตามจังหวะเล่า', { runner: 'agent', narration: true, requiresAgent: true }],
  ['thai-reference-reel', 'วิเคราะห์ Reel อ้างอิง', 'art', 'เก็บหลักฐานรายช็อตและตรวจภาพ โมชัน เสียง ฟอนต์ ภาษาไทย และการเล่าเรื่องด้วยเกณฑ์ 100 คะแนน', { runner: 'guide' }],
  ['ascii-code-art-reel', 'แอนิเมชันตัวอักษร ASCII', 'art', 'เปลี่ยนภาพหรือแนวคิดเป็นงานภาพเคลื่อนไหวจากตัวอักษร', { runner: 'agent' }],
  ['chibi-doodle-comedy-reel', 'การ์ตูนจิบิตลก', 'art', 'มุกสั้นผ่านตัวละครวาดมือแบบจิบิ', { runner: 'agent', narration: true }],
  ['cultural-cartoon-reel', 'การ์ตูนวัฒนธรรม', 'art', 'เล่าเรื่องด้วยภาพการ์ตูน ดนตรี และท่าทาง', { runner: 'agent' }],
  ['ink-neon-cinemagraph-reel', 'ภาพหมึกนีออนขยับได้', 'art', 'ภาพลายเส้นหมึกที่ขยับเฉพาะบางจุดแล้ววนซ้ำ', { runner: 'agent' }],
  ['live-code-cozy-reel', 'เขียนโค้ดสร้างฉาก', 'art', 'ภาพบรรยากาศอบอุ่นพร้อมหน้าจอโค้ดและภาพเคลื่อนไหว', { runner: 'agent' }],
  ['clay-cartoon-business-reel', 'การ์ตูนธุรกิจ 3D Claymorphism', 'explainer', 'เล่าเรื่องธุรกิจและกำไรต่อหน่วยด้วยการ์ตูน 2D ฉากหลัง Blender 3D เหรียญ 2.5D และเสียงพากย์ไทยไม่กระพริบ', { runner: 'agent', narration: true, requiresAgent: true }],
  ['thai-tax-explainer-reel', 'สิทธิคนไทย กฎหมายใกล้ตัว และภาษี', 'explainer', 'อธิบายภาษี ประกันสังคม แรงงาน บัตรทอง หนี้ บ้าน รถ ผู้บริโภค ครอบครัว และภัยออนไลน์ด้วยภาพเฉพาะหมวด', { runner: 'agent', narration: true, requiresAgent: true }],
  ['warm-health-guide-reel', 'ดูแลก่อนป่วย — สุขภาพและป้องกันโรค', 'explainer', 'คลิปสุขภาพโทนอบอุ่นพร้อมโมชันกราฟิกกายวิภาคเฉพาะเรื่องครบ 6 ช่วง เสียงพากย์ฟังสบาย 1.0x และแหล่งอ้างอิงการแพทย์', { runner: 'agent', narration: true, requiresAgent: true }],
  ['duo-vocab-myth-reel', 'คู่หูทายคำและคลายความเข้าใจผิด', 'explainer', 'ตัวละครจิบิ 2 ตัวบนพื้นพาสเทล ไล่เฉลยคำศัพท์ ภาษาถิ่น วัฒนธรรม หรือเรื่องที่มักเข้าใจผิดทีละข้อพร้อมพร็อพเฉพาะคำ', { runner: 'agent', narration: true, requiresAgent: true }],
  ['navy-mentor-guide-reel', 'โค้ชสติกเกอร์กระดานน้ำเงิน', 'explainer', 'คู่มืออาชีพเสริม ฟรีแลนซ์ การเงิน และกฎหมายใกล้ตัว สไตล์โค้ชสติกเกอร์บนกระดานน้ำเงินพร้อมพร็อพเฉพาะเรื่องทุกช่วง', { runner: 'agent', narration: true, requiresAgent: true }],
  ['ink-story-case-reel', 'ลายเส้นหมึกเจาะเบื้องหลังธุรกิจ', 'explainer', 'การ์ตูนลายเส้นหมึกบนกระดาษครีมวินเทจ เจาะเบื้องหลังแบรนด์ โมเดลธุรกิจ การตลาด และประวัติศาสตร์ใกล้ตัวพร้อมกราฟแว่นขยาย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['industrial-process-3d-reel', 'สารคดีกระบวนการผลิต 3D', 'explainer', 'เล่ากระบวนการผลิตและวัสดุ 3 มิติ ไล่จากวัตถุดิบถึงชิ้นงานจริงพร้อมภาพตัดและเสียงพากย์ไทย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['measurement-instrument-cutaway-reel', 'เครื่องมือวัดผ่านภาพตัด', 'explainer', 'อธิบายกลไกและการอ่านเครื่องมือวัดจากภาพตัด เช่น นาฬิกาวัด เวอร์เนียร์ ไมโครมิเตอร์', { runner: 'agent', narration: true, requiresAgent: true }],
  ['skin-ink-reel', 'ร่างกายเล่าได้', 'explainer', 'เล่าอาการใกล้ตัวด้วยลายเส้นและภาพขยายใต้ผิว', { runner: 'agent', narration: true, requiresAgent: true }],
  ['try-it-optics-reel', 'ลองกับตา', 'explainer', 'ให้ลองมองภาพนิ่ง แล้วเผยกลไกด้วยภาพตัดดวงตา', { runner: 'agent', narration: true, requiresAgent: true }],
  ['gadget-trace-reel', 'แกะรอยอุปกรณ์', 'explainer', 'ไล่อาการของอุปกรณ์จากภายนอกไปถึงเซ็นเซอร์', { runner: 'agent', narration: true, requiresAgent: true }],
  ['home-punchline-reel', 'ที่บ้านเขาว่า', 'explainer', 'เล่าเรื่องขำในบ้านผ่านของสามชิ้นและประโยคหักมุม', { runner: 'agent', narration: true, requiresAgent: true }],
  ['memory-paper-lab-reel', 'สมุดทดลองความจำ', 'explainer', 'สาธิตความจำด้วยบัตรคำและกราฟบนกระดาษ', { runner: 'agent', narration: true, requiresAgent: true }],
  ['price-tag-math-reel', 'คิดก่อนจ่าย', 'explainer', 'พลิกป้ายราคาและแถบสัดส่วนให้เห็นฐานคำนวณแต่ละรอบ', { runner: 'agent', narration: true, requiresAgent: true }],
  ['straight-face-reel', 'สาระเกือบจริง', 'explainer', 'บรรยายจริงจังกับวัตถุชิ้นเดียวแล้วหักมุมสองครั้ง', { runner: 'agent', narration: true, requiresAgent: true }],
  ['bright-family-story-reel', 'บ้านนี้ลองดู', 'explainer', 'เปรียบเทียบสองวิธีชวนลูกเรียนรู้ผ่านภาพครอบครัว', { runner: 'agent', narration: true, requiresAgent: true }],
  ['decode-daily-reel', 'แกะรหัสใกล้ตัว', 'explainer', 'ซูมบาร์โค้ดและตัวเลขบนของใช้ ให้ลองทายก่อนเฉลย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['sunny-sketch-science-reel', 'สงสัยข้างโต๊ะ', 'explainer', 'อธิบายวิทยาศาสตร์ใกล้ตัวด้วยภาพวาดเคลื่อนไหว', { runner: 'agent', narration: true, requiresAgent: true }],
  ['count-along-reel', 'นับเลขไปด้วยกัน', 'explainer', 'ฝึกนับเลขทีละภาษาจาก 0 ถึงหลักล้าน มีเสียงไทยสลับภาษาที่เรียน บัตรคำ และโจทย์ลองอ่าน 5,431', { runner: 'agent', narration: true, requiresAgent: true }],
  ['mental-math-tiles-reel', 'คณิตคิดเร็วช่องตัวเลข', 'explainer', 'สอนคณิตคิดเร็วด้วยช่องตัวเลขแยกสี พร้อมโจทย์ให้คิดก่อนเฉลยและเสียงพากย์ไทย', { runner: 'agent', narration: true, requiresAgent: true }],
  ['precision-scale-blueprint-reel', 'สอนอ่านขีดสเกลบลูปรินต์', 'explainer', 'สอนอ่านสเกลเครื่องมือวัดแบบบลูปรินต์พร้อมภาพซูมขีดจริงและคำตอบที่ตรวจย้อนกลับได้', { runner: 'agent', narration: true, requiresAgent: true }],
  ['vocal-lipsync-reel', 'การ์ตูนลิปซิงก์', 'music', 'ทำปากตัวการ์ตูนให้ตรงกับเสียงร้องที่คุณมีสิทธิ์ใช้', { runner: 'agent' }],
].map(([id, name, category, description, options]) => ({ id, name, category, description, runner: 'thai', ...options }));

const references = JSON.parse(readFileSync(join(root, 'reference-skills.json'), 'utf8'));
const known = new Map([...entries, ...references].map((item) => [item.id, item]));
export const melodies = JSON.parse(readFileSync(join(skillsRoot, 'orbit-melody-reel/assets/demo-melodies.json'), 'utf8'))
  .map(({ id, title }) => ({ id, title }));

export const skills = readdirSync(skillsRoot, { withFileTypes: true })
  .filter((item) => item.isDirectory() && /^[a-z0-9-]+$/.test(item.name))
  .flatMap(({ name }) => {
    try {
      const source = readFileSync(join(skillsRoot, name, 'SKILL.md'), 'utf8');
      return known.get(name) || {
        id: name, name, runner: 'agent', category: 'art',
        description: source.match(/^description:\s+(.+)$/m)?.[1] || 'อ่านรายละเอียดในคู่มือสกิล',
      };
    } catch (err) {
      if (err.code === 'ENOENT') return [];
      throw err;
    }
  })
  .sort((a, b) => Number(!['agent', 'guide'].includes(b.runner)) - Number(!['agent', 'guide'].includes(a.runner)) ||
    a.name.localeCompare(b.name, 'th'));

export const byId = new Map(skills.map((skill) => [skill.id, skill]));
export const providers = { codex: 'ChatGPT (Codex)', claude: 'Claude Code', gemini: 'Gemini' };
export const palettes = {
  stardust: ['lavender', 'original', 'cyan', 'gold', 'emerald'],
  orbit: ['rose_gold', 'aurora_cyan', 'sunset_amber', 'violet_dream'],
};
export const instruments = ['felt_piano', 'concert_grand', 'dreamy_celesta', 'lofi_rhodes'];
