// pedagogy.js - Misconception library, step-by-step explanations and story problems (3 languages).
/* ---------- tutor language ---------- */
const L = {
  en: {
    ok: ["Yes, exactly!", "Correct. Nicely done.", "That's it!"],
    wrong: "Not quite, and that is useful. Let's look at what happened.",
    fresh: "Try a fresh one",
    steps: "Step by step",
    an: "Think of it like this",
    mast: (s) => `You have <b>${s}</b>: three in a row, no help. Moving on.`,
    gen: "Let us walk through it slowly.",
    hint: "Hint",
    S: {
      eq: (p) => [
        `The bottom changed from ${p.b} to ${p.D}. That is ${p.b} × ${p.k} = ${p.D}.`,
        `Whatever you do to the bottom, do to the top: ${p.a} × ${p.k} = ${p.N}.`,
        `So ${p.a}/${p.b} = ${p.N}/${p.D}.`,
      ],
      same: (p) => [
        `Same bottom (${p.d}) means the pieces are the same size.`,
        `Just count pieces: ${p.a} + ${p.b} = ${p.s}.`,
        `Answer ${p.s}/${p.d}. The bottom stays ${p.d}.`,
      ],
      diff: (p) => [
        `The pieces are different sizes (${p.b} parts and ${p.d} parts). Make a common bottom: ${p.b} × ${p.d} = ${p.bd}.`,
        `${p.a}/${p.b} = ${p.ad}/${p.bd} and ${p.c}/${p.d} = ${p.cb}/${p.bd}.`,
        `Now add the tops: ${p.ad} + ${p.cb} = ${p.s}. Answer ${p.s}/${p.bd}.`,
      ],
      mul: (p) => [
        `Multiplying is the easy one: go straight across.`,
        `Tops: ${p.a} × ${p.c} = ${p.n}. Bottoms: ${p.b} × ${p.d} = ${p.m}.`,
        `Answer ${p.n}/${p.m}.`,
      ],
      cmp: (p) => [
        `Turn both into decimals: ${p.a}/${p.b} = ${p.x}, ${p.c}/${p.d} = ${p.y}.`,
        `So ${p.big} is bigger.`,
        `Remember: more parts in the whole means each part is smaller.`,
      ],
    },
    M: {
      both: {
        w: "You added the tops and the bottoms separately. But the bottom number tells the SIZE of each piece, and only pieces of the same size can be added. First make the bottoms equal.",
        a: 'One big pizza slice plus one small slice is not "two medium slices".',
      },
      noscale: {
        w: "You made the bottoms the same but forgot to change the tops. If the bottom gets multiplied, the top must be multiplied by the same number, or the value changes.",
        a: "Cutting a pizza into more slices means you must take more slices to keep the same amount.",
      },
      eqadd: {
        w: "You added the same number to top and bottom. Equal fractions come from MULTIPLYING top and bottom by the same number, never adding.",
        a: "Doubling a recipe means doubling every ingredient, not adding 2 to each.",
      },
      keeptop: {
        w: "You changed only the bottom. Smaller pieces with the same count is a different amount. The top must be multiplied too.",
        a: "Slicing a pizza into smaller pieces but still taking 1 piece gives you less pizza.",
      },
      addden: {
        w: "When the bottoms are already the same, they stay the same. You only count how many pieces: add the tops only.",
        a: "2 quarter-slices plus 1 quarter-slice is 3 quarter-slices, not 3 eighth-slices.",
      },
      flip: {
        w: "You multiplied crosswise. For multiplication go straight across: top × top, bottom × bottom.",
        a: "Half of a third of a cake: cut the cake in 3, then cut one piece in 2. Total parts 3 × 2.",
      },
      mixmul: {
        w: "For multiplying, you multiply BOTH the tops and the bottoms. You added the bottoms instead.",
        a: "Half of a third of a cake: parts multiply (3 × 2 = 6), they do not add.",
      },
      denbig: {
        w: "A bigger bottom number does not mean a bigger fraction. The bottom says how many equal parts the whole is cut into. More parts means smaller parts.",
        a: "Would you rather have 1/2 of a pizza or 1/8 of a pizza? The 8-slice pizza has tiny slices.",
      },
    },
  },
  hg: {
    ok: ["Bilkul sahi!", "Sahi pakda!", "Ye hui na baat!"],
    wrong: "Galat hai, par isse kaam ki baat pata chali. Dekhte hain kya hua.",
    fresh: "Naya question try karo",
    steps: "Step by step",
    an: "Aise socho",
    mast: (s) =>
      `<b>${s}</b> ho gaya: teen baar lagatar sahi, bina help ke. Aage badhte hain.`,
    gen: "Chalo dheere dheere karte hain.",
    hint: "Hint",
    S: {
      eq: (p) => [
        `Neeche ka number ${p.b} se ${p.D} hua. Ye ${p.b} × ${p.k} = ${p.D} hai.`,
        `Jo neeche kiya wahi upar karo: ${p.a} × ${p.k} = ${p.N}.`,
        `Isliye ${p.a}/${p.b} = ${p.N}/${p.D}.`,
      ],
      same: (p) => [
        `Neeche ka number same (${p.d}) hai, matlab pieces ka size same hai.`,
        `Bas pieces gino: ${p.a} + ${p.b} = ${p.s}.`,
        `Answer ${p.s}/${p.d}. Neeche ${p.d} hi rehta hai.`,
      ],
      diff: (p) => [
        `Pieces ke size alag hain (${p.b} aur ${p.d} parts). Common denominator banao: ${p.b} × ${p.d} = ${p.bd}.`,
        `${p.a}/${p.b} = ${p.ad}/${p.bd} aur ${p.c}/${p.d} = ${p.cb}/${p.bd}.`,
        `Ab upar wale add karo: ${p.ad} + ${p.cb} = ${p.s}. Answer ${p.s}/${p.bd}.`,
      ],
      mul: (p) => [
        `Multiply karna sabse aasan hai: seedha across.`,
        `Upar: ${p.a} × ${p.c} = ${p.n}. Neeche: ${p.b} × ${p.d} = ${p.m}.`,
        `Answer ${p.n}/${p.m}.`,
      ],
      cmp: (p) => [
        `Dono ko decimal banao: ${p.a}/${p.b} = ${p.x}, ${p.c}/${p.d} = ${p.y}.`,
        `Toh ${p.big} bada hai.`,
        `Yaad rakho: whole ke parts zyada, toh har part chhota.`,
      ],
    },
    M: {
      both: {
        w: "Tune upar-upar aur neeche-neeche alag add kar diya. Par neeche ka number piece ka SIZE batata hai, aur sirf same size ke pieces add hote hain. Pehle neeche wale number same karo.",
        a: 'Ek bada pizza slice + ek chhota slice, "do medium slice" nahi hota.',
      },
      noscale: {
        w: "Neeche wale number same kar liye par upar wale number nahi badle. Neeche ko multiply karoge toh upar ko bhi usi number se multiply karna padega, warna value badal jaati hai.",
        a: "Pizza ke zyada slices kiye toh utni hi quantity ke liye zyada slices lene padenge.",
      },
      eqadd: {
        w: "Tune upar aur neeche same number ADD kiya. Equal fraction ke liye dono ko same number se MULTIPLY karte hain, add nahi.",
        a: "Recipe double karni ho toh har cheez double hoti hai, har cheez me 2 add nahi hota.",
      },
      keeptop: {
        w: "Tune sirf neeche wala number badla. Chhote pieces, same ginti = kam quantity. Upar wala bhi multiply karo.",
        a: "Pizza ke chhote slices kiye par 1 hi slice liya, toh pizza kam mila.",
      },
      addden: {
        w: "Jab neeche ke number pehle se same hain, wo same hi rehte hain. Sirf pieces gino: upar wale add karo.",
        a: "2 chauthai + 1 chauthai = 3 chauthai, 3 athwa nahi.",
      },
      flip: {
        w: "Tune cross multiply kiya. Multiply me seedha across jaate hain: upar × upar, neeche × neeche.",
        a: "Cake ka teesra hissa, uska aadha: cake ko 3 me kaato, phir ek piece ko 2 me. Total parts 3 × 2.",
      },
      mixmul: {
        w: "Multiply me upar AUR neeche dono multiply hote hain. Tune neeche wale add kar diye.",
        a: "Cake ke teesre hisse ka aadha: parts multiply hote hain (3 × 2 = 6), add nahi.",
      },
      denbig: {
        w: "Neeche ka number bada hone se fraction bada nahi hota. Neeche wala number batata hai whole ke kitne equal parts hain. Parts zyada = har part chhota.",
        a: "1/2 pizza chahiye ya 1/8 pizza? 8 slice wale pizza ke slice bahut chhote hote hain.",
      },
    },
  },
  hi: {
    ok: ["बिल्कुल सही!", "सही पकड़ा!", "शाबाश!"],
    wrong: "सही नहीं, पर इससे पता चला कि दिक्कत कहाँ है। देखते हैं क्या हुआ।",
    fresh: "नया सवाल करो",
    steps: "स्टेप बाय स्टेप",
    an: "ऐसे सोचो",
    mast: (s) =>
      `<b>${s}</b> हो गया: लगातार तीन बार सही, बिना मदद के। आगे चलते हैं।`,
    gen: "चलो धीरे-धीरे करते हैं।",
    hint: "हिंट",
    S: {
      eq: (p) => [
        `नीचे का नंबर ${p.b} से ${p.D} हुआ। यानी ${p.b} × ${p.k} = ${p.D}।`,
        `जो नीचे किया वही ऊपर करो: ${p.a} × ${p.k} = ${p.N}।`,
        `इसलिए ${p.a}/${p.b} = ${p.N}/${p.D}।`,
      ],
      same: (p) => [
        `नीचे का नंबर (${p.d}) एक जैसा है, यानी टुकड़ों का साइज़ बराबर है।`,
        `बस टुकड़े गिनो: ${p.a} + ${p.b} = ${p.s}।`,
        `जवाब ${p.s}/${p.d}। नीचे ${p.d} ही रहता है।`,
      ],
      diff: (p) => [
        `टुकड़ों का साइज़ अलग है (${p.b} और ${p.d} हिस्से)। साझा हर बनाओ: ${p.b} × ${p.d} = ${p.bd}।`,
        `${p.a}/${p.b} = ${p.ad}/${p.bd} और ${p.c}/${p.d} = ${p.cb}/${p.bd}।`,
        `अब ऊपर वाले जोड़ो: ${p.ad} + ${p.cb} = ${p.s}। जवाब ${p.s}/${p.bd}।`,
      ],
      mul: (p) => [
        `गुणा सबसे आसान है: सीधा आर-पार।`,
        `ऊपर: ${p.a} × ${p.c} = ${p.n}। नीचे: ${p.b} × ${p.d} = ${p.m}।`,
        `जवाब ${p.n}/${p.m}।`,
      ],
      cmp: (p) => [
        `दोनों को दशमलव में बदलो: ${p.a}/${p.b} = ${p.x}, ${p.c}/${p.d} = ${p.y}।`,
        `तो ${p.big} बड़ा है।`,
        `याद रखो: पूरे के ज़्यादा हिस्से, तो हर हिस्सा छोटा।`,
      ],
    },
    M: {
      both: {
        w: "आपने ऊपर-ऊपर और नीचे-नीचे अलग से जोड़ दिया। पर नीचे का नंबर टुकड़े का साइज़ बताता है, और सिर्फ़ बराबर साइज़ के टुकड़े जोड़े जाते हैं। पहले नीचे के नंबर बराबर करो।",
        a: 'एक बड़ा पिज़्ज़ा स्लाइस + एक छोटा स्लाइस, "दो मीडियम स्लाइस" नहीं होता।',
      },
      noscale: {
        w: "नीचे के नंबर बराबर कर लिए पर ऊपर के नंबर नहीं बदले। नीचे को गुणा करोगे तो ऊपर को भी उसी नंबर से गुणा करना पड़ेगा, वरना कीमत बदल जाती है।",
        a: "पिज़्ज़ा के ज़्यादा स्लाइस किए तो उतनी ही मात्रा के लिए ज़्यादा स्लाइस लेने पड़ेंगे।",
      },
      eqadd: {
        w: "आपने ऊपर और नीचे एक ही नंबर जोड़ दिया। बराबर भिन्न के लिए दोनों को एक ही नंबर से गुणा करते हैं, जोड़ते नहीं।",
        a: "रेसिपी दोगुनी करनी हो तो हर चीज़ दोगुनी होती है, हर चीज़ में 2 नहीं जुड़ता।",
      },
      keeptop: {
        w: "आपने सिर्फ़ नीचे का नंबर बदला। छोटे टुकड़े, वही गिनती, यानी कम मात्रा। ऊपर वाला भी गुणा करो।",
        a: "पिज़्ज़ा के छोटे स्लाइस किए पर 1 ही स्लाइस लिया, तो पिज़्ज़ा कम मिला।",
      },
      addden: {
        w: "जब नीचे के नंबर पहले से बराबर हैं तो वे वैसे ही रहते हैं। बस टुकड़े गिनो: ऊपर वाले जोड़ो।",
        a: "2 चौथाई + 1 चौथाई = 3 चौथाई, 3 आठवाँ नहीं।",
      },
      flip: {
        w: "आपने क्रॉस गुणा किया। गुणा में सीधा आर-पार जाते हैं: ऊपर × ऊपर, नीचे × नीचे।",
        a: "केक का तिहाई, उसका आधा: केक को 3 में काटो, फिर एक टुकड़े को 2 में। कुल हिस्से 3 × 2।",
      },
      mixmul: {
        w: "गुणा में ऊपर और नीचे दोनों गुणा होते हैं। आपने नीचे वाले जोड़ दिए।",
        a: "केक के तिहाई का आधा: हिस्से गुणा होते हैं (3 × 2 = 6), जुड़ते नहीं।",
      },
      denbig: {
        w: "नीचे का नंबर बड़ा होने से भिन्न बड़ी नहीं होती। नीचे का नंबर बताता है कि पूरे के कितने बराबर हिस्से हैं। हिस्से ज़्यादा, तो हर हिस्सा छोटा।",
        a: "1/2 पिज़्ज़ा चाहिए या 1/8? 8 स्लाइस वाले पिज़्ज़ा के स्लाइस बहुत छोटे होते हैं।",
      },
    },
  },
};
const MLAB = {
  both: "Adds tops and bottoms separately",
  noscale: "Common bottom, but top not scaled",
  eqadd: "Adds instead of multiplies for equal fractions",
  keeptop: "Changes only the bottom",
  addden: "Adds the bottoms too",
  flip: "Cross-multiplies",
  mixmul: "Adds the bottoms when multiplying",
  denbig: "Thinks a bigger bottom means a bigger fraction",
};
/* ---------- question generators ---------- */
const STORY = {
  diff: {
    en: (p) =>
      `Riya drinks ${fr(p.a, p.b)} litre of milk in the morning and ${fr(p.c, p.d)} litre at night. How much in total?`,
    hg: (p) =>
      `Riya subah ${fr(p.a, p.b)} litre doodh peeti hai aur raat ko ${fr(p.c, p.d)} litre. Total kitna?`,
    hi: (p) =>
      `रिया सुबह ${fr(p.a, p.b)} लीटर दूध पीती है और रात को ${fr(p.c, p.d)} लीटर। कुल कितना?`,
  },
  mul: {
    en: (p) =>
      `A bottle has ${fr(p.c, p.d)} litre of juice. Aman drinks ${fr(p.a, p.b)} of it. How much juice did he drink?`,
    hg: (p) =>
      `Bottle me ${fr(p.c, p.d)} litre juice hai. Aman uska ${fr(p.a, p.b)} hissa peeta hai. Kitna juice piya?`,
    hi: (p) =>
      `बोतल में ${fr(p.c, p.d)} लीटर जूस है। अमन उसका ${fr(p.a, p.b)} हिस्सा पीता है। कितना जूस पिया?`,
  },
};
const PROMPT = {
  eq: {
    en: (p) => `Which fraction is equal to ${fr(p.a, p.b)}?`,
    hg: (p) => `Kaunsa fraction ${fr(p.a, p.b)} ke barabar hai?`,
    hi: (p) => `कौन सी भिन्न ${fr(p.a, p.b)} के बराबर है?`,
  },
  same: {
    en: (p) => `${fr(p.a, p.d)} + ${fr(p.b, p.d)} = ?`,
    hg: (p) => `${fr(p.a, p.d)} + ${fr(p.b, p.d)} = ?`,
    hi: (p) => `${fr(p.a, p.d)} + ${fr(p.b, p.d)} = ?`,
  },
  diff: {
    en: (p) => `${fr(p.a, p.b)} + ${fr(p.c, p.d)} = ?`,
    hg: (p) => `${fr(p.a, p.b)} + ${fr(p.c, p.d)} = ?`,
    hi: (p) => `${fr(p.a, p.b)} + ${fr(p.c, p.d)} = ?`,
  },
  mul: {
    en: (p) => `${fr(p.a, p.b)} × ${fr(p.c, p.d)} = ?`,
    hg: (p) => `${fr(p.a, p.b)} × ${fr(p.c, p.d)} = ?`,
    hi: (p) => `${fr(p.a, p.b)} × ${fr(p.c, p.d)} = ?`,
  },
  cmp: {
    en: (p) => `Which is bigger: ${fr(p.a, p.b)} or ${fr(p.c, p.d)}?`,
    hg: (p) => `Kaunsa bada hai: ${fr(p.a, p.b)} ya ${fr(p.c, p.d)}?`,
    hi: (p) => `कौन सी बड़ी है: ${fr(p.a, p.b)} या ${fr(p.c, p.d)}?`,
  },
};
const coprime = [
  [2, 3],
  [2, 5],
  [3, 4],
  [3, 5],
  [4, 5],
  [2, 7],
  [3, 7],
  [5, 6],
  [4, 7],
  [5, 7],
];
