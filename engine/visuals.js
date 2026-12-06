// visuals.js - Fraction bar and area-model SVG renderers.
const sp = () => SAY[st.lang] || SAY.hg;
/* ---------- visuals ---------- */
const bar = (n, d, col = "#6C4CFF", lab) => {
  const w = 220,
    h = 34,
    s = w / d;
  let o = `<svg width="${w}" height="${h + 2}">`;
  for (let i = 0; i < d; i++)
    o += `<rect x="${i * s + 1}" y="1" width="${s - 2}" height="${h}" rx="6" fill="${i < n ? col : "#F1E3C2"}" stroke="#1B1534" stroke-width="2.5"/>`;
  return `<div>${o}</svg><div class="cap">${lab || n + "/" + d}</div></div>`;
};
const area = (a, b, c, d) => {
  const W = 150,
    H = 150,
    cw = W / b,
    rh = H / d;
  let o = `<svg width="${W}" height="${H}">`;
  for (let i = 0; i < b; i++)
    for (let j = 0; j < d; j++) {
      const inA = i < a,
        inC = j < c;
      o += `<rect x="${i * cw + 1}" y="${j * rh + 1}" width="${cw - 2}" height="${rh - 2}" rx="3" fill="${inA && inC ? "#1FBF86" : inA ? "#B9A8FF" : inC ? "#9BE3F7" : "#F1E3C2"}"/>`;
    }
  return `<div>${o}</svg><div class="cap">purple ${a}/${b} across, blue ${c}/${d} down, green = both</div></div>`;
};
