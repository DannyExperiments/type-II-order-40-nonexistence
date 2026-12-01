// Run with node. Exact arithmetic sanity checks for Q4363.
const assert = require("node:assert/strict");

function parameters(teams, teamSize) {
  const branching = (teams - 1) / (teamSize - 1);
  assert(Number.isInteger(branching));
  return {
    valency: (teams - 1) * teamSize / 2,
    crossPaths: (teams - 2) * teamSize / 4,
    withinPaths: branching * teamSize ** 2 / 4,
    skewSquare: branching * teamSize ** 2,
    restrictionDimension: teams * (teamSize - 1),
  };
}

const positive = parameters(4, 4);
const steps = new Set(["0,1", "1,0", "1,1", "1,2", "2,3", "3,1"]);
const vertices = Array.from({ length: 16 }, (_, i) => [i >> 2, i % 4]);
const team = ([x, y]) => 2 * (x % 2) + y % 2;
const A = vertices.map(([x, y]) => vertices.map(([u, v]) => Number(steps.has([(u - x + 4) % 4, (v - y + 4) % 4].join(",")))));
const S = A.map((row, i) => row.map((a, j) => a - A[j][i]));
for (let i = 0; i < 16; i++) {
  assert.equal(A[i].reduce((a, b) => a + b, 0), positive.valency);
  for (let j = 0; j < 16; j++) {
    const same = Number(team(vertices[i]) === team(vertices[j]));
    const diagonal = Number(i === j);
    assert.equal(A[i][j] + A[j][i], 1 - same);
    const count = (B, C) => B[i].reduce((sum, b, k) => sum + b * C[k][j], 0);
    assert.equal(count(A, A), positive.crossPaths * (1 - same) + positive.withinPaths * (same - diagonal));
    assert.equal(count(S, S), positive.skewSquare * (same / 4 - diagonal));
  }
}

const target = parameters(10, 4);
assert.deepEqual(target, {
  valency: 18, crossPaths: 8, withinPaths: 12, skewSquare: 48, restrictionDimension: 30,
});
let determinant = BigInt(target.skewSquare) ** BigInt(target.restrictionDimension / 2);
let exponent = 0;
while (determinant % 3n === 0n) {
  determinant /= 3n;
  exponent++;
}
assert.equal(exponent, 15);
assert.equal(exponent % 2, 1);
console.log({ target, hypotheticalDeterminantThreeAdicValuation: exponent, checkedPositiveControl: "(4,4)" });
