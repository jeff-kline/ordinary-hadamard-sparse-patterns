'use strict';

// A zero in the pattern denotes a free cell. The theorem guarantees success
// at stable rank >= 16*s*2^w; below this threshold a search may return null.
function sparseWitness(host, pattern) {
  const N = host.length, n = host[0].length, s = pattern.length;
  const available = Array.from({length:N}, (_,i) => i);
  const columns = Array.from({length:n}, (_,i) => i);
  const pools = Array.from({length:s}, () => columns.slice());
  const remaining = pools.map((_,c) => pattern.reduce((sum,row) => sum + Number(row[c] !== 0), 0));
  const w = remaining.reduce((max,k) => Math.max(max,k),0);
  const rows = [];
  for (const target of pattern) {
    const active = [];
    let denominator = 1n;
    for (let c = 0; c < s; c++) {
      if (!target[c]) continue;
      if (!pools[c].length) return null;
      remaining[c]--;
      denominator *= BigInt(pools[c].length);
      active.push(c);
    }
    const terms = active.map(c => {
      const k = BigInt(remaining[c]);
      const scale = 3n**k * 4n**(BigInt(w)-k) * (denominator / BigInt(pools[c].length));
      return {c,scale};
    });
    let bestIndex = -1, bestScore = null;
    for (let i = 0; i < available.length; i++) {
      const h = host[available[i]];
      let score = 0n;
      for (const {c, scale} of terms) {
        let sum = 0;
        for (const y of pools[c]) sum += h[y];
        score += scale * BigInt(sum)**2n;
      }
      if (bestScore === null || score < bestScore) {
        bestScore = score;
        bestIndex = i;
      }
    }
    if (bestIndex < 0) return null;
    const [x] = available.splice(bestIndex,1);
    rows.push(x);
    for (const c of active) pools[c] = pools[c].filter(y => host[x][y] === target[c]);
  }
  const used = new Set(), cols = [];
  for (const pool of pools) {
    const y = pool.find(c => !used.has(c));
    if (y === undefined) return null;
    cols.push(y);
    used.add(y);
  }
  return {rows,cols};
}

// A single Las Vegas trial. Retry null results with fresh randomness under
// the theorem's promise. Inputs are explicit arrays with trusted dimensions.
function randomTrial(host, pattern, draw = require('node:crypto').randomInt) {
  const N = host.length, n = host[0].length, s = pattern.length;
  if (s > Math.min(N,n)) return null;
  const chosen = new Set();
  while (chosen.size < s) chosen.add(draw(N));
  const rows = [...chosen];
  const used = new Set(), cols = [];
  for (let j=0; j<s; j++) {
    const constraints = [];
    for (let i=0; i<s; i++) {
      if (pattern[i][j]) constraints.push([rows[i],pattern[i][j]]);
    }
    let count = 0, representative;
    for (let c=0; c<n && count<s; c++) {
      if (!constraints.every(([r,sign]) => host[r][c]===sign)) continue;
      count++;
      if (representative===undefined && !used.has(c)) representative=c;
    }
    if (count<s) return null;
    used.add(representative);
    cols.push(representative);
  }
  return {rows,cols};
}
module.exports = { sparseWitness, randomTrial };
