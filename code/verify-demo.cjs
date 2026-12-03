const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '../demo/index.html'), 'utf8');
const elements = Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(match => [match[1], {}]));
const context = { document: { getElementById: id => elements[id] } };
vm.runInNewContext(html.match(/<script>([\s\S]+?)<\/script>/)[1], context);
const demo = context.matrices();
const pattern = [[-1, 0, 1], [1, -1, 0], [0, -1, 1]];

// Generate the host by doubling, independently of the demo's bit-parity formula.
let host = [[1]];
while (host.length < 8) {
  host = [...host.map(row => [...row, ...row]), ...host.map(row => [...row, ...row.map(x => -x)])];
}
assert.deepEqual(Array.from(demo.wanted, row => Array.from(row)), pattern);
assert.deepEqual(Array.from(demo.host, row => Array.from(row)), host);

const triples = [];
for (const a of host.keys()) for (const b of host.keys()) for (const c of host.keys()) {
  if (a !== b && a !== c && b !== c) triples.push([a, b, c]);
}
const increasing = ([a, b, c]) => a < b && b < c;
const originalOrder = new Set();
let embeddings = 0;
let viableRows = 0;
for (const rows of triples) {
  let hasMatch = false;
  for (const cols of triples) {
    const matches = pattern.every((row, i) => row.every((v, j) => v === 0 || v === host[rows[i]][cols[j]]));
    if (!matches) continue;
    embeddings++;
    hasMatch = true;
    if (increasing(rows) && increasing(cols)) originalOrder.add(JSON.stringify([rows, cols]));
  }
  if (hasMatch) viableRows++;
}
assert.deepEqual([triples.length, viableRows, embeddings, originalOrder.size], [336, 210, 1680, 31]);
assert.equal(demo.witnesses.length, originalOrder.size);
assert.deepEqual(new Set(Array.from(demo.witnesses, w => JSON.stringify([w.rows, w.cols]))), originalOrder);
assert.match(html, /31 matches that keep both rows and columns in their original order/);
assert.match(html, /1,680 embeddings/);
console.log('MATCH: 31 increasing embeddings, 1,680 ordered embeddings, 210 viable ordered row triples out of 336.');
