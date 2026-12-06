// render.js - Skill rings, side panel, stepper and the main phase renderer.
const ring = (f, col) => {
  const r = 19,
    c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 46 46"><circle cx="23" cy="23" r="${r}" fill="none" stroke="#EADDBF" stroke-width="6"/><circle cx="23" cy="23" r="${r}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c * f} ${c}" transform="rotate(-90 23 23)" style="transition:stroke-dasharray .6s"/><text x="23" y="27" text-anchor="middle" fill="#1B1534" font-size="11" font-weight="700">${Math.round(f * 100)}</text></svg>`;
};
const pct = (b) => {
  let c = 0,
    t = 0;
  for (const k in b) {
    c += b[k][0];
    t += b[k][1];
  }
  return t ? c / t : 0;
};
function skillFrac(id) {
  if (st.phase === "proof")
    return st.post[id][1] ? st.post[id][0] / st.post[id][1] : 0;
  if (
    st.pre[id][1] === 0 &&
    st.phase !== "setup" &&
    ["setup", "diag"].includes(st.phase)
  )
    return 0;
  let f = st.pre[id][1] ? st.pre[id][0] / st.pre[id][1] : 0;
  if (st.mastered[id]) f = 1;
  else if (st.streak[id]) f = Math.max(f, st.streak[id] / 3);
  return f;
}
function renderSide() {
  if (st.gs && ["syl", "gload", "gq", "gteach", "gsum"].includes(st.phase)) {
    gSide();
    return;
  }
  const cur = st.phase === "learn" ? curSkill() : null;
  $("map").innerHTML = SK.map((s) => {
    const f = skillFrac(s.id);
    const col = f >= 0.99 ? "#1FBF86" : f >= 0.5 ? "#FF9F1C" : "#6C4CFF";
    return `<div class="sk ${cur === s.id ? "cur" : ""}">${ring(f, col)}<div><b>${s.name}</b><small>${s.d}</small></div></div>`;
  }).join("");
  const pre = pct(st.pre),
    post = pct(st.post);
  const preDone = ["diagres", "learn", "post", "proof"].includes(st.phase),
    postDone = st.phase === "proof";
  $("gain").innerHTML =
    `<div class="k">Learning proof</div>` +
    (preDone
      ? `<div style="margin-top:10px;font-size:13px;color:var(--mut)">Before (diagnostic)</div><div class="bar"><i style="width:${pre * 100}%;background:#FF5A5F"></i></div>`
      : `<div class="lead" style="font-size:13px;margin-top:8px">Starts after the quick diagnostic. We measure what you know before, then test again on new questions after.</div>`) +
    (postDone
      ? `<div style="font-size:13px;color:var(--mut)">After (fresh questions, no help)</div><div class="bar"><i style="width:${post * 100}%;background:#1FBF86"></i></div>`
      : preDone
        ? `<div style="font-size:13px;color:var(--mut)">After</div><div class="bar"><i style="width:0"></i></div><div style="font-size:12.5px;color:var(--mut)">Unlocks when you finish learning</div>`
        : "");
}
function renderSteps() {
  const o = [
    ["diag", "1  Diagnose"],
    ["learn", "2  Learn"],
    ["post", "3  Prove"],
  ];
  const idx = {
    setup: -1,
    home: -1,
    syl: -1,
    gload: 0,
    diag: 0,
    diagres: 0,
    learn: 1,
    post: 2,
    proof: 3,
    gteach: 1,
    gsum: 3,
    gq: st.g && st.g.stage === "final" ? 2 : 0,
  }[st.phase];
  $("steps").innerHTML = o
    .map(
      (x, i) =>
        `<div class="step ${i === idx ? "on" : i < idx ? "done" : ""}">${x[1]}</div>`,
    )
    .join("");
}
function progBar() {
  const n = st.queue.length;
  return `<div class="prog">${st.queue.map((_, i) => `<i class="${i < st.qi ? "d" : ""}"></i>`).join("")}</div>`;
}
function qCard(q, mode) {
  const lang = st.lang;
  const body = (q.story ? STORY[q.sk][lang] : PROMPT[q.sk][lang])(q.p);
  const dis = mode === "learn" && st.fb;
  return `<div class="q">${body}</div><div class="vis">${q.vis}</div><div class="opts">${q.o.map((o, i) => `<button style="--i:${i}" class="opt ${dis && o.ok ? "ok" : ""} ${dis && q.pick === i && !o.ok ? "bad" : ""}" ${dis ? "disabled" : ""} onclick="${mode === "learn" ? "answerLearn" : "answerTest"}(${i})">${o.t}</button>`).join("")}</div>`;
}
function tutorBubble(h, cls, extra = "") {
  return `<div class="tutor"><div class="av">★</div><div class="bub ${cls || ""}">${h}${extra}</div></div>`;
}
function render() {
  renderSteps();
  renderSide();
  const m = $("main");
  const p = st.phase;
  const key = p + (st.cur ? st.cur.id : "");
  if (key !== lastKey) {
    lastKey = key;
    if (["diag", "post", "learn"].includes(p) && st.voice && p !== "learn")
      setTimeout(sayFrac, 300);
    m.classList.remove("enter");
    void m.offsetWidth;
    m.classList.add("enter");
    if (p === "home") lumo("happy", sp().hi(st.name || "friend"));
    else if (p === "diag" && st.qi === 0) lumo("think", sp().diag);
    else if (p === "diag" || p === "post")
      lumo(mood === "sad" ? "idle" : mood, sayTxt);
    else if (p === "diagres") lumo("think", sp().res);
    else if (p === "proof") {
      const a = Math.round(pct(st.pre) * 100),
        b = Math.round(pct(st.post) * 100);
      lumo(b > a ? "cheer" : "think", b > a ? sp().proof(a, b) : sp().proofLow);
    } else if (p === "learn") lumo("idle", sayTxt);
  }
  if (extra(p)) {
    window.scrollTo && 0;
    return;
  }
  if (p === "setup") {
    m.innerHTML = `<span class="pill">Fractions, Class 6 to 8</span><h2 style="margin-top:14px">Learn it. Then <u>prove it.</u></h2><p class="lead">Lumo finds exactly where you are stuck, explains the mistake in your language at your level, and keeps going until you get it right three times in a row. Then it tests you on brand new questions with no help, so you see real proof that you learned.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:24px;max-width:640px"><div><div class="k" style="margin-bottom:8px">Your name</div><input id="nm" placeholder="Garvit" value="${st.name}"></div>
<div><div class="k" style="margin-bottom:8px">Explain in</div><select id="lg"><option value="hg" ${st.lang === "hg" ? "selected" : ""}>Hinglish</option><option value="en" ${st.lang === "en" ? "selected" : ""}>English</option><option value="hi" ${st.lang === "hi" ? "selected" : ""}>हिन्दी</option></select></div>
<div style="grid-column:1/3"><div class="k" style="margin-bottom:8px">Your level</div><div class="seg"><button class="btn ${st.level === "beginner" ? "sel" : ""}" onclick="st.level='beginner';render()">Beginner: use real-life examples</button><button class="btn ${st.level === "confident" ? "sel" : ""}" onclick="st.level='confident';render()">Confident: short rules only</button></div></div></div>
<div class="row"><button class="btn pri" onclick="st.name=$('nm').value||'friend';st.lang=$('lg').value;st.t0=Date.now();startTest('diag')">Start 2-minute diagnostic</button></div>`;
    const nm = $("nm");
    return;
  }
  if (p === "diag" || p === "post") {
    m.innerHTML = `<span class="pill">${p === "diag" ? "Diagnostic: no hints, no feedback yet" : "Proof test: new questions, no help"}</span>${progBar()}${p === "post" ? "" : ""}${qCard(st.cur, "test")}`;
    return;
  }
  if (p === "diagres") {
    const bad = Object.keys(st.preM);
    const weak = SK.filter((s) => st.pre[s.id][0] < 2);
    m.innerHTML = `<span class="pill">Diagnosis</span><h2 style="margin-top:14px">${st.name}, here is exactly where you are stuck</h2>
<table><tr><th>Skill</th><th>Score</th><th>Status</th></tr>${SK.map((s) => {
      const c = st.pre[s.id][0];
      return `<tr><td>${s.name}</td><td>${c}/2</td><td><span class="badge ${c === 2 ? "b-ok" : c === 1 ? "b-wa" : "b-er"}">${c === 2 ? "Strong" : c === 1 ? "Shaky" : "Needs work"}</span></td></tr>`;
    }).join("")}</table>
${bad.length ? `<div class="k" style="margin-top:20px">Misconceptions I spotted</div>${bad.map((k) => `<div class="tutor"><div class="av">!</div><div class="bub r"><b>${MLAB[k]}</b><div style="margin-top:6px;color:var(--mut)">${L.en.M[k].w}</div></div></div>`).join("")}` : `<p class="lead">No clear misconceptions found, just a few slips.</p>`}
<div class="row"><button class="btn pri" onclick="startLearn()">${weak.length ? "Fix these with me" : "Go to proof test"}</button></div>`;
    return;
  }
  if (p === "learn") {
    const q = st.cur,
      sk = SK.find((s) => s.id === q.sk),
      t = T();
    const n = st.streak[q.sk] || 0;
    let fbh = "";
    if (st.fb) {
      if (st.fb.ok) {
        fbh = tutorBubble(
          t.ok[R(0, 2)] +
            (st.fb.assisted
              ? " (you used a hint, so this one does not count toward mastery)"
              : ""),
          "g",
        );
      } else {
        const mm = st.fb.m,
          info = mm ? t.M[mm] : null,
          steps = t.S[q.sk](q.p);
        fbh = tutorBubble(
          `${t.wrong}<div style="margin-top:10px">${info ? info.w : t.gen}</div><div class="vis">${q.vis2}</div><b>${t.steps}</b><ol>${steps.map((x) => `<li>${x}</li>`).join("")}</ol>`,
          "r",
          info && (st.level === "beginner" || st.wrongRun >= 2)
            ? `<div class="an"><b>${t.an}:</b> ${info.a}</div>`
            : "",
        );
      }
    }
    const hs = !st.fb ? T().S[q.sk](q.p).slice(0, st.hintShown) : [];
    m.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><span class="pill">${sk.name}</span><span class="k">Mastery streak ${[0, 1, 2].map((i) => (i < n ? "●" : "○")).join(" ")}</span></div>${qCard(q, "learn")}
${hs.length ? tutorBubble(`<b>${t.hint}</b><ol>${hs.map((x) => `<li>${x}</li>`).join("")}</ol>`) : ""}${fbh}
<div class="row">${!st.fb ? `<button class="btn" onclick="hint()">${t.hint}</button>` : `<button class="btn pri" onclick="afterFb()">${st.fb.ok ? (st.mastered[q.sk] ? "Next skill" : "Next question") : t.fresh}</button>`}${st.fb && st.fb.ok && st.mastered[q.sk] ? `<span class="badge b-ok">${t.mast(sk.name).replace(/<[^>]+>/g, "")}</span>` : ""}<button class="btn" style="margin-left:auto" onclick="startTest('post')">Skip to proof test</button></div>${askBox()}`;
    return;
  }
  if (p === "proof") {
    const preP = pct(st.pre),
      postP = pct(st.post),
      gain = preP >= 1 ? 1 : Math.max(0, (postP - preP) / (1 - preP));
    const mins = Math.max(1, Math.round((st.done - st.t0) / 60000));
    const fixed = Object.keys(st.preM).filter((k) => !st.postM[k]),
      still = Object.keys(st.postM);
    m.innerHTML = `<span class="pill">Proof of learning for ${st.name}</span><h2 style="margin-top:14px">${postP > preP ? "You went from " + Math.round(preP * 100) + "% to " + Math.round(postP * 100) + "%" : "Your result: " + Math.round(postP * 100) + "%"}</h2>
<p class="lead">Measured on brand new questions, with no hints and no feedback, including word problems you had not seen. Not time spent, not lessons clicked.</p>
<div class="big"><div><span class="k">Before</span><b style="color:var(--er)">${Math.round(preP * 100)}%</b></div><div><span class="k">After</span><b style="color:var(--ok)">${Math.round(postP * 100)}%</b></div><div><span class="k">Learning gain</span><b style="color:var(--ac2)">${Math.round(gain * 100)}%</b></div></div>
<table><tr><th>Skill</th><th>Before</th><th>After</th><th>Verdict</th></tr>${SK.map(
      (s) => {
        const a = st.pre[s.id][0],
          b = st.post[s.id][0];
        return `<tr><td>${s.name}</td><td>${a}/2</td><td>${b}/2</td><td><span class="badge ${b === 2 ? "b-ok" : b === 1 ? "b-wa" : "b-er"}">${b === 2 ? (a < 2 ? "Learned" : "Confirmed") : b === 1 ? "Almost, revisit" : "Not yet"}</span></td></tr>`;
      },
    ).join("")}</table>
<div class="k" style="margin-top:22px">Misconceptions</div><div style="margin-top:8px;line-height:1.9;font-size:14.5px">${fixed.map((k) => `<span class="badge b-ok">Fixed</span> ${MLAB[k]}<br>`).join("")}${still.map((k) => `<span class="badge b-er">Still there</span> ${MLAB[k]}<br>`).join("")}${!fixed.length && !still.length ? "None detected" : ""}</div>
<p class="lead" style="font-size:13.5px">Session: ${mins} min, ${st.practice} practice questions, ${st.hints} hints used. ${still.length ? "Next session will target the misconceptions still present, and retest them after a gap to check retention." : "A retention retest after a few days will confirm it stuck."}</p>
<div class="k" style="margin-top:22px">Your revision notes</div><div class="notes">${
      Object.keys(st.preM)
        .map(
          (k) =>
            `<div class="nt2"><b>${MLAB[k]}</b><ul><li>${L[st.lang].M[k].w}</li></ul></div>`,
        )
        .join("") ||
      '<div class="lead" style="font-size:14px">No misconceptions to note. Rule of thumb: bottoms say piece size, tops count pieces.</div>'
    }</div><div class="row"><button class="btn pri" onclick="window.print()">Save proof report as PDF</button><button class="btn" onclick="goHome()">Back to subjects</button></div>`;
  }
}
/* ---------- optional: ask the tutor anything (needs your own API key) ---------- */
