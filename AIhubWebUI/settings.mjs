import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { accessSync, constants, statSync } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { delimiter, dirname, isAbsolute, join, resolve } from 'node:path';
import { root, providers } from './catalog.mjs';

export const store = resolve(process.env.AIHUB_DATA_DIR || join(root, '.local'));
const configPath = join(store, 'settings.json');
const pathValue = [process.env.PATH, join(homedir(), '.local', 'bin')].filter(Boolean).join(delimiter);

export function executable(command) {
  const candidates = isAbsolute(command) ? [command] : pathValue.split(delimiter).filter(Boolean).map((path) => join(path, command));
  return candidates.find((path) => {
    try {
      accessSync(path, constants.X_OK);
      return statSync(path).isFile();
    } catch {
      return false;
    }
  });
}

export function settingError(message) {
  return Object.assign(new Error(message), { status: 400 });
}

export function textField(value, limit, label, { multiline = false } = {}) {
  if (value === undefined) return '';
  if (typeof value !== 'string' || value.length > limit || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value) ||
      (!multiline && /[\r\n\t]/.test(value))) {
    throw settingError(`${label} มีรูปแบบหรือความยาวไม่ถูกต้อง`);
  }
  return value.trim();
}

function localPath(value, label) {
  const path = textField(value, 4096, label);
  if (path && !isAbsolute(path)) throw settingError(`${label} ต้องเป็นพาธเต็ม`);
  return path;
}

export async function writeJson(path, data) {
  await mkdir(dirname(path), { recursive: true, mode: 0o700 });
  const tmp = `${path}.${randomUUID()}.tmp`;
  await writeFile(tmp, JSON.stringify(data, null, 2), { mode: 0o600 });
  await rename(tmp, path);
}

export async function readSettings() {
  try {
    return JSON.parse(await readFile(configPath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return {};
    throw error;
  }
}

export function pythonFor(config) {
  const local = join(root, '.venv', 'bin', 'python');
  return config.python || (executable(local) ? local : process.env.PYTHON || 'python3');
}

export function publicSettings(config) {
  return {
    watermark: config.watermark || '',
    thaiFont: config.thaiFont || '',
    python: config.python || '',
    pythonDetected: executable(pythonFor(config)) || '',
    soundfont: config.soundfont || '',
    soundfontConfigured: Boolean(config.soundfont || process.env.PIANO_SOUNDFONT),
    provider: config.provider || 'codex',
    geminiKeyConfigured: Boolean(config.geminiKey || process.env.GEMINI_API_KEY),
    geminiKeyStored: Boolean(config.geminiKey),
  };
}

let saving = Promise.resolve();

export function saveSettings(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw settingError('รูปแบบการตั้งค่าไม่ถูกต้อง');
  const provider = body.provider || 'codex';
  if (!Object.hasOwn(providers, provider)) throw settingError('ตัวเลือก AI ไม่ถูกต้อง');
  const config = {
    watermark: textField(body.watermark, 80, 'ลายน้ำ'),
    thaiFont: textField(body.thaiFont, 120, 'ฟอนต์ภาษาไทย'),
    python: localPath(body.python, 'Python'),
    soundfont: localPath(body.soundfont, 'SoundFont'),
    provider,
  };
  const newKey = textField(body.geminiKey, 512, 'Gemini API Key');
  if (newKey && /\s/.test(newKey)) throw settingError('Gemini API Key มีช่องว่าง');
  saving = saving.catch(() => {}).then(async () => {
    const current = await readSettings();
    if (newKey) config.geminiKey = newKey;
    else if (!body.removeGeminiKey && current.geminiKey) config.geminiKey = current.geminiKey;
    await writeJson(configPath, config);
    return publicSettings(config);
  });
  return saving;
}

export function processEnv(config, { voice = false, provider } = {}) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([name]) =>
    /^(HOME|USER|LOGNAME|SHELL|TMPDIR|TMP|LANG|LC_.*|TERM|DISPLAY|XDG_.*|SSL_CERT_FILE|SSL_CERT_DIR|NODE_EXTRA_CA_CERTS)$/.test(name)));
  Object.assign(env, { PATH: pathValue, NO_COLOR: '1', PYTHONUNBUFFERED: '1' });
  if (provider === 'codex' && process.env.CODEX_HOME) env.CODEX_HOME = process.env.CODEX_HOME;
  if (provider === 'claude') {
    for (const name of ['ANTHROPIC_API_KEY', 'CLAUDE_CONFIG_DIR']) {
      if (process.env[name]) env[name] = process.env[name];
    }
  }
  const key = config.geminiKey || process.env.GEMINI_API_KEY;
  if (voice && key) env.GEMINI_API_KEY = key;
  if (config.thaiFont) env.REEL_THAI_FONT = config.thaiFont;
  if (config.soundfont || process.env.PIANO_SOUNDFONT) env.PIANO_SOUNDFONT = config.soundfont || process.env.PIANO_SOUNDFONT;
  return env;
}

export async function checkTools(config) {
  const commands = ['ffmpeg', 'ffprobe', 'pango-view', 'fc-match', 'fluidsynth', 'npx', ...Object.keys(providers)];
  const tools = Object.fromEntries(commands.map((name) => [name, Boolean(executable(name))]));
  const python = executable(pythonFor(config));
  const packages = ['numpy', 'PIL', 'cv2', 'skimage', 'mido', 'scipy'];
  const missing = python ? await new Promise((resolve) => {
    const script = `import importlib.util; print(','.join(p for p in ${JSON.stringify(packages)} if importlib.util.find_spec(p) is None))`;
    const child = spawn(python, ['-c', script], {
      env: processEnv(config), timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'],
    });
    let result = '';
    child.stdout.setEncoding('utf8').on('data', (chunk) => { result += chunk; });
    child.on('error', () => resolve(packages));
    child.on('close', (code) => resolve(code === 0 ? result.trim().split(',').filter(Boolean) : packages));
  }) : packages;
  return { tools, python: python || '', missing };
}
