// settings.js - Settings sheet: mascot picker and API key.
function extra(p) {
  const m = $("main");
  if (p === "home") {
    m.innerHTML = pageHome();
    return true;
  }
  if (p === "syl") {
    m.innerHTML = pageSyl();
    return true;
  }
  if (p === "gload") {
    m.innerHTML =
      '<div class="empty2"><div class="spin"></div><h2>Lumo is building your quiz...</h2><p class="lead">' +
      (aiOn()
        ? "Generating questions with your AI key."
        : "Collecting questions from the syllabus and your past papers.") +
      "</p></div>";
    return true;
  }
  if (p === "gq") {
    m.innerHTML = pageGQ();
    return true;
  }
  if (p === "gteach") {
    m.innerHTML = pageTeach();
    return true;
  }
  if (p === "gsum") {
    m.innerHTML = pageSum();
    return true;
  }
  return false;
}
/* ---- settings ---- */
function openSet() {
  mascotRow();
  $("set").style.display = "grid";
  $("keyi").value = st.aikey || "";
  setStat();
}
function setStat() {
  $("aistat").className = "badge " + (aiOn() ? "b-ok" : "b-wa");
  $("aistat").textContent = aiOn() ? "AI on" : "AI off";
  $("aichip").className = "chip " + (aiOn() ? "on" : "");
  $("aichip").textContent = aiOn() ? "AI on" : "Demo mode · AI off";
}
function saveKey() {
  st.aikey = $("keyi").value.trim();
  save();
  setStat();
  render();
}
function closeSet() {
  $("set").style.display = "none";
}
/* ---- splash ---- */
(function () {
  const msgs = [
    "Waking up Lumo...",
    "Sharpening pencils...",
    "Loading your subjects...",
    "Ready!",
  ];
  let p = 0,
    i = 0;
  const bar = $("sbar"),
    tx = $("stxt");
  const t = setInterval(() => {
    p += 3 + Math.random() * 7;
    if (p > 100) p = 100;
    bar.style.width = p + "%";
    const k = Math.min(3, Math.floor(p / 28));
    tx.textContent = msgs[k];
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => {
        $("splash").classList.add("out");
        setTimeout(() => $("splash").remove(), 700);
      }, 350);
    }
  }, 110);
})();
