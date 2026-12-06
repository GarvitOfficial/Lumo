// ai.js - Optional OpenAI calls (user's own key, browser only). Untested without a key.
const aiOn = () => !!st.aikey;
async function ai(sys, user) {
  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + st.aikey,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user },
      ],
    }),
  });
  const j = await r.json();
  if (!j.choices)
    throw new Error((j.error && j.error.message) || "AI request failed");
  return JSON.parse(j.choices[0].message.content);
}
async function aiSyllabus(s) {
  const j = await ai(
    'You are a curriculum designer. Return JSON {"topics":["..."]} with 6 to 10 core topics in teaching order.',
    "Syllabus for the university or school subject: " + s.name,
  );
  s.topics = j.topics.map((n) => ({ name: n, on: true, bank: null }));
  save();
}
async function aiQuestions(s, t, n) {
  const j = await ai(
    'You write exam MCQs. Return JSON {"questions":[{"q":"","options":["","","",""],"answer_index":0,"explanation":""}]} with exactly ' +
      n +
      " questions, 4 options each, one correct, clear explanation.",
    "Subject: " + s.name + ". Topic: " + t.name,
  );
  return j.questions.map((x) => ({
    q: x.q,
    opts: x.options,
    ans: x.answer_index,
    note: x.explanation,
    src: "ai",
  }));
}
/* ---- voice (browser text-to-speech) ---- */
