import references from './photo-references.cjs';
import production from './story-profiles.cjs';

export const defaultGeminiModel = 'gemini-flash-latest';
const visuals = ['orbit', 'grid', 'wave', 'layers', 'spark'];
const schema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    photoFile: { type: 'string' },
    scenes: {
      type: 'array', minItems: 3, maxItems: 5,
      items: {
        type: 'object',
        properties: { heading: { type: 'string' }, caption: { type: 'string' }, visual: { type: 'string', enum: visuals } },
        required: ['heading', 'caption', 'visual'],
      },
    },
  },
  required: ['title', 'scenes'],
};

export class GeminiApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function geminiContent({ key, model = defaultGeminiModel, prompt, outputSchema, signal }) {
  if (!/^gemini-[a-z0-9._-]{1,90}$/i.test(model)) throw new GeminiApiError('ชื่อโมเดล Gemini ไม่ถูกต้อง', 400);
  const generationConfig = { maxOutputTokens: outputSchema ? 3500 : 1024 };
  if (outputSchema) Object.assign(generationConfig, { responseMimeType: 'application/json', responseJsonSchema: outputSchema });
  const timeout = AbortSignal.timeout(outputSchema ? 90000 : 25000);
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig }),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    redirect: 'error',
  });
  if (!res.ok) throw new GeminiApiError(`Gemini API ตอบ HTTP ${res.status} ตรวจคีย์ โควตา หรือชื่อโมเดล`, res.status);
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.filter((part) => !part.thought).map((part) => part.text || '').join('').trim();
  if (!text) throw new GeminiApiError('Gemini API ไม่ส่งข้อความกลับมา', 502);
  return text;
}

function plain(value, max) {
  if (typeof value !== 'string' || !value.trim() || Array.from(value).length > max ||
      /[\p{Cc}\p{Cf}]/u.test(value) || /\b\d{1,2}:\d{2}\b/.test(value)) {
    throw new Error('ข้อความในสตอรีบอร์ดไม่ผ่านการตรวจ');
  }
  return value.trim();
}

export function validateStoryboard(raw) {
  const story = typeof raw === 'string' ? JSON.parse(raw) : raw;
  if (!Array.isArray(story?.scenes) || story.scenes.length < 3 || story.scenes.length > 5) {
    throw new Error('สตอรีบอร์ดต้องมี 3–5 ฉาก');
  }
  return {
    title: plain(story.title, 72),
    ...(typeof story.photoFile === 'string' && references.referenceTitle('', story.photoFile) ?
      { photoFile: references.referenceTitle('', story.photoFile) } : {}),
    scenes: story.scenes.map((scene) => {
      if (!visuals.includes(scene?.visual)) throw new Error('รูปแบบภาพในสตอรีบอร์ดไม่รองรับ');
      return { heading: plain(scene.heading, 63), caption: plain(scene.caption, 180), visual: scene.visual };
    }),
  };
}

export async function createStoryboard({ key, model, skill, brief, seconds, language = 'th', signal, allowReference = false }) {
  const langLine = language === 'en'
    ? 'Write ALL titles, headings, and narration captions in crisp, natural English.'
    : 'Write ALL titles, headings, and narration captions in natural neutral Thai (avoid ครับ/ค่ะ/คะ unless requested).';
  const prompt = [
    'Write a short original video storyboard using the user brief. Return JSON only.',
    `${langLine} Use 3 to 5 scenes with a hook, clear progression, and a takeaway.`,
    'Title at most 65 characters, heading at most 55, caption at most 150. Write captions as short sentences suitable for narration.',
    'Use a visual from the schema: orbit for circular motion, grid for pixels, wave for signals, layers for cross-sections, spark for abstract particles.',
    'Do not include a URL, a file path, code, a raw timestamp, or someone else’s branding. Avoid unverified claims.',
    allowReference && production.profiles[skill.id] ? 'If you know the exact Wikimedia Commons JPEG or PNG file title of an actual photograph relevant to the central subject, put only that title in photoFile. Omit it when uncertain. Do not invent a file or use diagrams as photos.' : '',
    production.profiles[skill.id] ? 'The first scene caption starts by speaking the title topic naturally in Thai before opening the first explanation.' : '',
    JSON.stringify({ skill: skill.name, style: skill.description, durationSeconds: seconds, brief }),
  ].filter(Boolean).join('\n');
  const result = await geminiContent({ key, model, prompt, outputSchema: schema, signal });
  return validateStoryboard(result);
}
