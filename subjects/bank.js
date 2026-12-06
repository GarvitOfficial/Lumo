// bank.js - Pre-authored question banks, sample past papers and topic keywords.
const BANK = {
  phys: {
    "Speed and velocity": [
      [
        "A car travels 120 km in 2 hours. What is its average speed?",
        ["40 km/h", "60 km/h", "120 km/h", "240 km/h"],
        1,
        "Speed = distance / time = 120 / 2 = 60 km/h.",
      ],
      [
        "Which quantity has direction as well as size?",
        ["Speed", "Distance", "Velocity", "Time"],
        2,
        "Velocity is a vector: speed plus direction. Speed and distance are scalars.",
      ],
      [
        "A runner finishes one full lap of a 400 m track, back where she started. Her displacement is:",
        ["400 m", "200 m", "0 m", "800 m"],
        2,
        "Displacement is the straight-line change in position. Same start and end point means 0 m, even though the distance is 400 m.",
      ],
    ],
    Acceleration: [
      [
        "A bike speeds up from 0 to 20 m/s in 5 s. Its acceleration is:",
        ["2 m/s²", "4 m/s²", "5 m/s²", "100 m/s²"],
        1,
        "a = change in velocity / time = 20 / 5 = 4 m/s².",
      ],
      [
        "An object moving at constant speed around a circle is:",
        [
          "Not accelerating",
          "Accelerating, because its direction keeps changing",
          "Moving with zero velocity",
          "Moving with constant velocity",
        ],
        1,
        "Acceleration is any change in velocity, including direction. A circle keeps changing direction.",
      ],
      [
        "The unit of acceleration is:",
        ["m/s", "m/s²", "kg·m", "N"],
        1,
        "Velocity changes in m/s every second, so acceleration is m/s per s = m/s².",
      ],
    ],
    "Newton's laws": [
      [
        "A book rests on a table. Which law explains why it stays at rest?",
        [
          "First law (inertia)",
          "Second law",
          "Third law",
          "Law of gravitation",
        ],
        0,
        "First law: an object stays at rest, or keeps moving uniformly, unless a net force acts on it.",
      ],
      [
        "A 2 kg ball gets a net force of 10 N. Its acceleration is:",
        ["5 m/s²", "20 m/s²", "0.2 m/s²", "12 m/s²"],
        0,
        "F = ma, so a = F / m = 10 / 2 = 5 m/s².",
      ],
      [
        "When you push a wall, the wall pushes back with:",
        ["Less force", "More force", "An equal and opposite force", "No force"],
        2,
        "Third law: forces come in equal and opposite pairs.",
      ],
    ],
    Friction: [
      [
        "Friction always acts:",
        [
          "In the direction of motion",
          "Opposite to the motion or attempted motion",
          "Upward",
          "Only on liquids",
        ],
        1,
        "Friction opposes relative motion between two surfaces.",
      ],
      [
        "Which surface gives the most friction?",
        ["Ice", "Polished glass", "Rough concrete", "Oiled metal"],
        2,
        "Rougher surfaces have more tiny bumps that lock together, so there is more friction.",
      ],
      [
        "Putting oil on a machine part does what to friction?",
        ["Increases it", "Reduces it", "Doubles the weight", "Stops heat"],
        1,
        "Oil forms a thin layer between surfaces, so friction and wear go down.",
      ],
    ],
  },
  bio: {
    "Cell structure": [
      [
        "Which part controls the cell and holds the DNA?",
        ["Nucleus", "Ribosome", "Vacuole", "Cell wall"],
        0,
        "The nucleus stores DNA and controls cell activities.",
      ],
      [
        "Which structure is found in plant cells but not in animal cells?",
        ["Mitochondria", "Cell membrane", "Cell wall", "Nucleus"],
        2,
        "Plant cells have a rigid cell wall outside the membrane, and chloroplasts.",
      ],
      [
        "The cell membrane mainly:",
        [
          "Makes energy",
          "Controls what enters and leaves",
          "Stores DNA",
          "Makes proteins",
        ],
        1,
        "It is selectively permeable: it lets some substances through and blocks others.",
      ],
    ],
    Mitochondria: [
      [
        "Mitochondria are called the powerhouse of the cell because they:",
        [
          "Store water",
          "Release usable energy (ATP)",
          "Make DNA",
          "Digest waste",
        ],
        1,
        "Cellular respiration in the mitochondria makes ATP, the cell's energy currency.",
      ],
      [
        "Cells that need a lot of energy, such as muscle cells, have:",
        [
          "Fewer mitochondria",
          "More mitochondria",
          "No mitochondria",
          "Only chloroplasts",
        ],
        1,
        "More energy demand means more mitochondria.",
      ],
      [
        "Mitochondria use which pair to release energy?",
        [
          "Glucose and oxygen",
          "Only sunlight",
          "Only water",
          "Carbon dioxide only",
        ],
        0,
        "Respiration: glucose + oxygen gives carbon dioxide, water and energy.",
      ],
    ],
    Photosynthesis: [
      [
        "Photosynthesis happens mainly in the:",
        ["Mitochondria", "Chloroplasts", "Nucleus", "Ribosomes"],
        1,
        "Chloroplasts contain chlorophyll, which captures light energy.",
      ],
      [
        "Which gas do plants take in for photosynthesis?",
        ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        2,
        "Plants take in CO2 and water, and use light to make glucose and release oxygen.",
      ],
      [
        "The products of photosynthesis are:",
        [
          "Glucose and oxygen",
          "Carbon dioxide and water",
          "Protein and nitrogen",
          "ATP and heat only",
        ],
        0,
        "6CO2 + 6H2O + light gives C6H12O6 + 6O2.",
      ],
    ],
    "Cell division (mitosis)": [
      [
        "Mitosis produces:",
        [
          "Two identical daughter cells",
          "Four different cells",
          "One bigger cell",
          "Gametes",
        ],
        0,
        "Mitosis makes two genetically identical cells, used for growth and repair.",
      ],
      [
        "Which is the first stage of mitosis?",
        ["Anaphase", "Telophase", "Prophase", "Metaphase"],
        2,
        "Order: Prophase, Metaphase, Anaphase, Telophase.",
      ],
      [
        "During metaphase, the chromosomes:",
        [
          "Line up in the middle of the cell",
          "Move to the poles",
          "Disappear",
          "Double in number",
        ],
        0,
        "They line up at the cell's equator before being pulled apart in anaphase.",
      ],
    ],
  },
  ml: {
    "Supervised learning": [
      [
        "In supervised learning, the training data has:",
        [
          "Labels (the correct answers)",
          "No answers",
          "Only images",
          "Rewards",
        ],
        0,
        "Supervised learning learns from input and output pairs. The output is the label.",
      ],
      [
        "Predicting a house price from its size is:",
        [
          "Classification",
          "Regression",
          "Clustering",
          "Reinforcement learning",
        ],
        1,
        "Regression predicts a number. Classification predicts a category.",
      ],
      [
        "Deciding if an email is spam or not spam is:",
        ["Regression", "Classification", "Clustering", "Compression"],
        1,
        "Two categories means binary classification.",
      ],
    ],
    "Overfitting and bias-variance": [
      [
        "A model scores 99% on training data but 60% on test data. It is:",
        ["Underfitting", "Overfitting", "Perfect", "Unbiased"],
        1,
        "High train and low test accuracy means it memorised the noise: overfitting.",
      ],
      [
        "A model that is too simple has:",
        ["High bias", "High variance", "Low bias", "No error"],
        0,
        "A too-simple model cannot capture the pattern. That is high bias, or underfitting.",
      ],
      [
        "Which helps reduce overfitting?",
        [
          "More regularisation",
          "A bigger, deeper model",
          "Training longer on the same data",
          "Removing the test set",
        ],
        0,
        "Regularisation, more data or a simpler model all reduce variance.",
      ],
    ],
    "Gradient descent": [
      [
        "Gradient descent updates the parameters by moving:",
        [
          "Along the gradient",
          "Against the gradient",
          "Randomly",
          "Toward the largest loss",
        ],
        1,
        "We step opposite to the gradient to make the loss smaller.",
      ],
      [
        "If the learning rate is too large, training may:",
        [
          "Always converge faster",
          "Overshoot and diverge",
          "Stop learning",
          "Ignore the loss",
        ],
        1,
        "Big steps can jump over the minimum and the loss can blow up.",
      ],
      [
        "The loss function measures:",
        [
          "How wrong the predictions are",
          "Dataset size",
          "Training time",
          "Number of features",
        ],
        0,
        "It turns the model's error into one number that gradient descent tries to minimise.",
      ],
    ],
    "Decision trees": [
      [
        "A decision tree splits data to make each node more:",
        ["Mixed", "Pure", "Random", "Large"],
        1,
        "Splits are chosen to make child nodes purer, using Gini or entropy.",
      ],
      [
        "A very deep decision tree usually:",
        ["Underfits", "Overfits", "Has no leaves", "Needs no data"],
        1,
        "It memorises the training data, which means high variance.",
      ],
      [
        "A leaf node holds:",
        [
          "A split question",
          "The final prediction",
          "The data size",
          "The learning rate",
        ],
        1,
        "Leaves are where the tree outputs its answer.",
      ],
    ],
  },
};
const SAMPLE =
  "Q1. What is 20% of 150?\nA) 20\nB) 30\nC) 15\nD) 45\nAnswer: B\n\nQ2. A shirt costs 800 and is sold at a 25% discount. What is the selling price?\nA) 600\nB) 200\nC) 650\nD) 775\nAnswer: A\n\nQ3. A price rises from 50 to 60. What is the percentage increase?\nA) 10%\nB) 20%\nC) 16.7%\nD) 12%\nAnswer: B\n\nQ4. A student scores 45 out of 60. What percentage is that?\nA) 65%\nB) 70%\nC) 75%\nD) 80%\nAnswer: C\n\nQ5. If 15% of a number is 45, the number is:\nA) 300\nB) 270\nC) 675\nD) 30\nAnswer: A\n\nQ6. After a 10% discount a price becomes 360. What was the original price?\nA) 396\nB) 400\nC) 324\nD) 380\nAnswer: B";
/* ================= v2: profile, subjects, PYQ, AI settings, voice, generic quiz ================= */
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const PRE = [
  {
    id: "frac",
    name: "Fractions",
    icon: "½",
    builtin: 1,
    desc: "Full tutor: misconceptions, visuals, 3 languages",
  },
  {
    id: "phys",
    name: "Physics: Motion",
    icon: "F=ma",
    desc: "Pre-authored syllabus and questions",
  },
  {
    id: "bio",
    name: "Biology: Cells",
    icon: "DNA",
    desc: "Pre-authored syllabus and questions",
  },
  {
    id: "ml",
    name: "Machine Learning",
    icon: "AI",
    desc: "Pre-authored syllabus and questions",
  },
  {
    id: "pct",
    name: "Percentages",
    icon: "％",
    desc: "Built from 2 sample past papers (PYQ)",
  },
];
const KW = {
  "Percentage of a quantity": ["% of", "out of", "what percentage"],
  "Reverse percentage": ["original", "number is", "becomes", "was the"],
  "Discount and price": ["discount", "price", "cost", "selling"],
  "Percentage change": [
    "increase",
    "decrease",
    "rises",
    "falls",
    "drops",
    "change",
  ],
};
function mkTopics(id) {
  if (id === "pct")
    return Object.keys(KW).map((n) => ({
      name: n,
      on: true,
      kw: KW[n],
      bank: null,
    }));
  const b = BANK[id] || {};
  return Object.keys(b).map((n) => ({
    name: n,
    on: true,
    bank: b[n].map((x) => ({
      q: x[0],
      opts: x[1],
      ans: x[2],
      note: x[3],
      src: "authored",
    })),
  }));
}
