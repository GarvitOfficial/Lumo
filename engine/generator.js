// generator.js - Procedural question generator: one correct answer plus distractors tagged by misconception.
let QID = 0;
function gen(sk, story) {
  const g = gen0(sk, story);
  g.id = ++QID;
  return g;
}
function gen0(sk, story) {
  let p = {},
    o = [],
    vis = "",
    vis2 = "";
  if (sk === "eq") {
    const b = R(2, 6),
      a = R(1, b - 1),
      k = R(2, 5),
      D = b * k,
      N = a * k;
    p = { a, b, k, D, N };
    o = [
      { t: fr(N, D), ok: 1 },
      { t: fr(a + D - b, D), m: "eqadd" },
      { t: fr(a, D), m: "keeptop" },
      { t: fr(a + k, D), m: null },
      { t: fr(N + 1, D), m: null },
    ];
    vis = bar(a, b, "#6C4CFF", a + "/" + b) + bar(0, D, "#1FBF86", "?/" + D);
    vis2 = bar(a, b) + bar(N, D, "#1FBF86", N + "/" + D);
  } else if (sk === "same") {
    const d = R(5, 12),
      a = R(1, d - 3),
      b = R(1, d - a - 1),
      s = a + b;
    p = { a, b, d, s };
    o = [
      { t: fr(s, d), ok: 1 },
      { t: fr(s, 2 * d), m: "addden" },
      { t: fr(s, s), m: null },
      { t: fr(a * b, d), m: null },
      { t: fr(s + 1, d), m: null },
    ];
    vis = bar(a, d) + bar(b, d, "#4CC9F0");
    vis2 = bar(s, d, "#1FBF86", s + "/" + d);
  } else if (sk === "diff") {
    const [b, d] = pick(coprime)
      .slice()
      .sort(() => Math.random() - 0.5);
    let a, c;
    do a = R(1, b - 1);
    while (gcd(a, b) > 1);
    do c = R(1, d - 1);
    while (gcd(c, d) > 1);
    const bd = b * d,
      ad = a * d,
      cb = c * b,
      s = ad + cb;
    p = { a, b, c, d, bd, ad, cb, s };
    o = [
      { t: fr(s, bd), ok: 1 },
      { t: fr(a + c, b + d), m: "both" },
      { t: fr(a + c, bd), m: "noscale" },
      { t: fr(s, b + d), m: null },
      { t: fr(s + 1, bd), m: null },
    ];
    vis = bar(a, b) + bar(c, d, "#4CC9F0");
    vis2 =
      bar(ad, bd, "#6C4CFF", ad + "/" + bd) +
      bar(cb, bd, "#4CC9F0", cb + "/" + bd);
  } else if (sk === "mul") {
    const b = R(2, 7),
      d = R(2, 7);
    const a = R(1, b - 1),
      c = R(1, d - 1);
    const n = a * c,
      m = b * d;
    p = { a, b, c, d, n, m };
    o = [
      { t: fr(n, m), ok: 1 },
      { t: fr(a * d, b * c), m: "flip" },
      { t: fr(n, b + d), m: "mixmul" },
      { t: fr(a + c, b + d), m: "both" },
      { t: fr(n + 1, m), m: null },
    ];
    vis = area(a, b, c, d);
    vis2 = vis;
  } else {
    let a, b, c, d, x, y;
    do {
      b = R(2, 9);
      d = R(2, 9);
      a = R(1, b - 1);
      c = Math.random() < 0.5 ? a : R(1, d - 1);
      x = a / b;
      y = c / d;
    } while (b === d || Math.abs(x - y) < 0.01 || c >= d);
    const big = x > y ? fr(a, b) : fr(c, d);
    p = { a, b, c, d, x: x.toFixed(2), y: y.toFixed(2), big };
    const wrongIsBigDen = x > y ? d > b : b > d;
    o = [
      {
        t: fr(a, b),
        ok: x > y,
        m: x > y ? undefined : b > d ? "denbig" : null,
      },
      {
        t: fr(c, d),
        ok: y > x,
        m: y > x ? undefined : d > b ? "denbig" : null,
      },
      { t: "They are equal", m: null },
    ];
    vis = bar(a, b) + bar(c, d, "#4CC9F0");
    vis2 = vis;
    o = o.map((z) => ({ t: z.t, ok: z.ok ? 1 : 0, m: z.ok ? undefined : z.m }));
    return { sk, p, o: shuf(o), vis, vis2, story: false };
  }
  const seen = new Set();
  o = o.filter((z) => {
    if (seen.has(z.t)) return false;
    seen.add(z.t);
    return true;
  });
  const good = o.filter((z) => z.ok),
    bad = o.filter((z) => !z.ok);
  bad.sort((x, y) => (y.m ? 1 : 0) - (x.m ? 1 : 0));
  return {
    sk,
    p,
    o: shuf([...good, ...bad.slice(0, 3)]),
    vis,
    vis2,
    story: !!(story && STORY[sk]),
  };
}
/* ---------- state ---------- */
