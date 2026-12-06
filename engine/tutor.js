// tutor.js - Free-text "ask the tutor" box (optional, key-gated).
function askBox() {
  return `<div class="ask"><div class="k">Ask the tutor anything ${st.key ? "" : "(optional, needs an API key)"}</div>${st.ask.map((x) => tutorBubble(x)).join("")}<div class="r2"><input id="qa" placeholder="e.g. why do we need a common denominator?" onkeydown="if(event.key==='Enter')askTutor()"><button class="btn" onclick="askTutor()">Ask</button></div></div>`;
}
async function askTutor() {
  const v = $("qa").value.trim();
  if (!v) return;
  if (!st.key) {
    const k = prompt(
      "Paste an OpenAI API key (kept only in this tab). Cancel to skip.",
    );
    if (!k) return;
    st.key = k;
  }
  const q = st.cur,
    sys = `You are a patient maths tutor for a school student. Reply in ${st.lang === "en" ? "English" : st.lang === "hi" ? "Hindi" : "Hinglish"}, level: ${st.level}. Topic: ${SK.find((s) => s.id === q.sk).name}. Be brief (under 90 words), never just give the final answer to the current question, give the next idea.`;
  st.ask = [...st.ask, "<i>thinking...</i>"];
  render();
  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + st.key,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: sys },
          { role: "user", content: v },
        ],
      }),
    });
    const j = await r.json();
    st.ask[st.ask.length - 1] = (
      j.choices
        ? j.choices[0].message.content
        : "Could not reach the model: " + (j.error && j.error.message)
    ).replace(/</g, "&lt;");
  } catch (e) {
    st.ask[st.ask.length - 1] = "Network error.";
  }
  render();
}
