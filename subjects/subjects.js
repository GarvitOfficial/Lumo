// subjects.js - Subject registry, past-paper parser, PYQ tagging, localStorage persistence.
function initSubs() {
  st.subs = PRE.map((s) => ({
    ...s,
    topics: s.builtin ? [] : mkTopics(s.id),
    papers:
      s.id === "pct"
        ? [
            { name: "End-sem 2023", text: PAPER23 },
            { name: "End-sem 2024", text: SAMPLE },
          ]
        : [],
    verified: false,
    pyq: [],
    best: null,
  }));
  st.subs.forEach((s) => {
    if (s.papers.length) retag(s);
  });
  load();
}
const PAPER23 = `Q1. What is 35% of 200?\nA) 65\nB) 70\nC) 75\nD) 85\nAnswer: B\n\nQ2. A phone priced at 12000 gets a 15% discount. What is the discount amount?\nA) 1500\nB) 1800\nC) 1200\nD) 2000\nAnswer: B\n\nQ3. A population falls from 800 to 640. What is the percentage decrease?\nA) 16%\nB) 20%\nC) 25%\nD) 80%\nAnswer: B\n\nQ4. What is 8% of 250?\nA) 20\nB) 25\nC) 18\nD) 22\nAnswer: A\n\nQ5. After a 20% increase a salary becomes 7200. What was the original salary?\nA) 6000\nB) 5760\nC) 6400\nD) 8640\nAnswer: A\n\nQ6. A price drops from 500 to 450. What is the percentage decrease?\nA) 5%\nB) 10%\nC) 11%\nD) 50%\nAnswer: B`;
function parsePaper(text) {
  const out = [];
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  for (const b of blocks) {
    const lines = b.split("\n").map((l) => l.trim());
    const opts = {};
    let ans = null;
    const qs = [];
    for (const l of lines) {
      let m = l.match(/^\(?([A-D])[\.\)]\s*(.+)$/i);
      if (m && qs.length) {
        opts[m[1].toUpperCase()] = m[2];
        continue;
      }
      m = l.match(/^answer\s*[:\-]?\s*\(?([A-D])/i);
      if (m) {
        ans = m[1].toUpperCase();
        continue;
      }
      qs.push(l.replace(/^(?:Q(?:uestion)?\.?\s*)?\d+[\.\):]\s*/i, ""));
    }
    if (Object.keys(opts).length >= 3 && ans && opts[ans]) {
      const L = Object.keys(opts).sort();
      out.push({
        q: qs.join(" "),
        opts: L.map((k) => opts[k]),
        ans: L.indexOf(ans),
        note: "Correct answer: " + opts[ans] + ".",
        src: "pyq",
      });
    }
  }
  return out;
}
function retag(s) {
  s.pyq = [];
  s.papers.forEach((p) => {
    p.qs = parsePaper(p.text);
    p.qs.forEach((q) => {
      q.paper = p.name;
      const t = q.q.toLowerCase();
      let best = null,
        bs = 0;
      s.topics.forEach((tp) => {
        const kws =
          tp.kw ||
          tp.name
            .toLowerCase()
            .split(/\W+/)
            .filter((w) => w.length > 3);
        let sc = 0;
        kws.forEach((k) => {
          if (t.includes(k.toLowerCase())) sc++;
        });
        if (sc > bs) {
          bs = sc;
          best = tp;
        }
      });
      q.topic = best ? best.name : "Untagged";
      s.pyq.push(q);
    });
  });
}
function load() {
  try {
    const j = JSON.parse(localStorage.getItem("lumo2") || "{}");
    if (j.name) st.name = j.name;
    if (j.lang) st.lang = j.lang;
    if (j.level) st.level = j.level;
    st.voice = !!j.voice;
    st.aikey = j.aikey || "";
    (j.custom || []).forEach((c) => {
      const s = { ...c, papers: c.papers || [] };
      retag(s);
      st.subs.push(s);
    });
  } catch (e) {}
}
function save() {
  try {
    localStorage.setItem(
      "lumo2",
      JSON.stringify({
        name: st.name,
        lang: st.lang,
        level: st.level,
        voice: st.voice,
        aikey: st.aikey,
        custom: st.subs
          .filter((s) => s.custom)
          .map((s) => ({
            id: s.id,
            name: s.name,
            icon: s.icon,
            custom: 1,
            topics: s.topics.map((t) => ({ name: t.name, on: t.on, kw: t.kw })),
            papers: s.papers.map((p) => ({ name: p.name, text: p.text })),
          })),
      }),
    );
  } catch (e) {}
}
/* ---- AI (optional, needs the user's own key) ---- */
