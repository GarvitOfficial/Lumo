// voice.js - Speech synthesis for reading questions aloud.
function speak(t) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  const v = speechSynthesis.getVoices();
  const f =
    v.find((x) =>
      /female|samantha|zira|aria|jenny|heera|google uk english female|veena|neerja/i.test(
        x.name,
      ),
    ) || v.find((x) => /^en/i.test(x.lang));
  if (f) u.voice = f;
  u.lang = (f && f.lang) || "en-IN";
  u.rate = 0.95;
  speechSynthesis.speak(u);
}
const plain = (h) =>
  String(h)
    .replace(
      /<span class="fr"><i>(.*?)<\/i><i>(.*?)<\/i><\/span>/g,
      " $1 over $2 ",
    )
    .replace(/<[^>]+>/g, "")
    .replace(/×/g, " times ")
    .replace(/\+/g, " plus ")
    .replace(/=/g, " equals ");
function sayQ(q) {
  if (!st.voice) return;
  speak(
    q.q +
      ". " +
      q.opts.map((o, i) => "Option " + "ABCD"[i] + ", " + o).join(". "),
  );
}
function sayFrac() {
  if (!st.voice || !st.cur) return;
  const q = st.cur;
  const body = (q.story ? STORY[q.sk][st.lang] : PROMPT[q.sk][st.lang])(q.p);
  speak(
    plain(body) +
      ". " +
      q.o.map((o, i) => "Option " + "ABCD"[i] + ", " + plain(o.t)).join(". "),
  );
}
/* ---- navigation ---- */
