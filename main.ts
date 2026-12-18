// The out-of-office auto-reply a cat leaves while its human is on
// vacation. Urgent matters are not ignored; they are processed in
// the order a cat processes everything on a desk.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Auto-reply: my human is on vacation, I'm asleep on their keyboard, and urgent matters will be knocked off the desk in order of importance.";

if (line.includes('\n')) throw new Error('the cat sent more than one line');
if (line.length > 200) throw new Error(`the cat rambled: ${line.length} characters, gate is 200`);
if (line.length < 40) throw new Error('the cat was suspiciously brief');
if (!/vacation|keyboard|desk/i.test(line)) throw new Error('the reply forgot the cat');
if (line !== line.trim()) throw new Error('the cat left stray spaces at the edges');
if (!line.endsWith('.')) throw new Error('the cat never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`cat auto-reply handed in (${line.length}/200 characters):`);
console.log(line);
