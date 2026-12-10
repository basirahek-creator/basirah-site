// Builds supabase/functions/api/bundle.ts: ONE file you paste into the Supabase function editor.
// Run: node supabase/build.mjs   (downloads esbuild the first time)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const out = here('./functions/api/bundle.ts');
execFileSync('npx', ['-y', 'esbuild@0.28', here('./functions/api/index.ts'), '--bundle', '--format=esm', '--platform=neutral',
  '--external:node:*', '--outfile=' + out, '--log-level=warning'], { stdio: 'inherit' });
const head = '// @ts-nocheck\n// Built file: paste this whole thing into the Supabase function editor.\n// Do not edit by hand: change netlify/lib/*.mjs, then run: node supabase/build.mjs\n';
writeFileSync(out, head + readFileSync(out, 'utf8'));
console.log('built', out);
