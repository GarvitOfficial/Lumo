// content.js - Skill map and the tutor's voice lines in Hinglish, English and Hindi.
const SK = [
  { id: "eq", name: "Equivalent fractions", d: "Same value, different look" },
  { id: "same", name: "Adding, same bottom", d: "Count pieces of one size" },
  {
    id: "diff",
    name: "Adding, different bottoms",
    d: "Make pieces the same size first",
  },
  { id: "mul", name: "Multiplying fractions", d: "Straight across" },
  { id: "cmp", name: "Comparing fractions", d: "Which is bigger?" },
];

/* ---------- Lumo, the mascot ---------- */
const SAY = {
  hg: {
    hi: (n) => `Hey ${n}! Main Lumo hu. Pehle dekhte hain tu kahan atka hai.`,
    diag: "Tension nahi, ye marks ke liye nahi hai. Bas mujhe teri soch dekhni hai.",
    right: "Sahi! Mujhe pata tha tu kar lega.",
    wrong: "Ooh, ye trap bahut logon ko pakadta hai. Dekh kya hua.",
    mast: "Teen sahi lagatar! Skill unlocked!",
    think: "Hmm, ye dekhte hain...",
    res: "Mil gaya! Ab pata hai kahan fix karna hai.",
    proof: (a, b) => `${a}% se ${b}%! Ye asli proof hai.`,
    proofLow: "Abhi poora nahi hua, par ab pata hai kya revisit karna hai.",
  },
  en: {
    hi: (n) => `Hi ${n}! I'm Lumo. First, let's find where you get stuck.`,
    diag: "No stress, this isn't graded. I just want to see how you think.",
    right: "Yes! I knew you had it.",
    wrong: "Ooh, this trap catches a lot of people. Look what happened.",
    mast: "Three in a row! Skill unlocked!",
    think: "Hmm, let me think...",
    res: "Found it! Now I know exactly what to fix.",
    proof: (a, b) => `${a}% to ${b}%! That is real proof.`,
    proofLow: "Not there yet, but now we know what to revisit.",
  },
  hi: {
    hi: (n) => `नमस्ते ${n}! मैं लूमो हूँ। पहले देखते हैं आप कहाँ अटकते हैं।`,
    diag: "टेंशन नहीं, ये मार्क्स के लिए नहीं है। बस आपकी सोच देखनी है।",
    right: "सही! मुझे पता था आप कर लोगे।",
    wrong: "ओह, ये ट्रैप कई लोगों को पकड़ता है। देखो क्या हुआ।",
    mast: "लगातार तीन सही! स्किल अनलॉक!",
    think: "हम्म, देखते हैं...",
    res: "मिल गया! अब पता है क्या ठीक करना है।",
    proof: (a, b) => `${a}% से ${b}%! ये असली सबूत है।`,
    proofLow: "अभी पूरा नहीं हुआ, पर अब पता है क्या दोहराना है।",
  },
};
