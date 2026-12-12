import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('.', import.meta.url));
export const skillsRoot = fileURLToPath(new URL('../.agents/skills/', import.meta.url));

const entries = [
  ['odd-color-challenge-reel', 'หาจุดสีต่าง 20 เลเวล', 'puzzle', 'สุ่มชุดสีและตำแหน่งคำตอบในตาราง 4×4 ถึง 9×9', { seeded: true }],
  ['still-bird-puzzle-reel', 'นกตัวไหนไม่ขยับ', 'puzzle', 'สังเกตนกที่อยู่นิ่ง แล้วตอบเป็นพิกัด', { seeded: true }],
  ['cup-shuffle-challenge-reel', 'สลับแก้วตามลูกบอล', 'puzzle', 'จำว่าแก้วใบไหนมีลูกบอล แล้วตามให้ทัน', { seeded: true }],
  ['thai-word-memory-reel', 'เกมจำคำภาษาไทย', 'puzzle', 'จำรายการคำศัพท์แล้วเลือกคำที่เคยเห็น', { seeded: true }],
  ['storage-read-comparison-reel', 'ฮาร์ดดิสก์กับเอสเอสดี', 'explainer', 'ภาพถ่ายไดรฟ์จริงและตัวอย่างอ่านข้อมูลต่อเนื่องกับแบบสุ่ม', { voiced: true }],
  ['moka-pixel-cutaway-reel', 'หม้อโมก้าภาพพิกเซล', 'explainer', 'ภาพถ่ายหม้อโมก้าและภาพตัดข้างแสดงแรงดัน', { voiced: true }],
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
