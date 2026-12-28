import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input')[0];
const text = readFileSync(`/input/${name}`, 'utf8');
const lines = text ? text.split('\n') : [];
if (text.endsWith('\n')) lines.pop();

const out = lines.map(line => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join('') + '\n';
}).join('');

writeFileSync(`/output/${name.slice(0, -3)}.out`, out);
