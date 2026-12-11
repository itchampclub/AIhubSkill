import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { executable, processEnv, readSettings, store, writeJson } from './settings.mjs';

const execute = promisify(execFile);
const marker = 'AIHUB_CONNECTION_OK';
const prompt = `Reply with exactly ${marker}. Do not use any tools.`;

export const geminiArgs = [
  '--sandbox', '--allowed-mcp-server-names', 'aihub-disabled', '--output-format', 'text',
];

export async function geminiEnv(config, env) {
  const key = config.geminiKey || process.env.GEMINI_API_KEY;
  const next = { ...env, GEMINI_CLI_TRUST_WORKSPACE: 'true' };
  if (process.platform === 'darwin') next.GEMINI_SANDBOX = 'sandbox-exec';
  else if (process.env.GEMINI_SANDBOX) next.GEMINI_SANDBOX = process.env.GEMINI_SANDBOX;
  if (process.env.GEMINI_SANDBOX_IMAGE) next.GEMINI_SANDBOX_IMAGE = process.env.GEMINI_SANDBOX_IMAGE;
  if (!key) {
    if (process.env.GEMINI_CLI_HOME) next.GEMINI_CLI_HOME = process.env.GEMINI_CLI_HOME;
    return next;
  }
  const home = join(store, 'gemini-api-profile');
  await writeJson(join(home, '.gemini', 'settings.json'), { security: { auth: { selectedType: 'gemini-api-key' } } });
  return { ...next, GEMINI_CLI_HOME: home, GEMINI_API_KEY: key };
}

const running = new Map();
const results = new Map();

async function probe(provider) {
  const binary = executable(provider);
  if (!binary) return { status: 'missing' };
  const cwd = await mkdtemp(join(store, 'provider-check-'));
  try {
    const config = await readSettings();
    let env = processEnv(config, { provider });
    let args;
    switch (provider) {
      case 'codex':
        args = ['--ask-for-approval', 'never', 'exec', '--ephemeral', '--ignore-user-config',
          '--skip-git-repo-check', '--sandbox', 'read-only', prompt];
        break;
      case 'claude':
        args = ['--print', '--restricted', '--strict-mcp-config', '--no-chrome', '--no-session-persistence', '--tools', '', '--', prompt];
        break;
      default:
        env = await geminiEnv(config, env);
        args = [...geminiArgs, '--approval-mode', 'plan', '--prompt', prompt];
    }
    const pending = execute(binary, args, { cwd, env, timeout: 35000, maxBuffer: 256 * 1024 });
    pending.child.stdin.end();
    const { stdout } = await pending;
    return { status: stdout.includes(marker) ? 'ready' : 'failed' };
  } catch (error) {
    const details = `${error.stdout || ''}\n${error.stderr || ''}`;
    if (/quota|rate.limit|resource.exhausted|\b429\b|usage limit/i.test(details)) return { status: 'quota' };
    if (/sandbox|dyld|command not found|module not found/i.test(details)) return { status: 'runtime' };
    if (/auth|log.?in|sign.?in|API[ _-]?key|credential|\b401\b/i.test(details)) return { status: 'auth' };
    if (error.killed) return { status: 'timeout' };
    return { status: 'failed' };
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

export function checkProvider(provider) {
  const saved = results.get(provider);
  if (saved && Date.now() - saved.at < 8000) return Promise.resolve(saved.result);
  if (!running.has(provider)) {
    running.set(provider, probe(provider).then((result) => {
      results.set(provider, { at: Date.now(), result });
      return result;
    }).finally(() => running.delete(provider)));
  }
  return running.get(provider);
}
