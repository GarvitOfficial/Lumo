<div align="center">

# Lumo

**A diagnostic tutor that proves you learned.**

Most learning apps optimize for time spent and streaks. Lumo measures actual comprehension: it maps past exam papers to your syllabus, runs a no-hint diagnostic, teaches only the gaps, and proves progress with a **before-vs-after** score per topic.

[![App](https://img.shields.io/badge/stack-Vanilla%20HTML%2FCSS%2FJS-ffc83d?style=flat-square)](index.html)
[![Offline](https://img.shields.io/badge/runtime-100%25%20Offline-34c38f?style=flat-square)](#privacy--security)
[![Build](https://img.shields.io/badge/build%20step-None-7c6cf0?style=flat-square)](#getting-started)
[![Languages](https://img.shields.io/badge/fractions%20engine-EN%20%7C%20HI%20%7C%20Hinglish-ff6b57?style=flat-square)](#features)
[![Status](https://img.shields.io/badge/status-Prototype-lightgrey?style=flat-square)](#implementation-status)

<br/>

[Why Lumo](#why-lumo) · [Learning Loop](#the-learning-loop) · [Features](#features) · [Screenshots](#screenshots) · [Status](#implementation-status) · [Configuration](#configuration--runtime-settings) · [Architecture](#architecture--module-breakdown)

<br/>

<img src="assets/01-profile.png" width="860" alt="Lumo profile and subject picker">

</div>

---

## Why Lumo

- **Comprehension over engagement:** Traditional platforms reward minutes logged rather than concepts mastered.
- **Exam-focused prioritization:** Students waste hours guessing which syllabus topics actually matter on exams.
- **Targeted remediation:** Lumo turns **past exam papers (PYQs)** into a focused study plan—identifying high-frequency topics, diagnosing weak areas without hints, teaching only what is missing, and verifying improvement.

---

## The Learning Loop

```mermaid
flowchart TD
    subgraph P1["1. Setup & Syllabus"]
        A["Profile: name, language, level"] --> B["Pick or add a subject"]
        B --> C["Edit & verify syllabus"]
    end

    subgraph P2["2. Past Paper Analysis"]
        D["Upload past papers (PYQ)"] --> E["Parse & tag questions to topics"]
        E --> F["View exam pattern chart"]
    end

    subgraph P3["3. Diagnose, Teach & Prove"]
        G["No-hint diagnostic"] --> H["Targeted teaching on weak topics"]
        H --> I["Final quiz with new questions"]
        I --> J["Before vs after score + PDF notes"]
    end

    C --> D
    F --> G
```

---

## Features

| Capability | Description |
|---|---|
| **Student Profile** | Configure name, explanation language (`Hinglish`, `English`, `Hindi`), level, and optional read-aloud. |
| **Multi-Subject Support** | Preloaded with Fractions, Physics, Biology, Machine Learning, and Percentages—or create custom subjects. |
| **Syllabus Verification** | Review, edit, and explicitly mark a syllabus as **verified** before any teaching begins. |
| **PYQ Parser & Tagger** | Paste or upload `.txt` past papers; parsed locally in the browser and matched to syllabus topics by keyword. |
| **Exam Pattern Chart** | Visualizes topic frequency across past years to highlight high-yield areas. |
| **No-Hint Diagnostic** | Pinpoints actual knowledge gaps without giving away clues. |
| **Targeted Teaching** | Delivers the right answer alongside a step-by-step *why*, scoped strictly to weak topics. |
| **Final Quiz & Proof** | Generates a fresh assessment (with optional browser voice read-aloud) and reports **before-vs-after** scores per topic. |
| **Revision Notes** | Generates a single-page summary sheet exportable as PDF. |
| **Fractions Misconception Engine** | Diagnoses the specific underlying misconception behind wrong answers in English, Hindi, and Hinglish. |
| **Custom Mascot** | Choose from four built-in mascots or upload a custom image (stored locally in the browser). |

---

## Screenshots

| | |
|---|---|
| **1. Syllabus verification**<br><img src="assets/02-syllabus.png" width="420" alt="Syllabus editor and verification"> | **2. PYQ tagging & exam pattern chart**<br><img src="assets/03-pyq-pattern.png" width="420" alt="Past paper tagging and pattern chart"> |
| **3. No-hint diagnostic**<br><img src="assets/04-diagnostic.png" width="420" alt="No-hint diagnostic quiz"> | **4. Final quiz on new questions**<br><img src="assets/05-final-quiz.png" width="420" alt="Final quiz screen"> |
| **5. Before vs after & revision notes**<br><img src="assets/06-notes.png" width="420" alt="Before vs after scores and revision notes"> | **6. Settings: demo mode vs BYOK**<br><img src="assets/07-settings-key.png" width="420" alt="Settings sheet for demo mode and API key"> |

---

## Implementation Status

Lumo is an early prototype. The table and diagram below distinguish what runs offline today from pre-authored demo content and experimental AI features.

```mermaid
flowchart TB
    subgraph REAL["Offline Core (Implemented)"]
        R1["Profile & syllabus editor"]
        R2["Text PYQ upload & parsing"]
        R3["Keyword tagging & pattern chart"]
        R4["Diagnostic, teaching, quiz & PDF notes"]
        R5["Browser speech read-aloud"]
        R6["Fractions misconception engine"]
    end

    subgraph PRE["Pre-authored Content (Demo Mode)"]
        P1["Syllabus, questions & notes for Physics, Biology, ML"]
        P2["Two sample Percentage papers"]
    end

    subgraph KEY["BYOK OpenAI Integration (Experimental)"]
        K1["AI syllabus fetch for any subject"]
        K2["AI-generated questions"]
        K3["AI-generated explanations"]
    end
```

| Area | Current Status |
|---|---|
| Core loop (profile, syllabus, `.txt` PYQ parser, tagging, pattern chart, diagnostic, teaching, quiz, notes, read-aloud) | **Implemented** — runs fully offline |
| Fractions misconception engine (`EN` / `HI` / `Hinglish`) | **Implemented** — runs fully offline |
| Physics, Biology, Machine Learning content & sample Percentage papers | **Pre-authored** — demo mode (`Demo mode · AI off` badge) |
| Live AI syllabus fetch, question generation, and explanations | **Experimental** — requires your own OpenAI key; untested on live data |
| PDF past-paper ingestion | **Not yet supported** — plain text (`.txt`) only |
| Classroom / student validation | **Not yet conducted** — prototype stage |

---

## Getting Started

No package manager, bundler, or backend server is required.

```bash
git clone <your-repo-url>
cd Lumo
open index.html        # macOS (or double-click index.html in your file manager)
```

## Configuration & Runtime Settings

Lumo is configured at runtime inside the **Settings** modal (`ui/settings.js`) with zero environment files or build flags:

| Setting | Storage | Behavior |
|---|---|---|
| **Student Profile** | Session / `localStorage` | Sets display name, explanation language (`EN`, `HI`, `Hinglish`), and proficiency level. |
| **Mascot Skin** | `localStorage` | Selects one of 4 built-in mascots or stores a user-uploaded image locally in the browser. |
| **Read-Aloud** | Browser `SpeechSynthesis` | Optional voice narration during diagnostics, teaching, and quizzes (`services/voice.js`). |
| **AI Mode (BYOK)** | `localStorage` (`st.aikey`) | Optional OpenAI key (`gpt-4o-mini`, JSON mode via `fetch`). Switches header badge from `Demo mode · AI off` to `AI on`. |

### Enable Live AI (Bring Your Own Key)

1. Open **Settings** inside the app.
2. Paste your OpenAI API key and click **Save key**.
3. The header badge updates from `Demo mode · AI off` to `AI on`.

> [!NOTE]
> Live AI generation (`services/ai.js`) is **experimental** and has not been tested on live data. Your API key is stored exclusively in `localStorage` and sent directly from your browser to `api.openai.com/v1/chat/completions`.

---

## Privacy & Security

- **Zero backend:** Everything executes client-side in plain HTML, CSS, and JavaScript.
- **Local data:** Uploaded past papers, custom mascots, and session progress never leave your browser.
- **No tracking:** No analytics, external telemetry, or third-party servers (unless you opt into OpenAI with your own key).

---

## Roadmap

- [ ] PDF past-paper parsing
- [ ] End-to-end validation of live AI syllabus fetch and generation
- [ ] Spaced retention re-testing days after initial mastery
- [ ] Pilot testing with students

---

## Architecture & Module Breakdown

Lumo uses a **zero-build, ordered-script architecture**: `index.html` loads 17 plain JavaScript modules sequentially into the global scope, organized into five top-level domain directories.

### 1. Core & State (`core/`)
| Module | Responsibility |
|---|---|
| `core/utils.js` | Lightweight DOM selector (`$`) and math utility helpers. |
| `core/state.js` | Global session state (`st`) and phase router (`setPhase`). |
| `core/main.js` | Application bootstrap and initial render. |

### 2. Fractions Pedagogy Engine (`engine/`)
| Module | Responsibility |
|---|---|
| `engine/content.js` | Skill map definitions and localized tutor copy (`EN`, `HI`, `Hinglish`). |
| `engine/pedagogy.js` | Misconception taxonomy and step-by-step remediation explanations. |
| `engine/generator.js` | Procedural question generator with misconception-tagged distractors. |
| `engine/visuals.js` | Dynamic SVG fraction bar and area-model visualizations. |
| `engine/flow.js` | Core `diagnose -> learn -> prove` state machine. |
| `engine/tutor.js` | Free-text "ask the tutor" query handler. |

### 3. Subject, Syllabus & PYQ Pipeline (`subjects/`)
| Module | Responsibility |
|---|---|
| `subjects/bank.js` | Pre-authored question banks and sample percentage past papers. |
| `subjects/subjects.js` | Client-side `.txt` PYQ parser, keyword topic tagger, and `localStorage` persistence. |
| `subjects/syllabus.js` | Generic subject workflow: syllabus verification, PYQ pattern chart, quizzes, and PDF notes. |

### 4. UI & Mascot (`ui/`)
| Module | Responsibility |
|---|---|
| `ui/render.js` | Skill rings, side panel, and main view renderer. |
| `ui/mascot.js` | Mascot expressions, custom skins, confetti, and cursor eye tracking. |
| `ui/settings.js` | Settings sheet, mascot picker, API key management, and splash loader. |

### 5. Platform Services (`services/`)
| Module | Responsibility |
|---|---|
| `services/voice.js` | Browser `SpeechSynthesis` read-aloud wrapper. |
| `services/ai.js` | Optional BYOK OpenAI `gpt-4o-mini` client for syllabus and MCQ generation. |

### Repository Layout

```text
.
├── index.html                  # App shell, splash screen, settings modal, ordered script tags
├── core/                       # App bootstrap, global state, DOM/math utilities
├── engine/                     # Fractions pedagogy, misconception diagnosis, SVG visuals
├── subjects/                   # Syllabus editor, .txt PYQ parser, topic tagging, banks
├── ui/                         # View renderer, mascot interactions, settings modal
├── services/                   # Browser speech synthesis & optional BYOK OpenAI client
├── css/
│   └── styles.css              # Design system: cards, skill rings, quizzes, splash animations
├── assets/                     # README screenshots
```

---

## License

Licensed under the [MIT License](LICENSE).
