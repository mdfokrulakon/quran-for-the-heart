// Downloads recitation (Mishary Alafasy, everyayah.com) into public/audio
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
const data = JSON.parse(await readFile('public/data.json', 'utf8'));
await mkdir('public/audio', { recursive: true });
let failed = 0;
for (const v of data.flatMap(m => m.verses)) {
  const name = v.k.split(':').map(n => n.padStart(3, '0')).join('') + '.mp3';
  try { await access('public/audio/' + name); continue; } catch {}
  try {
    const r = await fetch('https://everyayah.com/data/Alafasy_128kbps/' + name);
    if (!r.ok) throw new Error(r.status);
    await writeFile('public/audio/' + name, Buffer.from(await r.arrayBuffer()));
    console.log('saved', name);
  } catch (e) { failed++; console.warn('failed', name, e.message); }
}
console.log(failed ? failed + ' files failed; the site will stream them instead.' : 'All audio downloaded.');
