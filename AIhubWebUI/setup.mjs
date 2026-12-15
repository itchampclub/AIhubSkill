import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const python = process.env.PYTHON || 'python3';
const venvPython = fileURLToPath(new URL('./.venv/bin/python', import.meta.url));
for (const [command, args] of [
  [python, ['-m', 'venv', '.venv']],
  [venvPython, ['-m', 'pip', 'install', '-r', 'requirements.txt']],
]) {
  const result = spawnSync(command, args, { cwd: root, stdio: 'inherit' });
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status || 1);
}
