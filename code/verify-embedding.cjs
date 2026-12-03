'use strict';
const assert = require('node:assert/strict');
const { sparseWitness, randomTrial } = require('./embedding.cjs');

let hadamard = [[1]];
while (hadamard.length < 256) {
  hadamard = [...hadamard.map(r => r.concat(r)), ...hadamard.map(r => r.concat(r.map(x => -x)))];
}
function check(host, pattern, witness) {
  assert.ok(witness);
  const {rows,cols} = witness;
  for (const [indices,bound] of [[rows,host.length],[cols,host[0].length]]) {
    assert.equal(indices.length,pattern.length);
    assert.equal(new Set(indices).size,indices.length);
    assert.ok(indices.every(x => Number.isInteger(x) && x>=0 && x<bound));
  }
  pattern.forEach((r,i) => r.forEach((v,j) => {
    if (v) assert.equal(host[rows[i]][cols[j]],v);
  }));
}
const pattern = [[1,-1],[1,1]];
for (const [N,n] of [[256,256],[256,160],[160,256],[192,192]]) {
  // As coordinate restrictions, these hosts have stable rank >= N*n/256 >= 128.
  const host=hadamard.slice(0,N).map(row=>row.slice(0,n));
  check(host,pattern,sparseWitness(host,pattern));
  const run = indices => { let pos=0; return randomTrial(host,pattern,() => indices[pos++]); };
  check(host,pattern,run([1,1,2])); // duplicate draw is resampled
  assert.equal(run([0,1]),null);   // constant row cannot supply a minus
  check(host,[[0,0],[0,0]],sparseWitness(host,[[0,0],[0,0]]));
}
console.log('MATCH: square, tall, wide and doubly truncated hosts; successful and rejected trials; all witness signs.');
