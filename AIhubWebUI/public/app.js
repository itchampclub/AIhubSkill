const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const I18N = {
  th: {
    pageTitle: 'AIhubWebUI · สตูดิโอวิดีโอ 2 ภาษา',
    navStudio: 'สร้างคลิป',
    navHistory: 'คิวงาน',
    navSettings: 'ตั้งค่า',
    heroEyebrow: 'สตูดิโอวิดีโอ 2 ภาษา • ไทย / อังกฤษ',
    heroTitle: 'สร้างคลิปจากคลังสกิล',
    heroSubtitle: 'เลือกสกิลจากแกลเลอรีภาพตัวอย่าง เลือกภาษาคลิป TH หรือ EN แล้วเรนเดอร์ในเครื่องหรือให้ผู้ช่วย AI สร้างตามโจทย์',
    catalogHeading: 'คลังสกิล',
    searchLabel: 'ค้นหาสกิล',
    searchPlaceholder: 'ค้นหาสกิล (ไทย / EN)…',
    emptyCatalog: 'ไม่พบสกิลที่ตรงกับคำค้น',
    backToCatalog: '← กลับไปที่คลังสกิล',
    chooseSkill: 'เลือกสกิล',
    modeQuick: 'ใช้งานด่วน',
    modeAdvanced: 'ตั้งค่าเพิ่ม',
    renderButton: 'สร้างคลิป',
    historyHeading: 'คิวงาน',
    historySubtitle: 'ดูสถานะ เปิดดูตัวอย่าง หรือดาวน์โหลดไฟล์ MP4 ที่เสร็จแล้ว',
    refreshJobs: 'รีเฟรช',
    emptyJobs: 'ยังไม่มีงานสร้างคลิป',
    settingsHeading: 'ตั้งค่า',
    settingsSubtitle: 'ตั้งค่าบัญชีผู้ช่วย AI เครื่องมือ และค่าเริ่มต้นสำหรับเครื่องนี้',
    servicesHeading: 'บริการและการเรนเดอร์',
    labelGeminiKey: 'Gemini API Key',
    phGeminiKey: 'กรอกคีย์สำหรับ Gemini และเสียงพากย์',
    labelRemoveKey: 'ลบคีย์ที่บันทึกในเว็บ',
    labelDefaultProvider: 'ผู้ช่วย AI เริ่มต้น',
    providerHint: 'ตั้งค่าและทดสอบบัญชีในหัวข้อเชื่อมผู้ช่วย AI',
    labelDefaultWatermark: 'ลายน้ำเริ่มต้น',
    phWatermark: '@ชื่อช่องของคุณ (เว้นว่างได้)',
    labelThaiFont: 'ฟอนต์สำหรับเทมเพลตไทย',
    phThaiFont: 'Noto Sans Thai หรือ Thonburi',
    labelSoundfont: 'ไฟล์เสียงเปียโน (.sf2)',
    labelPython: 'พาธ Python',
    phPython: 'ใช้ Python จาก npm run setup',
    saveSettings: 'บันทึกการตั้งค่า',
    connectProvidersHeading: 'เชื่อมผู้ช่วย AI',
    connectProvidersDesc: 'ติดตั้งและเข้าบัญชีใน Terminal ของเครื่องที่รันเว็บ แล้วกดทดสอบการเชื่อมต่อ',
    localToolsHeading: 'เครื่องมือในเครื่อง',
    localToolsDesc: 'ตรวจโปรแกรมที่ใช้เรนเดอร์และเรียกผู้ช่วย AI',
    checkTools: 'ตรวจการติดตั้ง',
    footerNote: 'ไฟล์งานและคีย์ทั้งหมดเก็บอยู่ในเครื่องของคุณ',
    categories: { all: 'ทั้งหมด', explainer: 'อธิบายเรื่อง', puzzle: 'เกมและแบบฝึก', music: 'เพลงและเสียง', art: 'ภาพและแอนิเมชัน' },
    kinds: { guide: 'เปิดคู่มือ', agent: 'ใช้ผู้ช่วย AI', direct: 'เรนเดอร์ในเครื่อง' },
    statuses: { queued: 'รอคิว', running: 'กำลังสร้าง', done: 'เสร็จแล้ว', failed: 'ไม่สำเร็จ', canceled: 'ยกเลิก', interrupted: 'หยุดระหว่างงาน' },
    palettes: {
      lavender: 'ลาเวนเดอร์', original: 'สีเดิมของภาพ', cyan: 'ฟ้า', gold: 'ทอง', emerald: 'เขียว',
      rose_gold: 'โรสโกลด์', aurora_cyan: 'ออโรราสีฟ้า', sunset_amber: 'อำพันยามเย็น', violet_dream: 'ม่วง',
    },
    instruments: { felt_piano: 'เปียโนเสียงนุ่ม', concert_grand: 'แกรนด์เปียโน', dreamy_celesta: 'เซเลสตา', lofi_rhodes: 'เปียโนไฟฟ้าโลไฟ' },
    skillCountAll: (n) => `${n} สกิล • รองรับ TH / EN`,
    skillCountFiltered: (v, t) => `แสดง ${v} จาก ${t} สกิล`,
    outputLangLabel: 'ภาษาของคลิป (Output Language)',
    outputLangTh: '🇹🇭 ภาษาไทย (TH)',
    outputLangEn: '🇬🇧 English (EN)',
    promptLabel: 'โจทย์คลิป',
    promptPlaceholderTh: 'เช่น ทำคลิปเปรียบเทียบด้วยภาพจริง 4 คู่เมนูกาแฟยอดฮิต พากย์ไทยเข้าใจง่าย',
    promptPlaceholderEn: 'e.g. Create an English real-photo comparison Reel of 4 lookalike animals',
    providerLabel: 'ผู้ช่วย AI',
    fileImage: 'ไฟล์รูป',
    fileMidi: 'ไฟล์ MIDI',
    fileAttach: 'ไฟล์ประกอบ (ถ้ามี)',
    melodyLabel: 'ทำนองตัวอย่าง',
    melodyHint: 'ถ้าแนบ MIDI ระบบจะเล่นทำนองจากไฟล์นั้น',
    seedLabel: 'ค่า Seed สำหรับสุ่มซ้ำ',
    seedPlaceholder: 'สุ่มใหม่ทุกครั้ง',
    silentLabel: 'ทำคลิปแบบไม่ใช้เสียงพากย์',
    aspectLabel: 'สัดส่วนภาพ',
    aspect916: 'แนวตั้ง 9:16',
    aspect169: 'แนวนอน 16:9',
    aspect11: 'สี่เหลี่ยม 1:1',
    paletteLabel: 'ชุดสี',
    durationPiano: 'ช่วงเล่นเพลง (วินาที)',
    durationLabel: 'ความยาว (วินาที)',
    durationPlaceholder: 'ตามสกิล',
    fpsLabel: 'เฟรมต่อวินาที',
    titleLabel: 'ชื่อคลิป',
    startLabel: 'เริ่มจากวินาทีที่',
    instrumentLabel: 'เครื่องดนตรี',
    modelLabel: 'ชื่อโมเดล',
    modelPlaceholder: 'ใช้ค่าเริ่มต้นของผู้ช่วย AI',
    geminiRouteLabel: 'วิธีใช้ Gemini',
    routeAuto: 'เลือกอัตโนมัติ',
    routeStoryboard: 'สตอรีบอร์ดและแอนิเมชันในตัว',
    routeCli: 'ใช้เทมเพลตผ่าน Gemini CLI',
    storyboardVoiceLabel: 'ใส่เสียงพากย์ในสตอรีบอร์ด Gemini',
    networkLabel: 'ให้ผู้ช่วยใช้แหล่งข้อมูลภายนอกและเรียกเสียงพากย์',
    privacyHint: 'โจทย์และไฟล์ที่ผู้ช่วยอ่านอาจถูกส่งไปยังบริการ AI ที่เลือก',
    watermarkModeLabel: 'ลายน้ำ',
    wmDefault: 'ใช้จากหน้าตั้งค่า',
    wmCustom: 'ตั้งสำหรับคลิปนี้',
    wmOff: 'ไม่ใส่ลายน้ำ',
    watermarkTextLabel: 'ข้อความลายน้ำ',
    hintVoiceA: 'คลิปพร้อมเสียงพากย์ต้องใช้ ',
    hintVoiceB: ' หรือเลือกทำคลิปแบบไม่ใช้เสียงพากย์ใน “ตั้งค่าเพิ่ม”',
    hintSoundfontA: 'สกิลเปียโนต้องใช้ ',
    hintSoundfontBtn: 'ไฟล์ SoundFont (.sf2)',
    hintGemini: 'Gemini ใช้แอนิเมชันสตอรีบอร์ดในตัวเมื่อมี API Key และไม่ได้แนบไฟล์ งานที่แนบไฟล์ใช้ Gemini CLI',
    errMaxFiles: 'แนบไฟล์ได้สูงสุด 4 ไฟล์',
    errFileSize: 'ไฟล์แต่ละไฟล์ต้องไม่เกิน 40 MB',
    errNetwork: 'ติดต่อเว็บไม่สำเร็จ',
    submitting: 'กำลังส่งงาน…',
    saved: 'บันทึกแล้ว',
    keyStored: 'บันทึกคีย์ไว้แล้ว เว้นว่างเพื่อใช้คีย์เดิม',
    keyEnv: 'กำลังใช้คีย์จากสภาพแวดล้อมของเครื่อง',
    keyEmpty: 'ใช้คีย์เดียวกันสำหรับสั่งงาน Gemini และสร้างเสียงพากย์',
    checking: 'กำลังตรวจ…',
    found: 'พบ',
    missing: 'ยังไม่พบ',
    noPython: 'ยังไม่พบ Python',
    missingPkgs: (list) => `แพ็กเกจที่ยังขาด · ${list}`,
    pkgsReady: 'แพ็กเกจ Python พร้อม',
    providerDocs: 'คู่มือผู้ให้บริการ',
    testConnection: 'ทดสอบการเชื่อมต่อ',
    testingConnection: 'กำลังส่งข้อความทดสอบ…',
    providerMsg: {
      ready: 'เชื่อมต่อได้ ผู้ช่วยตอบกลับแล้ว',
      missing: 'ยังไม่พบโปรแกรมในเครื่องที่รันเว็บ',
      auth: 'ยืนยันบัญชีหรือคีย์ไม่ได้ ตรวจวิธีเข้าสู่ระบบด้านบน',
      quota: 'ถึงขีดจำกัดของบัญชีหรือคีย์',
      runtime: 'โปรแกรมหรือ sandbox เริ่มทำงานไม่ได้ ตรวจการติดตั้งใน Terminal',
      timeout: 'ผู้ช่วยตอบเกินเวลาที่กำหนด ลองอีกครั้ง',
      failed: 'ผู้ช่วยไม่ตอบตามที่คาดไว้ ตรวจการตั้งค่าใน Terminal',
    },
    providerHelp: {
      codex: ['npm install -g @openai/codex', 'codex login', 'เลือกเข้าสู่ระบบด้วยบัญชี ChatGPT'],
      claude: ['ติดตั้ง Claude Code ตามคู่มือ', 'claude auth login', 'เข้าสู่ระบบบัญชี Claude ของคุณ'],
      gemini: ['Gemini API Key', 'Gemini CLI (เสริม)', 'บันทึกคีย์ในหน้านี้เพื่อสร้างสตอรีบอร์ด ใช้ Gemini CLI หากต้องแนบไฟล์หรือใช้เทมเพลตเฉพาะ'],
    },
    secondsUnit: 'วินาที',
    watchVideo: 'ดูวิดีโอ',
    hideVideo: 'ซ่อนวิดีโอ',
    downloadMp4: 'ดาวน์โหลด MP4',
    cancel: 'ยกเลิก',
    viewLog: 'ดูบันทึกงาน',
    noLog: 'ไม่มีบันทึกเพิ่มเติม',
  },
  en: {
    pageTitle: 'AIhubWebUI · Bilingual Video Studio',
    navStudio: 'Create',
    navHistory: 'Queue',
    navSettings: 'Settings',
    heroEyebrow: 'Bilingual Video Studio • Thai & English',
    heroTitle: 'Create Videos from Skills',
    heroSubtitle: 'Browse visual skill previews, choose Thai (TH) or English (EN) output, and render locally or with your AI assistant.',
    catalogHeading: 'Skill Library',
    searchLabel: 'Search skills',
    searchPlaceholder: 'Search skills (EN / TH)…',
    emptyCatalog: 'No skills match your search.',
    backToCatalog: '← Back to skill library',
    chooseSkill: 'Choose a skill',
    modeQuick: 'Quick',
    modeAdvanced: 'Advanced',
    renderButton: 'Generate Video',
    historyHeading: 'Render Queue',
    historySubtitle: 'Track progress, preview completed clips, or download MP4 files.',
    refreshJobs: 'Refresh',
    emptyJobs: 'No video jobs yet.',
    settingsHeading: 'Settings',
    settingsSubtitle: 'Configure AI providers, local rendering tools, and defaults for this machine.',
    servicesHeading: 'Services & Rendering',
    labelGeminiKey: 'Gemini API Key',
    phGeminiKey: 'API key for Gemini & TTS voiceover',
    labelRemoveKey: 'Remove stored key',
    labelDefaultProvider: 'Default AI Provider',
    providerHint: 'Verify your account under Connect AI Providers on the right.',
    labelDefaultWatermark: 'Default Watermark',
    phWatermark: '@yourhandle (optional)',
    labelThaiFont: 'Thai Template Font',
    phThaiFont: 'Noto Sans Thai or Thonburi',
    labelSoundfont: 'Piano SoundFont (.sf2)',
    labelPython: 'Python Path',
    phPython: 'Uses Python from npm run setup',
    saveSettings: 'Save Settings',
    connectProvidersHeading: 'Connect AI Providers',
    connectProvidersDesc: 'Install and sign in via Terminal on this machine, then run a quick connection check.',
    localToolsHeading: 'Local Tools',
    localToolsDesc: 'Check FFmpeg, Python, and rendering tools installed on this machine.',
    checkTools: 'Check Installation',
    footerNote: 'All jobs, outputs, and keys stay locally on your computer.',
    categories: { all: 'All', explainer: 'Explainer', puzzle: 'Puzzles', music: 'Music & Audio', art: 'Art & Animation' },
    kinds: { guide: 'Guide', agent: 'AI Studio', direct: 'Instant Render' },
    statuses: { queued: 'Queued', running: 'Rendering', done: 'Ready', failed: 'Failed', canceled: 'Canceled', interrupted: 'Interrupted' },
    palettes: {
      lavender: 'Lavender', original: 'Original Colors', cyan: 'Cyan', gold: 'Gold', emerald: 'Emerald',
      rose_gold: 'Rose Gold', aurora_cyan: 'Aurora Cyan', sunset_amber: 'Sunset Amber', violet_dream: 'Violet Dream',
    },
    instruments: { felt_piano: 'Warm Felt Piano', concert_grand: 'Concert Grand', dreamy_celesta: 'Dreamy Celesta', lofi_rhodes: 'Lo-Fi Rhodes' },
    skillCountAll: (n) => `${n} skills • TH / EN supported`,
    skillCountFiltered: (v, t) => `Showing ${v} of ${t} skills`,
    outputLangLabel: 'Video Output Language',
    outputLangTh: '🇹🇭 ไทย (TH)',
    outputLangEn: '🇬🇧 English (EN)',
    promptLabel: 'Video Topic / Prompt',
    promptPlaceholderTh: 'e.g. ทำคลิปเปรียบเทียบภาพจริง 4 คู่เมนูกาแฟยอดฮิต พากย์ไทยเข้าใจง่าย',
    promptPlaceholderEn: 'e.g. Create an English real-photo comparison Reel of 4 lookalike animals',
    providerLabel: 'AI Provider',
    fileImage: 'Image File',
    fileMidi: 'MIDI File',
    fileAttach: 'Attachments (optional)',
    melodyLabel: 'Built-in Melody',
    melodyHint: 'Uploading a MIDI file overrides the built-in melody.',
    seedLabel: 'Random Seed',
    seedPlaceholder: 'Random every render',
    silentLabel: 'Render without voiceover (silent)',
    aspectLabel: 'Aspect Ratio',
    aspect916: 'Vertical 9:16',
    aspect169: 'Widescreen 16:9',
    aspect11: 'Square 1:1',
    paletteLabel: 'Color Palette',
    durationPiano: 'Playback Length (sec)',
    durationLabel: 'Duration (sec)',
    durationPlaceholder: 'Skill default',
    fpsLabel: 'Frame Rate (FPS)',
    titleLabel: 'Video Title',
    startLabel: 'Start Offset (sec)',
    instrumentLabel: 'Instrument',
    modelLabel: 'Model Override',
    modelPlaceholder: 'Provider default',
    geminiRouteLabel: 'Gemini Mode',
    routeAuto: 'Auto',
    routeStoryboard: 'Built-in Storyboard Animator',
    routeCli: 'Skill Templates via Gemini CLI',
    storyboardVoiceLabel: 'Enable Gemini TTS voiceover in storyboard',
    networkLabel: 'Allow external data lookup & Gemini TTS voiceover',
    privacyHint: 'Your prompt and attached files are sent to the selected AI provider.',
    watermarkModeLabel: 'Watermark',
    wmDefault: 'Use Settings Default',
    wmCustom: 'Custom for This Video',
    wmOff: 'No Watermark',
    watermarkTextLabel: 'Watermark Text',
    hintVoiceA: 'Narrated clips need a ',
    hintVoiceB: ' or enable silent mode under Advanced.',
    hintSoundfontA: 'Piano skills require a ',
    hintSoundfontBtn: 'SoundFont (.sf2) file',
    hintGemini: 'Gemini uses the built-in storyboard animator when an API key is set with no attachments; attachments use Gemini CLI.',
    errMaxFiles: 'You can attach at most 4 files.',
    errFileSize: 'Each file must be 40 MB or smaller.',
    errNetwork: 'Could not reach AIhubWebUI.',
    submitting: 'Queuing job…',
    saved: 'Settings saved.',
    keyStored: 'Key stored locally. Leave blank to keep the current key.',
    keyEnv: 'Using GEMINI_API_KEY from environment.',
    keyEmpty: 'Used for Gemini storyboard generation and Gemini 2.5 Flash TTS voiceover.',
    checking: 'Checking…',
    found: 'Found',
    missing: 'Missing',
    noPython: 'Python not found',
    missingPkgs: (list) => `Missing packages · ${list}`,
    pkgsReady: 'Python packages ready',
    providerDocs: 'Provider Docs',
    testConnection: 'Test Connection',
    testingConnection: 'Testing connection…',
    providerMsg: {
      ready: 'Connected — provider responded.',
      missing: 'CLI not found on this machine.',
      auth: 'Authentication failed — check sign-in steps above.',
      quota: 'Account or API key quota reached.',
      runtime: 'CLI or sandbox failed to start — check Terminal setup.',
      timeout: 'Provider timed out — please try again.',
      failed: 'Unexpected provider response — check Terminal configuration.',
    },
    providerHelp: {
      codex: ['npm install -g @openai/codex', 'codex login', 'Sign in with your ChatGPT account'],
      claude: ['Install Claude Code CLI', 'claude auth login', 'Sign in with your Claude account'],
      gemini: ['Gemini API Key', 'Gemini CLI (optional)', 'Save a key here for storyboard mode, or install Gemini CLI for full skill templates & attachments'],
    },
    secondsUnit: 'sec',
    watchVideo: 'Preview',
    hideVideo: 'Hide Video',
    downloadMp4: 'Download MP4',
    cancel: 'Cancel',
    viewLog: 'View Log',
    noLog: 'No additional log output.',
  },
};

const savedLang = (() => {
  try { return localStorage.getItem('aihub.uiLang') === 'en' ? 'en' : 'th'; } catch { return 'th'; }
})();

const state = {
  uiLang: savedLang,
  outputLang: savedLang,
  catalog: null,
  settings: null,
  selected: null,
  category: 'all',
  mode: 'quick',
  page: 'studio',
  signature: '',
  busy: false,
};

const t = () => I18N[state.uiLang];
const skillName = (s) => (state.uiLang === 'en' && s.nameEn ? s.nameEn : s.name);
const skillDesc = (s) => (state.uiLang === 'en' && s.descriptionEn ? s.descriptionEn : s.description);

function formatNumber(n) {
  return new Intl.NumberFormat(state.uiLang === 'en' ? 'en-US' : 'th-TH', { maximumFractionDigits: 1 }).format(n);
}
function formatDate(d) {
  return new Intl.DateTimeFormat(state.uiLang === 'en' ? 'en-US' : 'th-TH', { dateStyle: 'short', timeStyle: 'short' }).format(d);
}

function el(tag, { text, className, ...properties } = {}, children = []) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  for (const [name, value] of Object.entries(properties)) {
    if (name.includes('-')) node.setAttribute(name, value);
    else node[name] = value;
  }
  node.append(...children);
  return node;
}

function button(text, action, className = 'secondary', properties = {}) {
  const node = el('button', { text, className, type: 'button', ...properties });
  node.addEventListener('click', action);
  return node;
}

async function api(path, { method = 'GET', body } = {}) {
  const headers = {};
  if (method === 'POST') headers['X-AIHub'] = '1';
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const response = await fetch(path, { method, body, headers });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || t().errNetwork);
  return data;
}

function status(node, message, error = false) {
  node.textContent = message;
  node.classList.toggle('error', error);
}

function applyUiLanguage() {
  const dict = t();
  document.documentElement.lang = state.uiLang;
  document.title = dict.pageTitle;
  for (const btn of $$('[data-ui-lang]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.uiLang === state.uiLang));
  }
  for (const node of $$('[data-i18n]')) {
    const key = node.dataset.i18n;
    if (typeof dict[key] === 'string') node.textContent = dict[key];
  }
  $('#search').placeholder = dict.searchPlaceholder;
  $('#gemini-key').placeholder = dict.phGeminiKey;
  $('#settings-form').elements.watermark.placeholder = dict.phWatermark;
  $('#settings-form').elements.thaiFont.placeholder = dict.phThaiFont;
  if (state.settings) applySettings(state.settings);
  if (state.catalog) {
    renderFilters();
    showCatalog();
    setupProviders(state.catalog.providers);
    if (state.selected) choose(state.selected);
  }
  state.signature = '';
  if (state.page === 'history') void loadJobs(false);
}

for (const btn of $$('[data-ui-lang]')) {
  btn.addEventListener('click', () => {
    state.uiLang = btn.dataset.uiLang;
    state.outputLang = state.uiLang;
    try { localStorage.setItem('aihub.uiLang', state.uiLang); } catch {}
    applyUiLanguage();
  });
}

function changePage(page) {
  state.page = page;
  for (const id of ['studio', 'history', 'settings']) $(`#${id}`).hidden = id !== page;
  for (const item of $$('nav button')) {
    if (item.dataset.page === page) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  $('.hero').hidden = page !== 'studio';
  window.scrollTo({ top: 0 });
  if (page === 'history') void loadJobs(true);
  if (page === 'settings') void loadSettings();
}
for (const item of $$('nav button')) item.addEventListener('click', () => changePage(item.dataset.page));

function renderFilters() {
  const target = $('#filters');
  const dict = t();
  const counts = { all: state.catalog.skills.length };
  for (const s of state.catalog.skills) counts[s.category] = (counts[s.category] || 0) + 1;
  target.replaceChildren(...Object.entries(dict.categories).map(([id, label]) =>
    button(`${label} (${counts[id] || 0})`, (event) => {
      state.category = id;
      for (const item of target.children) item.setAttribute('aria-pressed', String(item === event.currentTarget));
      showCatalog();
    }, '', { 'aria-pressed': String(state.category === id) })));
}

function showCatalog() {
  const dict = t();
  const search = $('#search').value.trim().toLowerCase();
  const visible = state.catalog.skills.filter((skill) => {
    const haystack = `${skill.id} ${skill.name} ${skill.nameEn || ''} ${skill.description} ${skill.descriptionEn || ''}`.toLowerCase();
    return (state.category === 'all' || state.category === skill.category) && haystack.includes(search);
  });
  $('#skill-count').textContent = visible.length === state.catalog.skills.length
    ? dict.skillCountAll(visible.length)
    : dict.skillCountFiltered(visible.length, state.catalog.skills.length);
  $('#empty').hidden = visible.length > 0;
  $('#cards').replaceChildren(...visible.map((skill) => {
    const guide = skill.runner === 'guide';
    const kindKey = guide ? 'guide' : skill.runner === 'agent' ? 'agent' : 'direct';
    const card = guide ? el('a', {
      className: 'skill-card',
      href: `https://github.com/itchampclub/AIhubSkill/blob/main/.agents/skills/${skill.id}/SKILL.md`,
      target: '_blank',
      rel: 'noopener noreferrer',
    }) : button('', () => {
      if (state.selected?.id !== skill.id) choose(skill);
      if (window.innerWidth <= 820) {
        $('#job-form').scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
      $('#chosen').focus({ preventScroll: true });
    }, 'skill-card', { 'aria-pressed': String(state.selected?.id === skill.id) });
    card.dataset.skill = skill.id;
    const thumb = el('img', {
      className: 'skill-thumb',
      src: `/previews/${skill.id}.jpg`,
      alt: skillName(skill),
      loading: 'lazy',
    });
    card.append(
      thumb,
      el('span', { className: 'skill-body' }, [
        el('span', { text: skillName(skill), className: 'skill-name' }),
        el('span', { text: skillDesc(skill), className: 'skill-summary' }),
        el('span', { text: dict.kinds[kindKey], className: `skill-kind ${kindKey}` }),
      ]),
    );
    return card;
  }));
}
$('#search').addEventListener('input', () => { if (state.catalog) showCatalog(); });
$('#back-to-catalog').addEventListener('click', () => {
  const card = $$('#cards .skill-card').find((item) => item.dataset.skill === state.selected?.id);
  const target = card || $('#search');
  target.scrollIntoView({ block: 'center', behavior: 'smooth' });
  target.focus({ preventScroll: true });
});

function labeled(label, input) {
  return el('label', {}, [document.createTextNode(label), input]);
}

function select(name, choices, value) {
  const node = el('select', { name });
  for (const [key, label] of choices) node.append(el('option', { value: key, text: label }));
  if (value !== undefined) node.value = value;
  return node;
}

function field(label, name, properties = {}) {
  return labeled(label, el('input', { type: 'text', name, ...properties }));
}

function toggle(label, name) {
  return el('label', { className: 'check' }, [el('input', { type: 'checkbox', name }), document.createTextNode(label)]);
}

function choose(skill) {
  const dict = t();
  const prevPrompt = $('#job-form').elements.prompt?.value || '';
  state.selected = skill;
  for (const card of $$('#cards .skill-card')) card.setAttribute('aria-pressed', String(card.dataset.skill === skill.id));
  const thumb = $('#chosen-thumb');
  thumb.src = `/previews/${skill.id}.jpg`;
  thumb.alt = skillName(skill);
  thumb.hidden = false;
  const kindKey = skill.runner === 'guide' ? 'guide' : skill.runner === 'agent' ? 'agent' : 'direct';
  const badge = $('#chosen-badge');
  badge.textContent = dict.kinds[kindKey];
  badge.className = `skill-kind ${kindKey}`;
  $('#chosen').textContent = skillName(skill);
  $('#chosen-description').textContent = skillDesc(skill);
  status($('#job-message'), '');
  const target = $('#job-fields');
  target.replaceChildren();
  const { runner } = skill;

  if (runner === 'agent' || skill.voiced) {
    const langHidden = el('input', { type: 'hidden', name: 'language', value: state.outputLang });
    const pillRow = el('div', { className: 'output-lang-pills', role: 'group', 'aria-label': dict.outputLangLabel });
    const updateLangPills = (lang) => {
      state.outputLang = lang;
      langHidden.value = lang;
      for (const b of pillRow.children) b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
      const ta = $('#job-form').elements.prompt;
      if (ta) ta.placeholder = lang === 'en' ? dict.promptPlaceholderEn : dict.promptPlaceholderTh;
    };
    pillRow.append(
      button(dict.outputLangTh, () => updateLangPills('th'), '', { 'aria-pressed': String(state.outputLang === 'th'), 'data-lang': 'th' }),
      button(dict.outputLangEn, () => updateLangPills('en'), '', { 'aria-pressed': String(state.outputLang === 'en'), 'data-lang': 'en' }),
    );
    target.append(el('div', { className: 'output-lang-group' }, [
      el('span', { className: 'output-lang-label', text: dict.outputLangLabel }),
      pillRow,
      langHidden,
    ]));
  }

  if (runner === 'agent') {
    const ta = el('textarea', {
      name: 'prompt', required: true, maxLength: 6000, value: prevPrompt,
      placeholder: state.outputLang === 'en' ? dict.promptPlaceholderEn : dict.promptPlaceholderTh,
    });
    target.append(labeled(dict.promptLabel, ta));
    const provider = select('provider', Object.entries(state.catalog.providers), state.settings.provider);
    target.append(labeled(dict.providerLabel, provider));
    provider.addEventListener('change', updateMode);
  }
  if (skill.input || runner === 'agent') {
    const image = skill.input === 'image';
    const midi = skill.input?.includes('midi');
    target.append(labeled(image ? dict.fileImage : midi ? dict.fileMidi : dict.fileAttach, el('input', {
      type: 'file', name: 'media', required: image || skill.input === 'midi', multiple: runner === 'agent',
      accept: image ? '.png,.jpg,.jpeg,.webp' : midi ? '.mid,.midi' : '.png,.jpg,.jpeg,.webp,.mid,.midi,.mp3,.wav,.m4a,.flac,.mp4,.webm,.mov',
    })));
  }
  if (runner === 'orbit') {
    target.append(labeled(dict.melodyLabel, select('melody', state.catalog.melodies.map((item) => [item.id, item.title]), 'demo')));
    target.append(el('p', { text: dict.melodyHint, className: 'hint' }));
  }
  if (skill.seeded) advanced(target, field(dict.seedLabel, 'seed', { type: 'number', min: '0', max: '9007199254740991', placeholder: dict.seedPlaceholder }));
  if (skill.voiced) advanced(target, toggle(dict.silentLabel, 'silent'));
  if (['stardust', 'agent'].includes(runner)) {
    const formats = [['9:16', dict.aspect916], ['16:9', dict.aspect169]];
    if (runner === 'agent') formats.push(['1:1', dict.aspect11]);
    advanced(target, labeled(dict.aspectLabel, select('aspect', formats)));
  }
  if (state.catalog.palettes[runner]) {
    const choices = state.catalog.palettes[runner].map((name) => [name, dict.palettes[name] || name]);
    advanced(target, labeled(dict.paletteLabel, select('palette', choices)));
  }
  if (['stardust', 'agent', 'piano'].includes(runner)) {
    const [min, max, fallback] = { stardust: [3, 40, 13], piano: [2, 90, 30], agent: [5, 180, ''] }[runner];
    const label = runner === 'piano' ? dict.durationPiano : dict.durationLabel;
    advanced(target, field(label, 'duration', { type: 'number', min: String(min), max: String(max), value: String(fallback), placeholder: dict.durationPlaceholder }));
  }
  if (runner === 'stardust' || runner === 'orbit') {
    const choices = (runner === 'orbit' ? [30, 60] : [24, 30, 60]).map((num) => [String(num), String(num)]);
    advanced(target, labeled(dict.fpsLabel, select('fps', choices, runner === 'orbit' ? '60' : '30')));
  }
  if (runner === 'orbit' || runner === 'piano') advanced(target, field(dict.titleLabel, 'title', { maxLength: 60 }));
  if (runner === 'piano') advanced(target, field(dict.startLabel, 'start', { type: 'number', min: '0', max: '3600', step: '.1', value: '0' }));
  if (runner === 'orbit') {
    advanced(target, labeled(dict.instrumentLabel, select('instrument', state.catalog.instruments.map((name) => [name, dict.instruments[name] || name]))));
  }
  if (runner === 'agent') {
    advanced(target, field(dict.modelLabel, 'model', { maxLength: 100, placeholder: dict.modelPlaceholder }));
    const route = select('geminiRoute', [
      ['auto', dict.routeAuto], ...(skill.requiresAgent ? [] : [['storyboard', dict.routeStoryboard]]), ['cli', dict.routeCli],
    ]);
    advanced(target, labeled(dict.geminiRouteLabel, route));
    route.addEventListener('change', updateMode);
    const voice = toggle(dict.storyboardVoiceLabel, 'storyboardVoice');
    voice.querySelector('input').checked = Boolean(skill.narration);
    advanced(target, voice);
    const network = toggle(dict.networkLabel, 'network');
    network.querySelector('input').checked = Boolean(skill.narration && state.settings.geminiKeyConfigured);
    advanced(target, network);
    target.append(el('p', { text: dict.privacyHint, className: 'hint' }));
  }
  const mode = select('watermarkMode', [['default', dict.wmDefault], ['custom', dict.wmCustom], ['off', dict.wmOff]]);
  advanced(target, labeled(dict.watermarkModeLabel, mode));
  advanced(target, field(dict.watermarkTextLabel, 'watermark', { maxLength: 80, placeholder: dict.phWatermark }));
  mode.addEventListener('change', updateMode);
  updateMode();
  updateHint();
}

function advanced(target, control) {
  control.dataset.advanced = 'true';
  target.append(control);
}

function updateMode() {
  for (const item of $$('[data-mode]')) item.setAttribute('aria-pressed', String(item.dataset.mode === state.mode));
  for (const row of $$('[data-advanced]')) {
    const control = row.querySelector('input, select');
    const fields = $('#job-form').elements;
    const custom = control.name !== 'watermark' || fields.watermarkMode.value === 'custom';
    const geminiOnly = ['geminiRoute', 'storyboardVoice'].includes(control.name);
    const forGemini = !geminiOnly || fields.provider?.value === 'gemini';
    const forStoryboard = control.name !== 'storyboardVoice' || (!state.selected?.requiresAgent && fields.geminiRoute.value !== 'cli');
    row.hidden = state.mode !== 'advanced' || !custom || !forGemini || !forStoryboard;
    control.disabled = row.hidden;
    if (control.name === 'watermark') control.required = !row.hidden;
  }
  updateHint();
}
for (const item of $$('[data-mode]')) item.addEventListener('click', () => {
  state.mode = item.dataset.mode;
  updateMode();
});

function updateHint() {
  const dict = t();
  const skill = state.selected;
  const target = $('#setup-hint');
  target.replaceChildren();
  if (!skill || !state.settings) return;
  const silence = state.mode === 'advanced' && $('#job-form').elements.silent?.checked;
  if (skill.voiced && !silence && !state.settings.geminiKeyConfigured) {
    target.append(dict.hintVoiceA, button('Gemini API Key', () => changePage('settings'), ''), dict.hintVoiceB);
  } else if (['piano', 'orbit'].includes(skill.runner) && !state.settings.soundfontConfigured) {
    target.append(dict.hintSoundfontA, button(dict.hintSoundfontBtn, () => changePage('settings'), ''));
  } else if ($('#job-form').elements.provider?.value === 'gemini') {
    target.append(dict.hintGemini);
  }
  target.hidden = !target.childNodes.length;
  $('#render').disabled = state.busy;
}
$('#job-fields').addEventListener('change', updateHint);

$('#job-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.busy || !state.selected) return;
  const dict = t();
  const form = event.currentTarget;
  const source = new FormData(form);
  const body = new FormData();
  const spec = { skill: state.selected.id, language: state.outputLang };
  for (const [key, value] of source) {
    if (key === 'media') {
      if (value.size) body.append('media', value);
    } else if (['fps', 'seed', 'duration', 'start'].includes(key)) {
      if (value !== '') spec[key] = Number(value);
    } else {
      spec[key] = ['silent', 'network'].includes(key) ? true : value;
    }
  }
  const network = form.elements.network;
  if (network && !network.disabled) spec.network = network.checked;
  const storyboardVoice = form.elements.storyboardVoice;
  if (storyboardVoice && !storyboardVoice.disabled) spec.storyboardVoice = storyboardVoice.checked;
  if (body.getAll('media').length > 4) return status($('#job-message'), dict.errMaxFiles, true);
  if (body.getAll('media').some((file) => file.size > 40 * 1024 * 1024)) {
    return status($('#job-message'), dict.errFileSize, true);
  }
  body.append('job', JSON.stringify(spec));
  state.busy = true;
  updateHint();
  status($('#job-message'), dict.submitting);
  try {
    await api('/api/jobs', { method: 'POST', body });
    status($('#job-message'), '');
    changePage('history');
  } catch (error) {
    status($('#job-message'), error.message, true);
  } finally {
    state.busy = false;
    updateHint();
  }
});

function applySettings(settings) {
  const dict = t();
  state.settings = settings;
  const form = $('#settings-form');
  for (const key of ['python', 'soundfont', 'thaiFont', 'watermark', 'provider']) form.elements[key].value = settings[key];
  form.elements.python.placeholder = settings.pythonDetected || dict.phPython;
  $('#gemini-key').value = '';
  $('#remove-key').checked = false;
  $('#remove-key-row').hidden = !settings.geminiKeyStored;
  $('#key-state').textContent = settings.geminiKeyStored
    ? dict.keyStored
    : settings.geminiKeyConfigured ? dict.keyEnv : dict.keyEmpty;
  updateHint();
}

async function loadSettings() {
  try {
    applySettings(await api('/api/settings'));
  } catch (error) {
    status($('#settings-message'), error.message, true);
  }
}

$('#settings-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const submit = event.submitter;
  submit.disabled = true;
  const body = Object.fromEntries(new FormData(event.currentTarget));
  body.removeGeminiKey = $('#remove-key').checked;
  try {
    applySettings(await api('/api/settings', { method: 'POST', body }));
    if ($('#job-form').elements.provider) $('#job-form').elements.provider.value = state.settings.provider;
    updateMode();
    status($('#settings-message'), t().saved);
  } catch (error) {
    status($('#settings-message'), error.message, true);
  } finally {
    submit.disabled = false;
  }
});

$('#check-tools').addEventListener('click', async (event) => {
  const dict = t();
  const trigger = event.currentTarget;
  trigger.disabled = true;
  const target = $('#tool-results');
  target.replaceChildren(el('li', { text: dict.checking }));
  try {
    const result = await api('/api/tools');
    const tools = Object.entries(result.tools).map(([name, ready]) =>
      el('li', { text: `${name} · ${ready ? dict.found : dict.missing}`, className: ready ? '' : 'error' }));
    const python = result.python ? `Python · ${result.python}` : dict.noPython;
    const packages = result.missing.length ? dict.missingPkgs(result.missing.join(', ')) : dict.pkgsReady;
    target.replaceChildren(el('li', { text: python }), el('li', { text: packages }), ...tools);
  } catch (error) {
    target.replaceChildren(el('li', { text: error.message, className: 'error' }));
  } finally {
    trigger.disabled = false;
  }
});

function setupProviders(providers) {
  const dict = t();
  const docs = {
    codex: 'https://learn.chatgpt.com/docs/cli',
    claude: 'https://code.claude.com/docs/en/overview',
    gemini: 'https://geminicli.com/docs/get-started/authentication/',
  };
  $('#provider-setup').replaceChildren(...Object.entries(providers).map(([id, name]) => {
    const [install, login, help] = dict.providerHelp[id];
    const message = el('p', { className: 'form-message', 'aria-live': 'polite' });
    const verify = button(dict.testConnection, async (event) => {
      const trigger = event.currentTarget;
      trigger.disabled = true;
      status(message, dict.testingConnection);
      try {
        const result = await api('/api/providers/check', { method: 'POST', body: { provider: id } });
        status(message, dict.providerMsg[result.status] || dict.providerMsg.failed, result.status !== 'ready');
      } catch (error) {
        status(message, error.message, true);
      } finally {
        trigger.disabled = false;
      }
    });
    return el('section', { className: 'provider-setup' }, [
      el('h4', { text: name }), el('p', {}, [
        el('code', { text: install }), document.createTextNode(' · '), el('code', { text: login }),
      ]),
      el('p', { text: help }),
      el('p', {}, [el('a', { href: docs[id], text: dict.providerDocs, target: '_blank', rel: 'noopener noreferrer' })]),
      verify, message,
    ]);
  }));
}

function jobCard(job) {
  const dict = t();
  const date = new Date(job.createdAt);
  const skillObj = state.catalog?.skills.find((s) => s.id === job.skill);
  const displayTitle = job.title === skillObj?.name ? skillName(skillObj) : job.title;
  const header = el('header', {}, [
    el('h3', { text: displayTitle }),
    el('span', { className: `status ${job.status}`, text: dict.statuses[job.status] || job.status }),
  ]);
  const meta = el('div', { className: 'job-meta-row' }, [
    el('time', { dateTime: job.createdAt, text: formatDate(date) }),
    ...(job.language ? [el('span', { className: 'job-lang-pill', text: job.language.toUpperCase() })] : []),
  ]);
  const card = el('article', { className: 'job' }, [
    header, meta,
    el('p', { text: job.message, className: job.status === 'failed' ? 'error' : '' }),
  ]);
  const actions = el('div', { className: 'job-actions' });
  const url = `/api/jobs/${job.id}`;
  if (job.video) {
    card.append(el('p', { text: `${formatNumber(job.video.seconds)} ${dict.secondsUnit} · ${job.video.width}×${job.video.height}` }));
    actions.append(button(dict.watchVideo, (event) => {
      const video = card.querySelector('video');
      if (video) {
        video.remove();
        event.currentTarget.textContent = dict.watchVideo;
      } else {
        card.append(el('video', { controls: true, preload: 'metadata', playsInline: true, src: `${url}/video` }));
        event.currentTarget.textContent = dict.hideVideo;
      }
    }), el('a', { text: dict.downloadMp4, href: `${url}/video?download=1`, className: 'secondary' }));
  }
  if (['queued', 'running'].includes(job.status)) {
    actions.append(button(dict.cancel, async (event) => {
      const trigger = event.currentTarget;
      trigger.disabled = true;
      try {
        await api(`${url}/cancel`, { method: 'POST' });
        await loadJobs(true);
      } catch (error) {
        trigger.disabled = false;
        card.append(el('p', { text: error.message, className: 'error' }));
      }
    }));
  }
  if (job.status === 'failed') {
    actions.append(button(dict.viewLog, async () => {
      const log = card.querySelector('pre');
      if (log) return log.remove();
      try {
        const { log: text } = await api(`${url}/log`);
        card.append(el('pre', { text: text || dict.noLog }));
      } catch (error) {
        card.append(el('p', { text: error.message, className: 'error' }));
      }
    }));
  }
  if (actions.childNodes.length) card.append(actions);
  return card;
}

let loadingJobs = false;
let jobsError = null;
async function loadJobs(showError = false) {
  if (loadingJobs) return;
  loadingJobs = true;
  try {
    const jobs = await api('/api/jobs');
    const notice = $('#notice');
    if (jobsError !== null && notice.textContent === jobsError) notice.hidden = true;
    jobsError = null;
    const count = jobs.filter((job) => ['queued', 'running'].includes(job.status)).length;
    $('#job-count').hidden = count === 0;
    $('#job-count').textContent = count;
    if (state.page !== 'history') return;
    $('#empty-jobs').hidden = jobs.length > 0;
    const signature = `${state.uiLang}:${JSON.stringify(jobs)}`;
    if (state.signature === signature) return;
    state.signature = signature;
    const container = $('#jobs');
    const previous = new Map([...container.children].map((card) => [card.dataset.id, card]));
    jobs.forEach((job, index) => {
      let card = previous.get(job.id);
      const data = `${state.uiLang}:${JSON.stringify(job)}`;
      if (!card || card.dataset.snapshot !== data) {
        const old = card;
        card = jobCard(job);
        card.dataset.id = job.id;
        card.dataset.snapshot = data;
        if (old) old.replaceWith(card);
      }
      if (container.children[index] !== card) container.insertBefore(card, container.children[index] || null);
      previous.delete(job.id);
    });
    for (const card of previous.values()) card.remove();
  } catch (error) {
    if (showError) {
      jobsError = error.message;
      $('#notice').hidden = false;
      status($('#notice'), error.message, true);
    }
  } finally {
    loadingJobs = false;
  }
}
$('#refresh-jobs').addEventListener('click', () => { void loadJobs(true); });

async function start() {
  try {
    [state.catalog, state.settings] = await Promise.all([api('/api/catalog'), api('/api/settings')]);
    const provider = $('#default-provider');
    provider.replaceChildren(...Object.entries(state.catalog.providers).map(([value, text]) => el('option', { value, text })));
    state.selected = state.catalog.skills.find((skill) => skill.id === 'photo-compare-guide-reel') || state.catalog.skills[0];
    applyUiLanguage();
    await loadJobs();
    setInterval(() => { void loadJobs(); }, 1800);
  } catch (error) {
    $('#notice').hidden = false;
    status($('#notice'), error.message, true);
  }
}
void start();
