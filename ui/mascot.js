// mascot.js - Lumo mascot: moods, mouth shapes, skins, confetti and eye tracking.
const MOUTH = {
  idle: "M82 112 Q100 124 118 112",
  happy: "M76 106 Q100 140 124 106 Z",
  sad: "M82 120 Q100 106 118 120",
  think: "M94 114 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0",
  cheer: "M72 104 Q100 148 128 104 Z",
};
let mood = "idle",
  sayTxt = "";
function lumo(m, txt) {
  mood = m;
  if (txt !== undefined) sayTxt = txt;
  const el = $("mas");
  if (!el) return;
  el.className = "mas m-" + m;
  void el.offsetWidth;
  el.innerHTML = `<div class="say" id="saybox">${sayTxt || "&nbsp;"}</div><svg id="lumo" viewBox="0 0 200 200" onclick="lumo('happy','Hehe, gudgudi!')">
<ellipse cx="100" cy="186" rx="52" ry="8" fill="rgba(27,21,52,.18)"/>
<g class="bulb"><line x1="100" y1="44" x2="100" y2="22" stroke="#1B1534" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="16" r="10" fill="#fff" stroke="#1B1534" stroke-width="4"/><path d="M96 16h8" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/></g>
<g class="body"><path d="M44 120 C40 70 70 44 100 44 C130 44 160 70 156 120 C154 156 130 176 100 176 C70 176 46 156 44 120Z" fill="#FFC93C" stroke="#1B1534" stroke-width="5"/>
<path d="M62 78 Q72 60 90 56" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
<g id="eyes"><circle cx="77" cy="90" r="17" fill="#fff" stroke="#1B1534" stroke-width="4"/><circle cx="123" cy="90" r="17" fill="#fff" stroke="#1B1534" stroke-width="4"/>
<circle class="pup" cx="77" cy="92" r="8" fill="#1B1534"/><circle class="pup" cx="123" cy="92" r="8" fill="#1B1534"/>
<ellipse class="lid" cx="77" cy="90" rx="18" ry="18" fill="#FFC93C" stroke="#1B1534" stroke-width="4"/><ellipse class="lid" cx="123" cy="90" rx="18" ry="18" fill="#FFC93C" stroke="#1B1534" stroke-width="4"/></g>
${m === "sad" ? '<path d="M62 70 L90 76 M138 70 L110 76" stroke="#1B1534" stroke-width="4" stroke-linecap="round"/><path d="M146 112 q8 14 0 20 q-8 -6 0 -20z" fill="#4CC9F0" stroke="#1B1534" stroke-width="3"/>' : ""}
${m === "think" ? '<path d="M64 74 L90 70 M110 66 L136 72" stroke="#1B1534" stroke-width="4" stroke-linecap="round"/>' : ""}
<ellipse cx="62" cy="116" rx="9" ry="6" fill="#FF6B57" opacity=".7"/><ellipse cx="138" cy="116" rx="9" ry="6" fill="#FF6B57" opacity=".7"/>
<path d="${MOUTH[m]}" fill="${m === "happy" || m === "cheer" ? "#1B1534" : "none"}" stroke="#1B1534" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
${m === "happy" || m === "cheer" ? '<path d="M90 120 Q100 130 110 120" fill="#FF6B57"/>' : ""}
<path d="M44 130 Q26 138 30 154" stroke="#1B1534" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M156 130 Q174 ${m === "cheer" ? "96" : "138"} 170 ${m === "cheer" ? "80" : "154"}" stroke="#1B1534" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`;
  applyMas();
  if (m === "cheer") {
    const r = ($("lumo") || $("mas")).getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + 30);
  }
}
const MAS = [
  { n: "Lumo", f: 0 },
  { n: "Mint", f: 100 },
  { n: "Berry", f: 240 },
  { n: "Coral", f: 330 },
];
function applyMas() {
  const s = $("lumo");
  if (!s) return;
  const c = localStorage.getItem("lumoMasC") || "0",
    img = localStorage.getItem("lumoMasImg");
  const f = (MAS[+c] || MAS[0]).f;
  s.style.filter = f ? `hue-rotate(${f}deg)` : "";
  if (img && c === "img") {
    s.style.display = "none";
    let i = $("masimg");
    if (!i) {
      i = document.createElement("img");
      i.id = "masimg";
      i.className = "masimg";
      s.parentNode.insertBefore(i, s);
    }
    i.src = img;
  } else {
    const i = $("masimg");
    if (i) i.remove();
    s.style.display = "";
  }
}
function pickMas(c) {
  localStorage.setItem("lumoMasC", c);
  applyMas();
  mascotRow();
  lumo("happy", "New look, same brain!");
}
function upMas(inp) {
  const f = inp.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 200;
      const x = c.getContext("2d");
      const s = Math.min(im.width, im.height);
      x.drawImage(
        im,
        (im.width - s) / 2,
        (im.height - s) / 2,
        s,
        s,
        0,
        0,
        200,
        200,
      );
      try {
        localStorage.setItem("lumoMasImg", c.toDataURL("image/jpeg", 0.85));
        pickMas("img");
      } catch (e) {
        alert("Could not save image");
      }
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
}
function mascotRow() {
  const e = $("masrow");
  if (!e) return;
  const c = localStorage.getItem("lumoMasC") || "0";
  e.innerHTML =
    MAS.map(
      (m, i) =>
        `<button class="mpick ${c == i ? "on" : ""}" onclick="pickMas('${i}')"><span style="filter:hue-rotate(${m.f}deg)" class="mdot"></span>${m.n}</button>`,
    ).join("") +
    `<label class="mpick ${c === "img" ? "on" : ""}">Upload your own<input type="file" accept="image/*" style="display:none" onchange="upMas(this)"></label>`;
}
function confetti(x, y) {
  const C = ["#FFC93C", "#FF6B57", "#2FD69A", "#6C4CFF", "#4CC9F0"];
  for (let i = 0; i < 46; i++) {
    const d = document.createElement("i");
    d.className = "cf";
    d.style.cssText = `left:${x}px;top:${y}px;background:${C[i % 5]};--x:${(Math.random() - 0.5) * 520}px;--y:${Math.random() * 420 - 120}px;--r:${Math.random() * 900}deg;border-radius:${i % 3 ? "2px" : "50%"}`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 1700);
  }
}
document.addEventListener("mousemove", (e) => {
  const l = $("lumo");
  if (!l) return;
  const r = l.getBoundingClientRect(),
    cx = r.left + r.width / 2,
    cy = r.top + r.height / 2,
    a = Math.atan2(e.clientY - cy, e.clientX - cx),
    d = Math.min(5, Math.hypot(e.clientX - cx, e.clientY - cy) / 60);
  document.querySelectorAll("#lumo .pup").forEach((p) => {
    p.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`;
  });
});
