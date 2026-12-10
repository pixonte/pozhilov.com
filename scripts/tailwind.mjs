// Run the Tailwind CLI with node directly, not through the tailwindcss.cmd shim:
// on Windows cmd.exe asks "Terminate batch job (Y/N)?" on Ctrl-C and keeps grabbing console input.
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const pkgPath = require.resolve('@tailwindcss/cli/package.json');
const cli = join(dirname(pkgPath), require(pkgPath).bin.tailwindcss);

export function tailwind(args) {
  return spawn(process.execPath, [cli, ...args], { stdio: 'inherit' });
}
