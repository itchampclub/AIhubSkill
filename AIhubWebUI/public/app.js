const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const categories = {
  all: 'ทั้งหมด', puzzle: 'เกมและแบบฝึก', explainer: 'อธิบายเรื่อง',
  music: 'เพลงและเสียง', art: 'ภาพและแอนิเมชัน',
};
const statuses = { queued: 'รอคิว', running: 'กำลังสร้าง', done: 'เสร็จแล้ว', failed: 'ไม่สำเร็จ', canceled: 'ยกเลิก', interrupted: 'หยุดระหว่างงาน' };
const paletteLabels = {
  lavender: 'ลาเวนเดอร์', original: 'สีเดิมของภาพ', cyan: 'ฟ้า', gold: 'ทอง', emerald: 'เขียว',
  rose_gold: 'โรสโกลด์', aurora_cyan: 'ออโรราสีฟ้า', sunset_amber: 'อำพันยามเย็น', violet_dream: 'ม่วง',
};
const instrumentsLabels = { felt_piano: 'เปียโนเสียงนุ่ม', concert_grand: 'แกรนด์เปียโน', dreamy_celesta: 'เซเลสตา', lofi_rhodes: 'เปียโนไฟฟ้าโลไฟ' };
const state = { catalog: null, settings: null, selected: null, category: 'all', mode: 'quick', page: 'studio', signature: '', busy: false };
const numberFormat = new Intl.NumberFormat('th-TH', { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat('th-TH', { dateStyle: 'short', timeStyle: 'short' });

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
  if (!response.ok) throw new Error(data.error || 'ติดต่อเว็บไม่สำเร็จ');
  return data;
}

function status(node, message, error = false) {
  node.textContent = message;
  node.classList.toggle('error', error);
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

function showCatalog() {
  const search = $('#search').value.trim().toLocaleLowerCase('th');
  const visible = state.catalog.skills.filter((skill) =>
    (state.category === 'all' || state.category === skill.category) &&
    `${skill.id} ${skill.name} ${skill.description}`.toLocaleLowerCase('th').includes(search));
  $('#skill-count').textContent = visible.length === state.catalog.skills.length
    ? `${visible.length} สกิล` : `${visible.length} จาก ${state.catalog.skills.length} สกิล`;
  $('#empty').hidden = visible.length > 0;
  $('#cards').replaceChildren(...visible.map((skill) => {
    const guide = skill.runner === 'guide';
    const card = guide ? el('a', {
      className: 'skill-card',
      href: `https://github.com/itchampclub/AIhubSkill/blob/main/.agents/skills/${skill.id}/SKILL.md`,
      target: '_blank',
      rel: 'noopener noreferrer',
    }) : button('', () => {
      if (state.selected?.id !== skill.id) choose(skill);
      $('#job-form').scrollIntoView({ block: 'start' });
      $('#chosen').focus({ preventScroll: true });
    }, 'skill-card', { 'aria-pressed': String(state.selected?.id === skill.id) });
    card.dataset.skill = skill.id;
    card.append(
      el('span', {}, [
        el('span', { text: skill.name, className: 'skill-name' }),
        el('span', { text: skill.description, className: 'skill-summary' }),
        el('span', { text: guide ? 'เปิดคู่มือ' : skill.runner === 'agent' ? 'ใช้ผู้ช่วย AI' : 'เรนเดอร์ในเครื่อง', className: 'skill-kind' }),
      ]),
    );
    return card;
  }));
}
$('#search').addEventListener('input', () => { if (state.catalog) showCatalog(); });
$('#back-to-catalog').addEventListener('click', () => {
  const card = $$('#cards .skill-card').find((item) => item.dataset.skill === state.selected?.id);
  const target = card || $('#search');
  target.scrollIntoView({ block: 'center' });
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
  state.selected = skill;
  for (const card of $$('#cards .skill-card')) card.setAttribute('aria-pressed', String(card.dataset.skill === skill.id));
  $('#chosen').textContent = skill.name;
  $('#chosen-description').textContent = skill.description;
  status($('#job-message'), '');
  const target = $('#job-fields');
  target.replaceChildren();
  const { runner } = skill;
  if (runner === 'agent') {
    target.append(labeled('โจทย์คลิป', el('textarea', { name: 'prompt', required: true, maxLength: 6000,
      placeholder: 'เช่น อธิบายว่าสิ่งนี้ทำงานอย่างไร ในคลิปภาษาไทยประมาณ 30 วินาที' })));
    const provider = select('provider', Object.entries(state.catalog.providers), state.settings.provider);
    target.append(labeled('ผู้ช่วย AI', provider));
    provider.addEventListener('change', updateMode);
  }
  if (skill.input || runner === 'agent') {
    const image = skill.input === 'image';
    const midi = skill.input?.includes('midi');
    target.append(labeled(image ? 'ไฟล์รูป' : midi ? 'ไฟล์ MIDI' : 'ไฟล์ประกอบ (ถ้ามี)', el('input', {
      type: 'file', name: 'media', required: image || skill.input === 'midi', multiple: runner === 'agent',
      accept: image ? '.png,.jpg,.jpeg,.webp' : midi ? '.mid,.midi' : '.png,.jpg,.jpeg,.webp,.mid,.midi,.mp3,.wav,.m4a,.flac,.mp4,.webm,.mov',
    })));
  }
  if (runner === 'orbit') {
    target.append(labeled('ทำนองตัวอย่าง', select('melody', state.catalog.melodies.map((item) => [item.id, item.title]), 'demo')));
    target.append(el('p', { text: 'ถ้าแนบ MIDI ระบบจะเล่นทำนองจากไฟล์นั้น', className: 'hint' }));
  }
  if (skill.seeded) advanced(target, field('ค่า Seed สำหรับสุ่มซ้ำ', 'seed', { type: 'number', min: '0', max: '9007199254740991', placeholder: 'สุ่มใหม่ทุกครั้ง' }));
  if (skill.voiced) advanced(target, toggle('ทำคลิปแบบไม่ใช้เสียงพากย์', 'silent'));
  if (['stardust', 'agent'].includes(runner)) {
    const formats = [['9:16', 'แนวตั้ง 9:16'], ['16:9', 'แนวนอน 16:9']];
    if (runner === 'agent') formats.push(['1:1', 'สี่เหลี่ยม 1:1']);
    advanced(target, labeled('สัดส่วนภาพ', select('aspect', formats)));
  }
  if (state.catalog.palettes[runner]) {
    const choices = state.catalog.palettes[runner].map((name) => [name, paletteLabels[name]]);
    advanced(target, labeled('ชุดสี', select('palette', choices)));
  }
  if (['stardust', 'agent', 'piano'].includes(runner)) {
    const [min, max, fallback] = { stardust: [3, 40, 13], piano: [2, 90, 30], agent: [5, 180, ''] }[runner];
    const label = runner === 'piano' ? 'ช่วงเล่นเพลง (วินาที)' : 'ความยาว (วินาที)';
    advanced(target, field(label, 'duration', { type: 'number', min: String(min), max: String(max), value: String(fallback), placeholder: 'ตามสกิล' }));
  }
  if (runner === 'stardust' || runner === 'orbit') {
    const choices = (runner === 'orbit' ? [30, 60] : [24, 30, 60]).map((num) => [String(num), String(num)]);
    advanced(target, labeled('เฟรมต่อวินาที', select('fps', choices, runner === 'orbit' ? '60' : '30')));
  }
  if (runner === 'orbit' || runner === 'piano') advanced(target, field('ชื่อคลิป', 'title', { maxLength: 60 }));
  if (runner === 'piano') advanced(target, field('เริ่มจากวินาทีที่', 'start', { type: 'number', min: '0', max: '3600', step: '.1', value: '0' }));
  if (runner === 'orbit') {
    advanced(target, labeled('เครื่องดนตรี', select('instrument', state.catalog.instruments.map((name) => [name, instrumentsLabels[name]]))));
  }
  if (runner === 'agent') {
    advanced(target, field('ชื่อโมเดล', 'model', { maxLength: 100, placeholder: 'ใช้ค่าเริ่มต้นของผู้ช่วย AI' }));
    const route = select('geminiRoute', [
      ['auto', 'เลือกอัตโนมัติ'], ...(skill.requiresAgent ? [] : [['storyboard', 'สตอรีบอร์ดและแอนิเมชันในตัว']]), ['cli', 'ใช้เทมเพลตผ่าน Gemini CLI'],
    ]);
    advanced(target, labeled('วิธีใช้ Gemini', route));
    route.addEventListener('change', updateMode);
    const voice = toggle('ใส่เสียงพากย์ในสตอรีบอร์ด Gemini', 'storyboardVoice');
    voice.querySelector('input').checked = Boolean(skill.narration);
    advanced(target, voice);
    const network = toggle('ให้ผู้ช่วยใช้แหล่งข้อมูลภายนอกและเรียกเสียงพากย์', 'network');
    network.querySelector('input').checked = Boolean(skill.narration && state.settings.geminiKeyConfigured);
    advanced(target, network);
    target.append(el('p', { text: 'โจทย์และไฟล์ที่ผู้ช่วยอ่านอาจถูกส่งไปยังบริการ AI ที่เลือก', className: 'hint' }));
  }
  const mode = select('watermarkMode', [['default', 'ใช้จากหน้าตั้งค่า'], ['custom', 'ตั้งสำหรับคลิปนี้'], ['off', 'ไม่ใส่ลายน้ำ']]);
  advanced(target, labeled('ลายน้ำ', mode));
  advanced(target, field('ข้อความลายน้ำ', 'watermark', { maxLength: 80, placeholder: '@ชื่อช่องของคุณ' }));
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
  const skill = state.selected;
  const target = $('#setup-hint');
  target.replaceChildren();
  if (!skill || !state.settings) return;
  const silence = state.mode === 'advanced' && $('#job-form').elements.silent?.checked;
  if (skill.voiced && !silence && !state.settings.geminiKeyConfigured) {
    target.append('คลิปพร้อมเสียงพากย์ต้องใช้ ', button('Gemini API Key', () => changePage('settings'), ''), ' หรือเลือกทำคลิปแบบไม่ใช้เสียงพากย์ใน “ตั้งค่าเพิ่ม”');
  } else if (['piano', 'orbit'].includes(skill.runner) && !state.settings.soundfontConfigured) {
    target.append('สกิลเปียโนต้องใช้ ', button('ไฟล์ SoundFont (.sf2)', () => changePage('settings'), ''));
  } else if ($('#job-form').elements.provider?.value === 'gemini') {
    target.append('Gemini ใช้แอนิเมชันสตอรีบอร์ดในตัวเมื่อมี API Key และไม่ได้แนบไฟล์ งานที่แนบไฟล์ใช้ Gemini CLI');
  }
  target.hidden = !target.childNodes.length;
  $('#render').disabled = state.busy;
}
$('#job-fields').addEventListener('change', updateHint);

$('#job-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (state.busy || !state.selected) return;
  const form = event.currentTarget;
  const source = new FormData(form);
  const body = new FormData();
  const spec = { skill: state.selected.id };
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
  if (body.getAll('media').length > 4) return status($('#job-message'), 'แนบไฟล์ได้สูงสุด 4 ไฟล์', true);
  if (body.getAll('media').some((file) => file.size > 40 * 1024 * 1024)) {
    return status($('#job-message'), 'ไฟล์แต่ละไฟล์ต้องไม่เกิน 40 MB', true);
  }
  body.append('job', JSON.stringify(spec));
  state.busy = true;
  updateHint();
  status($('#job-message'), 'กำลังส่งงาน…');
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
  state.settings = settings;
  const form = $('#settings-form');
  for (const key of ['python', 'soundfont', 'thaiFont', 'watermark', 'provider']) form.elements[key].value = settings[key];
  form.elements.python.placeholder = settings.pythonDetected || 'ใช้ Python จาก npm run setup';
  $('#gemini-key').value = '';
  $('#remove-key').checked = false;
  $('#remove-key-row').hidden = !settings.geminiKeyStored;
  $('#key-state').textContent = settings.geminiKeyStored
    ? 'บันทึกคีย์ไว้แล้ว เว้นว่างเพื่อใช้คีย์เดิม'
    : settings.geminiKeyConfigured ? 'กำลังใช้คีย์จากสภาพแวดล้อมของเครื่อง' : 'ใช้คีย์เดียวกันสำหรับสั่งงาน Gemini และสร้างเสียงพากย์';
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
    status($('#settings-message'), 'บันทึกแล้ว');
  } catch (error) {
    status($('#settings-message'), error.message, true);
  } finally {
    submit.disabled = false;
  }
});

$('#check-tools').addEventListener('click', async (event) => {
  const trigger = event.currentTarget;
  trigger.disabled = true;
  const target = $('#tool-results');
  target.replaceChildren(el('li', { text: 'กำลังตรวจ…' }));
  try {
    const result = await api('/api/tools');
    const tools = Object.entries(result.tools).map(([name, ready]) =>
      el('li', { text: `${name} · ${ready ? 'พบ' : 'ยังไม่พบ'}`, className: ready ? '' : 'error' }));
    const python = result.python ? `Python · ${result.python}` : 'ยังไม่พบ Python';
    const packages = result.missing.length ? `แพ็กเกจที่ยังขาด · ${result.missing.join(', ')}` : 'แพ็กเกจ Python พร้อม';
    target.replaceChildren(el('li', { text: python }), el('li', { text: packages }), ...tools);
  } catch (error) {
    target.replaceChildren(el('li', { text: error.message, className: 'error' }));
  } finally {
    trigger.disabled = false;
  }
});

function setupProviders(providers) {
  const instructions = {
    codex: ['npm install -g @openai/codex', 'codex login', 'เลือกเข้าสู่ระบบด้วยบัญชี ChatGPT'],
    claude: ['ติดตั้ง Claude Code ตามคู่มือ', 'claude auth login', 'เข้าสู่ระบบบัญชี Claude ของคุณ'],
    gemini: ['Gemini API Key', 'Gemini CLI (เสริม)', 'บันทึกคีย์ในหน้านี้เพื่อสร้างสตอรีบอร์ด ใช้ Gemini CLI หากต้องแนบไฟล์หรือให้ผู้ช่วยสร้างฉากเอง'],
  };
  const docs = {
    codex: 'https://learn.chatgpt.com/docs/cli',
    claude: 'https://code.claude.com/docs/en/overview',
    gemini: 'https://geminicli.com/docs/get-started/authentication/',
  };
  const messages = {
    ready: 'เชื่อมต่อได้ ผู้ช่วยตอบกลับแล้ว',
    missing: 'ยังไม่พบโปรแกรมในเครื่องที่รันเว็บ',
    auth: 'ยืนยันบัญชีหรือคีย์ไม่ได้ ตรวจวิธีเข้าสู่ระบบด้านบน',
    quota: 'ถึงขีดจำกัดของบัญชีหรือคีย์',
    runtime: 'โปรแกรมหรือ sandbox เริ่มทำงานไม่ได้ ตรวจการติดตั้งใน Terminal',
    timeout: 'ผู้ช่วยตอบเกินเวลาที่กำหนด ลองอีกครั้ง',
    failed: 'ผู้ช่วยไม่ตอบตามที่คาดไว้ ตรวจการตั้งค่าใน Terminal',
  };
  $('#provider-setup').replaceChildren(...Object.entries(providers).map(([id, name]) => {
    const [install, login, help] = instructions[id];
    const message = el('p', { className: 'form-message', 'aria-live': 'polite' });
    const verify = button('ทดสอบการเชื่อมต่อ', async (event) => {
      const trigger = event.currentTarget;
      trigger.disabled = true;
      status(message, 'กำลังส่งข้อความทดสอบ…');
      try {
        const result = await api('/api/providers/check', { method: 'POST', body: { provider: id } });
        status(message, messages[result.status] || messages.failed, result.status !== 'ready');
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
      el('p', {}, [el('a', { href: docs[id], text: 'คู่มือผู้ให้บริการ', target: '_blank', rel: 'noopener noreferrer' })]),
      verify, message,
    ]);
  }));
}

function jobCard(job) {
  const date = new Date(job.createdAt);
  const header = el('header', {}, [
    el('h3', { text: job.title }),
    el('span', { className: `status ${job.status}`, text: statuses[job.status] || job.status }),
  ]);
  const card = el('article', { className: 'job' }, [
    header, el('time', { dateTime: job.createdAt, text: dateFormat.format(date) }),
    el('p', { text: job.message, className: job.status === 'failed' ? 'error' : '' }),
  ]);
  const actions = el('div', { className: 'job-actions' });
  const url = `/api/jobs/${job.id}`;
  if (job.video) {
    card.append(el('p', { text: `${numberFormat.format(job.video.seconds)} วินาที · ${job.video.width}×${job.video.height}` }));
    actions.append(button('ดูวิดีโอ', (event) => {
      const video = card.querySelector('video');
      if (video) {
        video.remove();
        event.currentTarget.textContent = 'ดูวิดีโอ';
      } else {
        card.append(el('video', { controls: true, preload: 'metadata', playsInline: true, src: `${url}/video` }));
        event.currentTarget.textContent = 'ซ่อนวิดีโอ';
      }
    }), el('a', { text: 'ดาวน์โหลด MP4', href: `${url}/video?download=1`, className: 'secondary' }));
  }
  if (['queued', 'running'].includes(job.status)) {
    actions.append(button('ยกเลิก', async (event) => {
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
    actions.append(button('ดูบันทึกงาน', async () => {
      const log = card.querySelector('pre');
      if (log) return log.remove();
      try {
        const { log: text } = await api(`${url}/log`);
        card.append(el('pre', { text: text || 'ไม่มีบันทึกเพิ่มเติม' }));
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
    const signature = JSON.stringify(jobs);
    if (state.signature === signature) return;
    state.signature = signature;
    const container = $('#jobs');
    const previous = new Map([...container.children].map((card) => [card.dataset.id, card]));
    jobs.forEach((job, index) => {
      let card = previous.get(job.id);
      const data = JSON.stringify(job);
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
    setupProviders(state.catalog.providers);
    applySettings(state.settings);
    const target = $('#filters');
    for (const [id, label] of Object.entries(categories)) {
      target.append(button(label, (event) => {
        state.category = id;
        for (const item of target.children) item.setAttribute('aria-pressed', String(item === event.currentTarget));
        showCatalog();
      }, '', { 'aria-pressed': String(id === 'all') }));
    }
    choose(state.catalog.skills.find((skill) => skill.id === 'still-bird-puzzle-reel') || state.catalog.skills[0]);
    showCatalog();
    await loadJobs();
    setInterval(() => { void loadJobs(); }, 1800);
  } catch (error) {
    $('#notice').hidden = false;
    status($('#notice'), error.message, true);
  }
}
void start();
