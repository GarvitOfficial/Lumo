// flow.js - Diagnose -> Learn -> Prove loop: tests, answers, hints, mastery.
function startTest(kind) {
  const qs = [];
  SK.forEach((s) => {
    for (let i = 0; i < 2; i++)
      qs.push(
        gen(
          s.id,
          kind === "post" && (s.id === "diff" || s.id === "mul") && i === 1,
        ),
      );
  });
  st.queue = shuf(qs);
  st.qi = 0;
  st.phase = kind;
  st.cur = st.queue[0];
  st.fb = null;
  render();
}
function answerTest(i) {
  const q = st.cur,
    o = q.o[i],
    bucket = st.phase === "diag" ? st.pre : st.post,
    mb = st.phase === "diag" ? st.preM : st.postM;
  bucket[q.sk][1]++;
  if (o.ok) bucket[q.sk][0]++;
  else if (o.m) {
    mb[o.m] = (mb[o.m] || 0) + 1;
  }
  st.qi++;
  if (st.qi >= st.queue.length) {
    st.phase === "diag" ? finishDiag() : finishPost();
  } else {
    st.cur = st.queue[st.qi];
    render();
  }
}
function finishDiag() {
  st.need = SK.filter((s) => st.pre[s.id][0] < 2).map((s) => s.id);
  st.phase = "diagres";
  render();
}
function startLearn() {
  if (!st.need.length) {
    startTest("post");
    return;
  }
  st.learnIdx = 0;
  nextLearnQ(true);
  st.phase = "learn";
  render();
}
function curSkill() {
  return st.need[st.learnIdx];
}
function nextLearnQ(first) {
  st.cur = gen(curSkill());
  st.fb = null;
  st.hintShown = 0;
  st.cur.start = Date.now();
  st.practice += 0;
}
function answerLearn(i) {
  const q = st.cur,
    o = q.o[i];
  if (st.fb) return;
  st.practice++;
  const sk = q.sk;
  setTimeout(() => {
    if (o.ok) {
      if (st.mastered[sk]) lumo("cheer", sp().mast);
      else lumo("happy", sp().right);
    } else lumo("sad", sp().wrong);
  }, 30);
  st.streak[sk] = st.streak[sk] || 0;
  q.pick = i;
  if (o.ok) {
    const assisted = st.hintShown > 0;
    if (!assisted) st.streak[sk]++;
    st.wrongRun = 0;
    st.fb = { ok: 1, assisted };
    if (st.streak[sk] >= 3) st.mastered[sk] = 1;
  } else {
    st.streak[sk] = 0;
    st.wrongRun++;
    st.fb = { ok: 0, m: o.m };
  }
  render();
}
function afterFb() {
  const sk = curSkill();
  if (st.mastered[sk] || st.wrongRun >= 4) {
    st.learnIdx++;
    st.wrongRun = 0;
    if (st.learnIdx >= st.need.length) {
      startTest("post");
      return;
    }
  }
  nextLearnQ();
  render();
}
function finishPost() {
  const f = st.subs && st.subs.find((s) => s.builtin);
  if (f) f.best = Math.round(pct(st.post) * 100);
  st.phase = "proof";
  st.done = Date.now();
  render();
}
function hint() {
  lumo("think", sp().think);
  const q = st.cur;
  const s = T().S[q.sk](q.p);
  if (st.hintShown < s.length - 1) {
    st.hintShown++;
    st.hints++;
  }
  render();
}
/* ---------- rendering ---------- */
