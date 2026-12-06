// state.js - Global session state and the phase setter.
let st = {
  phase: "home",
  lang: "hg",
  level: "beginner",
  name: "",
  pre: {},
  preM: {},
  post: {},
  postM: {},
  hints: 0,
  practice: 0,
  t0: 0,
  cur: null,
  queue: [],
  streak: {},
  wrongRun: 0,
  fb: null,
  hintShown: 0,
  learnIdx: 0,
  need: [],
  mastered: {},
  qi: 0,
  ask: [],
  key: "",
};
SK.forEach((s) => {
  st.pre[s.id] = [0, 0];
  st.post[s.id] = [0, 0];
});
const T = () => L[st.lang];
let lastKey = "";
function setPhase(ph) {
  st.phase = ph;
  render();
}
