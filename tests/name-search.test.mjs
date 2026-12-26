// Checks the name search in js/util.js. Run:  node tests/name-search.test.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const window = {};
vm.runInNewContext(readFileSync(new URL('../js/util.js', import.meta.url), 'utf8'),
  { window, navigator: {}, location: { protocol: 'https:', hash: '' } });
const U = window.CollieryUtil;

const finds = (query, name) => U.nameMatch(U.plain(query), U.plain(name)) >= 0;
const cases = [
  ['kowalski', 'John Kowalskie', true],
  ['kowalski', 'Adam Kowalsky', true],
  ['kowalski', 'Frank Sekowski', false],
  ['bonick', 'George Bonick', true],
  ['george bonick', 'George Bonick', true],
  ['brit', 'Samuel Britton', true],
  ['obrien', "Michael O'Brien", true],
  ['o brien', "Michael O'Brien", true],
  ['smith', 'John Jones', false],
  ['bob', 'Rob Hill', false]              // short searches must match exactly
];

const failed = cases.filter(([q, name, want]) => finds(q, name) !== want);
failed.forEach(([q, name, want]) => console.error(`"${q}" should ${want ? '' : 'not '}find ${name}`));
if (U.niceDate('1874-03-10') !== 'March 10, 1874') { console.error('niceDate is wrong'); failed.push(1); }
if (failed.length) throw new Error(`${failed.length} name search checks failed`);
console.log(`Name search OK: ${cases.length} checks.`);
