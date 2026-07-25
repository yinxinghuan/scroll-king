import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const snapshot = await readFile(resolve(root, 'upstream/codepen-fullpage.source.txt'), 'utf8');
const srcdoc = snapshot.match(/srcdoc="([\s\S]*?)"\s+sandbox=/)?.[1];
if (!srcdoc) throw new Error('CodePen srcdoc not found');
const decode = value => value
  .replaceAll('&quot;', '"')
  .replaceAll('&#39;', "'")
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>')
  .replaceAll('&amp;', '&');
const documentSource = decode(srcdoc);
const css = documentSource.match(/<style>([\s\S]*?)<\/style>/)?.[1];
const body = documentSource.match(/<body translate="no">([\s\S]*?)<script id="rendered-js"/)?.[1]
  ?.replace(/<a class="sig"[\s\S]*?<\/a>/, '')
  ?.trim();
if (!css || !body) throw new Error('Upstream CSS or markup not found');
await writeFile(resolve(root, 'src/upstream.css'), `/* Fixed upstream CSS, mechanically extracted. */\n${css.trim()}\n`);
await writeFile(resolve(root, 'src/upstream-markup.js'), `export const upstreamMarkup = ${JSON.stringify(body)};\n`);
