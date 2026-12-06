// syllabus.js - Generic subject flow: syllabus editing, PYQ upload, diagnostic, teach, final quiz, summary.
function goHome() {
  st.phase = "home";
  st.gs = null;
  st.cur = null;
  render();
}
function openSub(id) {
  const s = st.subs.find((x) => x.id === id);
  if (s.builtin) {
    st.name = st.name || "friend";
    st.t0 = Date.now();
    SK.forEach((k) => {
      st.pre[k.id] = [0, 0];
      st.post[k.id] = [0, 0];
    });
    st.preM = {};
    st.postM = {};
    st.practice = 0;
    st.hints = 0;
    st.mastered = {};
    st.streak = {};
    startTest("diag");
    sayFrac();
    return;
  }
  st.gs = s;
  st.g = null;
  st.phase = "syl";
  render();
}
function addSub() {
  const n = $("ns").value.trim();
  if (!n) return;
  const s = {
    id: "c" + Date.now(),
    name: n,
    icon: "+",
    custom: 1,
    topics: [],
    papers: [],
    pyq: [],
    best: null,
  };
  st.subs.push(s);
  save();
  openSub(s.id);
}
/* ---- generic quiz engine ---- */
const shuf2 = (a) => shuf(a);
function qOpts(q) {
  const idx = shuf2(q.opts.map((_, i) => i));
  return { ...q, opts: idx.map((i) => q.opts[i]), ans: idx.indexOf(q.ans) };
}
async function startG() {
  const s = st.gs;
  st.gerr = "";
  st.phase = "gload";
  render();
  const tps = s.topics.filter((t) => t.on);
  const g = {
    stage: "diag",
    diag: [],
    final: [],
    i: 0,
    ans: [],
    pre: {},
    post: {},
    bank: {},
    fin: [],
  };
  try {
    for (const t of tps) {
      let bank = (t.bank || []).slice();
      bank = bank.concat(s.pyq.filter((q) => q.topic === t.name));
      if (!bank.length && aiOn()) {
        bank = await aiQuestions(s, t, 4);
      }
      bank = shuf2(bank);
      if (!bank.length) continue;
      g.bank[t.name] = bank;
      const k = Math.max(1, Math.ceil(bank.length / 2));
      bank
        .slice(0, k)
        .forEach((q) => g.diag.push({ ...qOpts(q), topic: t.name }));
      g.bank[t.name] = { d: bank.slice(0, k), f: bank.slice(k) };
    }
    if (!g.diag.length) {
      st.gerr =
        "No questions for the selected topics. Upload a past paper, or switch on AI in Settings.";
      st.phase = "syl";
      render();
      return;
    }
    g.diag = shuf2(g.diag);
    g.qs = g.diag;
    st.g = g;
    st.phase = "gq";
    render();
    sayQ(g.qs[0]);
  } catch (e) {
    st.gerr = "AI error: " + e.message;
    st.phase = "syl";
    render();
  }
}
function gAnswer(i) {
  const g = st.g,
    q = g.qs[g.i];
  const b = g.stage === "diag" ? g.pre : g.post;
  b[q.topic] = b[q.topic] || [0, 0];
  b[q.topic][1]++;
  const ok = i === q.ans;
  if (ok) b[q.topic][0]++;
  q.pick = i;
  q.ok = ok;
  g.i++;
  if (g.i >= g.qs.length) {
    g.stage === "diag" ? gTeach() : gSum();
  } else {
    render();
    sayQ(g.qs[g.i]);
  }
}
function gTeach() {
  const g = st.g;
  st.weak = Object.keys(g.pre).filter((t) => g.pre[t][0] < g.pre[t][1]);
  st.phase = "gteach";
  render();
  lumo(
    "think",
    st.weak.length
      ? "These are the topics to fix."
      : "No weak topics. Straight to the final quiz.",
  );
}
function startFinal() {
  const g = st.g;
  const fin = [];
  Object.keys(g.bank).forEach((t) => {
    const b = g.bank[t];
    b.f.forEach((q) => fin.push({ ...qOpts(q), topic: t }));
    const missed = g.diag.filter((q) => q.topic === t && !q.ok);
    const re = missed.length
      ? missed
      : g.diag.filter((q) => q.topic === t).slice(0, 1);
    if (b.f.length < 2)
      re.slice(0, 2 - b.f.length).forEach((q) =>
        fin.push({
          ...qOpts({
            q: q.q,
            opts: q.opts,
            ans: q.ans,
            note: q.note,
            src: q.src,
          }),
          topic: t,
          again: 1,
        }),
      );
  });
  g.qs = shuf2(fin);
  g.stage = "final";
  g.i = 0;
  if (window.speechSynthesis && !st.voice) {
    st.voice = true;
    save();
  }
  st.phase = "gq";
  render();
  sayQ(g.qs[0]);
}
function gSum() {
  st.phase = "gsum";
  const g = st.g;
  const c = (a) => Object.values(a).reduce((x, y) => x + y[0], 0),
    t = (a) => Object.values(a).reduce((x, y) => x + y[1], 0);
  st.gs.best = Math.round((100 * c(g.post)) / Math.max(1, t(g.post)));
  render();
  lumo("cheer", "Done! Your notes are ready.");
}
function gSide() {
  const s = st.gs,
    g = st.g;
  $("map").innerHTML = s.topics
    .filter((t) => t.on)
    .map((t) => {
      const p = g && g.pre[t.name],
        q = g && g.post[t.name];
      const f = q ? q[0] / q[1] : p ? p[0] / p[1] : 0;
      const col = f >= 0.99 ? "#1FBF86" : f >= 0.5 ? "#FF9F1C" : "#6C4CFF";
      return `<div class="sk">${ring(f, col)}<div><b>${esc(t.name)}</b><small>${p ? "Before " + p[0] + "/" + p[1] : "Not tested yet"}${q ? " · After " + q[0] + "/" + q[1] : ""}</small></div></div>`;
    })
    .join("");
  const pc = (a) => {
    let c = 0,
      t = 0;
    for (const k in a) {
      c += a[k][0];
      t += a[k][1];
    }
    return t ? c / t : 0;
  };
  const has =
      (g && Object.keys(g.pre).length && st.phase !== "gq") ||
      (g && g.stage === "final"),
    done = st.phase === "gsum";
  $("gain").innerHTML =
    `<div class="k">Learning proof</div>` +
    (g && (st.phase === "gteach" || g.stage === "final" || done)
      ? `<div style="margin-top:10px;font-size:13px;color:var(--mut)">Before (diagnostic)</div><div class="bar"><i style="width:${pc(g.pre) * 100}%;background:#FF5A5F"></i></div>`
      : `<div class="lead" style="font-size:13px;margin-top:8px">Measured by a diagnostic before and a final quiz after.</div>`) +
    (done
      ? `<div style="font-size:13px;color:var(--mut)">After (final quiz)</div><div class="bar"><i style="width:${pc(g.post) * 100}%;background:#1FBF86"></i></div>`
      : "");
}
/* ---- pages ---- */
function pageHome() {
  const subs = st.subs
    .map(
      (s) =>
        `<div class="sub" onclick="openSub('${s.id}')"><div class="ico">${s.icon || "📘"}</div><b>${esc(s.name)}</b><span>${esc(s.desc || s.topics.length + " topics" + (s.papers.length ? " · " + s.papers.length + " past papers" : ""))}</span>${s.best != null ? `<em>Best proof score ${s.best}%</em>` : "<em>Not started</em>"}</div>`,
    )
    .join("");
  return `<span class="pill">Student profile</span><h2 style="margin-top:12px">Hi${st.name ? " " + esc(st.name) : ""}! What are we <u>learning</u>?</h2>
<div class="prof"><div><div class="k">Name</div><input id="nm" value="${esc(st.name || "")}" placeholder="Garvit" oninput="st.name=this.value;save()"></div>
<div><div class="k">Explain in</div><select onchange="st.lang=this.value;save()"><option value="hg" ${st.lang === "hg" ? "selected" : ""}>Hinglish</option><option value="en" ${st.lang === "en" ? "selected" : ""}>English</option><option value="hi" ${st.lang === "hi" ? "selected" : ""}>हिन्दी</option></select></div>
<div><div class="k">Level</div><select onchange="st.level=this.value;save()"><option value="beginner" ${st.level === "beginner" ? "selected" : ""}>Beginner</option><option value="confident" ${st.level === "confident" ? "selected" : ""}>Confident</option></select></div>
<div><div class="k">Read questions aloud</div><select onchange="st.voice=this.value==='1';save()"><option value="0" ${!st.voice ? "selected" : ""}>Off</option><option value="1" ${st.voice ? "selected" : ""}>On</option></select></div></div>
<div class="k" style="margin-top:22px">Your subjects</div><div class="subs">${subs}<div class="sub add"><div class="ico">＋</div><b>Add your subject</b><input id="ns" placeholder="e.g. Data Structures" onkeydown="if(event.key==='Enter')addSub()"><button class="btn sm" onclick="addSub()">Add</button></div></div>`;
}
function pageSyl() {
  const s = st.gs;
  const ins = insight(s);
  return `<div style="display:flex;justify-content:space-between;align-items:center"><span class="pill">${esc(s.name)}: syllabus and past papers</span><button class="btn sm" onclick="goHome()">← Subjects</button></div>
${st.gerr ? `<div class="bub r" style="margin-top:14px">${esc(st.gerr)}</div>` : ""}
<div class="two"><div><div class="k" style="margin:18px 0 6px">1. Syllabus <span class="badge ${s.verified ? "b-ok" : "b-wa"}">${s.verified ? "Verified by you" : "Check it, then verify"}</span></div>
<div class="tps">${s.topics.map((t, i) => `<label class="tp"><input type="checkbox" ${t.on ? "checked" : ""} onchange="st.gs.topics[${i}].on=this.checked;sylR()"><input class="tn" value="${esc(t.name)}" onchange="st.gs.topics[${i}].name=this.value;retag(st.gs);save();sylR()"><span class="qc">${(t.bank ? t.bank.length : 0) + s.pyq.filter((q) => q.topic === t.name).length} Qs</span><button class="x" onclick="st.gs.topics.splice(${i},1);retag(st.gs);save();sylR()">✕</button></label>`).join("") || '<div class="lead" style="font-size:14px">No topics yet. Add them below' + (aiOn() ? " or fetch with AI." : ", or switch on AI in Settings to fetch the syllabus.") + "</div>"}</div>
<div class="row" style="margin-top:12px"><input id="nt" placeholder="Add a topic" style="max-width:240px" onkeydown="if(event.key==='Enter')addTopic()"><button class="btn sm" onclick="addTopic()">Add</button><button class="btn sm" ${aiOn() ? "" : 'disabled style="opacity:.5"'} onclick="doAiSyl()">Fetch syllabus with AI</button></div>
<div class="lead" style="font-size:12.5px;margin-top:8px">${aiOn() ? "AI is on: syllabus fetch and question generation use your key." : "AI is off: fetching a syllabus needs your key (Settings). Pre-authored subjects already include one."}</div>
<label class="row" style="gap:8px;font-weight:700;font-size:14px;cursor:pointer"><input type="checkbox" style="width:auto;box-shadow:none" ${s.verified ? "checked" : ""} onchange="st.gs.verified=this.checked;sylR()"> I checked this syllabus and it is right for my course</label></div>
<div><div class="k" style="margin:18px 0 6px">2. Past papers (PYQ) <span class="badge b-ok">${s.pyq.length} questions found</span></div>
<div class="papers">${s.papers.map((p, i) => `<div class="pp"><b>${esc(p.name)}</b><span>${p.qs.length} questions parsed</span><button class="x" onclick="st.gs.papers.splice(${i},1);retag(st.gs);save();sylR()">✕</button></div>`).join("") || '<div class="lead" style="font-size:14px">No papers yet.</div>'}</div>
<textarea id="pt" placeholder="Paste a past paper here. Format: Q1. question, A) B) C) D) options, Answer: B" style="width:100%;height:90px"></textarea>
<div class="row" style="margin-top:8px"><input id="pn" placeholder="Paper name, e.g. End-sem 2022" style="max-width:220px"><button class="btn sm" onclick="addPaper()">Add paper</button><label class="btn sm" style="cursor:pointer">Upload .txt<input type="file" id="pf" accept=".txt,.md" multiple style="display:none" onchange="upPapers(this.files)"></label><button class="btn sm" onclick="$('pt').value=SAMPLE;$('pn').value='Sample paper'">Load sample</button></div>
<div class="lead" style="font-size:12.5px;margin-top:8px">Parsed in your browser, no key needed: questions, options and answer keys from text. Each question is tagged to a syllabus topic by keyword match. PDF files are not read yet: export the paper as text.</div></div></div>
${ins}
<div class="row"><button class="btn pri" ${s.verified ? "" : 'disabled style="opacity:.5"'} onclick="startG()">Start diagnostic quiz</button>${s.verified ? "" : '<span class="lead" style="font-size:13px;margin:0">Verify the syllabus first.</span>'}</div>`;
}
function insight(s) {
  if (!s.pyq.length) return "";
  const c = {};
  s.pyq.forEach((q) => {
    c[q.topic] = c[q.topic] || new Set();
    c[q.topic].add(q.paper);
  });
  const cnt = {};
  s.pyq.forEach((q) => (cnt[q.topic] = (cnt[q.topic] || 0) + 1));
  const mx = Math.max(...Object.values(cnt));
  return `<div class="k" style="margin:22px 0 8px">3. Exam pattern insight: what repeats</div><div class="ins">${Object.keys(
    cnt,
  )
    .sort((a, b) => cnt[b] - cnt[a])
    .map(
      (t) =>
        `<div class="ib"><span>${esc(t)}</span><div class="bar"><i style="width:${(cnt[t] / mx) * 100}%;background:${t === "Untagged" ? "#9a94b3" : "#6C4CFF"}"></i></div><em>${cnt[t]} Qs · in ${c[t].size}/${s.papers.length} papers</em></div>`,
    )
    .join("")}</div>`;
}
function sylR() {
  render();
}
function addTopic() {
  const v = $("nt").value.trim();
  if (!v) return;
  st.gs.topics.push({ name: v, on: true, bank: null });
  retag(st.gs);
  save();
  render();
}
async function doAiSyl() {
  const b = event.target;
  b.textContent = "Fetching...";
  try {
    await aiSyllabus(st.gs);
    retag(st.gs);
    st.gs.verified = false;
    st.gerr = "";
  } catch (e) {
    st.gerr = "AI error: " + e.message;
  }
  render();
}
function addPaper() {
  const t = $("pt").value.trim();
  if (!t) return;
  const p = {
    name: $("pn").value.trim() || "Paper " + (st.gs.papers.length + 1),
    text: t,
  };
  p.qs = parsePaper(t);
  if (!p.qs.length) {
    st.gerr =
      "No questions found. Use: Q1. question, A) B) C) D) options, Answer: B";
    render();
    return;
  }
  st.gerr = "";
  st.gs.papers.push(p);
  retag(st.gs);
  save();
  render();
}
function upPapers(fs) {
  [...fs].forEach((f) => {
    const r = new FileReader();
    r.onload = () => {
      const p = { name: f.name.replace(/\.\w+$/, ""), text: String(r.result) };
      p.qs = parsePaper(p.text);
      if (p.qs.length) {
        st.gs.papers.push(p);
        retag(st.gs);
        save();
        render();
      } else {
        st.gerr = "No questions found in " + f.name;
        render();
      }
    };
    r.readAsText(f);
  });
}
function pageGQ() {
  const g = st.g,
    q = g.qs[g.i];
  const n = g.qs.length;
  return `<div style="display:flex;justify-content:space-between;align-items:center"><span class="pill">${g.stage === "diag" ? "Diagnostic: no feedback yet" : "Final quiz: proof of learning"} · ${esc(q.topic)}</span><button class="btn sm" onclick="sayQ({q:st.g.qs[st.g.i].q,opts:st.g.qs[st.g.i].opts});st.voice||speak(st.g.qs[st.g.i].q)">🔊 Read aloud</button></div>
<div class="prog">${g.qs.map((_, i) => `<i class="${i < g.i ? "d" : ""}"></i>`).join("")}</div><div class="q" style="font-size:24px">${esc(q.q)}</div>${q.src === "pyq" ? `<span class="badge b-wa">Past paper: ${esc(q.paper || "")}</span>` : q.src === "ai" ? '<span class="badge b-ok">AI-generated</span>' : ""}
<div class="opts">${q.opts.map((o, i) => `<button style="--i:${i}" class="opt" style="font-size:20px" onclick="gAnswer(${i})"><small style="opacity:.5;margin-right:8px">${"ABCD"[i]}</small>${esc(o)}</button>`).join("")}</div>`;
}
function pageTeach() {
  const g = st.g;
  if (!st.weak.length)
    return `<span class="pill">Learn</span><h2 style="margin-top:12px">No weak topics. Nice.</h2><div class="row"><button class="btn pri" onclick="startFinal()">Go to final quiz</button></div>`;
  return `<span class="pill">Learn: Lumo teaches what you missed</span><h2 style="margin-top:12px">${esc(st.name || "You")}, here is what to fix</h2>${st.weak
    .map((t) => {
      const miss = g.diag.filter((q) => q.topic === t && !q.ok);
      return `<div class="tutor"><div class="av">★</div><div class="bub r"><b>${esc(t)}</b>: you got ${g.pre[t][0]} of ${g.pre[t][1]}${miss.map((q, i) => `<div class="an" style="background:#fff;border-style:solid;margin-top:10px"><b>Q:</b> ${esc(q.q)}<br><b>You chose:</b> ${esc(q.opts[q.pick])}<br><b>Right answer:</b> ${esc(q.opts[q.ans])}<br><b>Why:</b> <span id="why${t.length}_${i}">${esc(q.note)}</span> ${aiOn() ? `<button class="btn sm" style="margin-top:6px" onclick="aiWhy(this,'${i}','${t.replace(/'/g, "\\'")}')">✨ Explain with AI</button>` : ""}</div>`).join("")}</div></div>`;
    })
    .join("")}
<div class="row"><button class="btn" onclick="speak(st.weak.map(t=>t+'. '+st.g.diag.filter(q=>q.topic===t&&!q.ok).map(q=>q.note).join(' ')).join(' '))">🔊 Listen to these</button><button class="btn pri" onclick="startFinal()">I got it, start the final quiz</button></div>`;
}
async function aiWhy(b, i, t) {
  const q = st.g.diag.filter((x) => x.topic === t && !x.ok)[+i];
  b.textContent = "Thinking...";
  try {
    const j = await ai(
      'You are a patient tutor. Return JSON {"explanation":"..."} under 80 words, simple language, ' +
        (st.lang === "en"
          ? "English"
          : st.lang === "hi"
            ? "Hindi"
            : "Hinglish") +
        ".",
      "Question: " +
        q.q +
        "\nOptions: " +
        q.opts.join(" | ") +
        "\nStudent chose: " +
        q.opts[q.pick] +
        "\nCorrect: " +
        q.opts[q.ans],
    );
    b.parentElement.insertAdjacentHTML(
      "beforeend",
      '<div style="margin-top:8px"><b>AI:</b> ' + esc(j.explanation) + "</div>",
    );
    b.remove();
  } catch (e) {
    b.textContent = "AI error: " + e.message;
  }
}
function pageSum() {
  const g = st.g,
    s = st.gs;
  const c = (a) => Object.values(a).reduce((x, y) => x + y[0], 0),
    t = (a) => Object.values(a).reduce((x, y) => x + y[1], 0);
  const pre = Math.round((100 * c(g.pre)) / Math.max(1, t(g.pre))),
    post = Math.round((100 * c(g.post)) / Math.max(1, t(g.post)));
  const topics = Object.keys(g.bank);
  const noteList = (t) => {
    const items = [
      ...g.diag.filter((q) => q.topic === t),
      ...g.qs.filter((q) => q.topic === t),
    ];
    const seen = new Set();
    return items
      .filter((q) => {
        if (seen.has(q.q)) return false;
        seen.add(q.q);
        return true;
      })
      .map(
        (q) =>
          `<li>${esc(q.q)}<br><b style="color:#0E9F6E">${esc(q.opts[q.ans])}</b>. ${esc(q.note)}</li>`,
      )
      .join("");
  };
  return `<span class="pill">Proof of learning: ${esc(s.name)}</span><h2 style="margin-top:12px">${post > pre ? "You went from " + pre + "% to " + post + "%" : "Your result: " + post + "%"}</h2><p class="lead">Final quiz questions you had not seen in the diagnostic (plus a reshuffled re-ask of earlier misses), no hints, no feedback.</p>
<div class="big"><div><span class="k">Before</span><b style="color:var(--er)">${pre}%</b></div><div><span class="k">After</span><b style="color:var(--ok)">${post}%</b></div><div><span class="k">Gain</span><b style="color:var(--ac2)">${post - pre >= 0 ? "+" : ""}${post - pre}</b></div></div>
<table><tr><th>Topic</th><th>Before</th><th>After</th><th>Verdict</th></tr>${topics
    .map((t) => {
      const a = g.pre[t] || [0, 0],
        b = g.post[t] || [0, 0];
      return `<tr><td>${esc(t)}</td><td>${a[0]}/${a[1]}</td><td>${b[0]}/${b[1]}</td><td><span class="badge ${b[0] === b[1] ? "b-ok" : b[0] ? "b-wa" : "b-er"}">${b[0] === b[1] ? (a[0] < a[1] ? "Learned" : "Confirmed") : b[0] ? "Revisit" : "Not yet"}</span></td></tr>`;
    })
    .join("")}</table>
<div class="k" style="margin-top:24px">Your revision notes</div><div class="notes">${topics.map((t) => `<div class="nt2"><b>${esc(t)}</b><ul>${noteList(t)}</ul></div>`).join("")}</div>
<div class="row"><button class="btn pri" onclick="window.print()">Save notes and report as PDF</button><button class="btn" onclick="goHome()">Back to subjects</button></div>`;
}
