// utils.js - Small DOM and math helpers used everywhere.
const $ = (id) => document.getElementById(id);
const gcd = (a, b) => (b ? gcd(b, a % b) : a),
  R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  pick = (a) => a[R(0, a.length - 1)];
const shuf = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = R(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const fr = (n, d) => `<span class="fr"><i>${n}</i><i>${d}</i></span>`;
