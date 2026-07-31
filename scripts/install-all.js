import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folders = ['backend', 'frontend'];

function runNpmInstall(folder) {
  const cwd = path.join(root, folder);
  console.log(`\n→ Installing dependencies in ${folder}/ ...`);

  const result = spawnSync('npm', ['install'], {
    cwd,
    stdio: 'inherit',
    shell: true, // required on Windows so npm.cmd is found
  });

  if (result.status !== 0) {
    console.error(`\n✗ npm install failed in ${folder}/`);
    process.exit(result.status ?? 1);
  }
}

for (const folder of folders) {
  runNpmInstall(folder);
}

console.log('\n✓ All dependencies installed.');
console.log('Next:');
console.log('  1. npm run dev:backend');
console.log('  2. npm run dev:frontend   (new terminal)');
