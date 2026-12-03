import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const port = 4332;
const project = realpathSync(fileURLToPath(new URL('../', import.meta.url)));

function lsof(...args) {
  const result = spawnSync('lsof', args, { encoding: 'utf8' });
  if (result.error) throw result.error;
  if (result.status === 0) return result.stdout;
  if (result.status === 1 && !result.stdout && !result.stderr) return '';
  throw new Error(result.stderr.trim() || `lsof failed with status ${result.status}`);
}

function listeners() {
  return [...lsof('-nP', `-iTCP:${port}`, '-sTCP:LISTEN', '-Fpc').matchAll(/^p(\d+)\nc([^\n]+)/gm)];
}

try {
  const running = listeners();
  if (running.length === 0) {
    console.log(`Port ${port} is free.`);
  } else {
    const [, pid, command] = running[0];
    const workingDirectory = lsof('-a', '-p', pid, '-d', 'cwd', '-Fn').match(/^n(.+)$/m)?.[1];
    if (running.length !== 1 || command !== 'node' || workingDirectory !== project) {
      throw new Error(`Port ${port} is occupied by a process that could not be verified as this project's Node server.`);
    }

    process.kill(Number(pid), 'SIGTERM');
    const deadline = Date.now() + 5000;
    while (listeners().length && Date.now() < deadline) await setTimeout(100);
    if (listeners().length) throw new Error(`Port ${port} is still occupied after sending SIGTERM to PID ${pid}.`);
    console.log(`Stopped the dev server on port ${port}.`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
