import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function start(name, folder, script) {
  const child = spawn('npm', ['run', script], {
    cwd: path.join(root, folder),
    stdio: 'inherit',
    shell: true,
  });

  child.on('exit', (code) => {
    console.error(`\n${name} exited with code ${code ?? 0}`);
    process.exit(code ?? 1);
  });

  return child;
}

console.log('Starting backend + frontend...\n');
start('backend', 'backend', 'dev');
start('frontend', 'frontend', 'dev');
