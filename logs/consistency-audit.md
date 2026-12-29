# Consistency Audit (2026-12-29)

A scan of chapters, MicroSims, navigation and configuration. Findings come from
scripted checks and spot reads, not a full read of the text. Technical accuracy
was not checked. Nothing listed here has been changed.

## 1. Fix first: these affect students or publishing

1. **Quiz answers cluster on B and C.** In the 14 chapter quizzes with marked
   answers (140 questions): A = 7, B = 69, C = 59, D = 5. A student can score
   well by guessing B or C.
2. **`mkdocs gh-deploy` does not update the live site.** GitHub Pages is set to
   deploy from the Actions workflow, which runs `zensical build` on each push to
   `main`. `CLAUDE.md`, and the "publish" steps in the global instructions, still
   describe `gh-deploy`.
3. **Chapters 8 and 9 quizzes differ from the rest.** Choices sit on one line,
   with an answer key in place of a "show answer" block under each question.
4. **Chapter 16 has two full chapters.** `index.md` (about 2,900 words) repeats
   `content.md` (about 5,900 words). Other chapters use `index.md` as a short
   overview.
5. **10 MicroSims have no `index.md` and are not in the navigation:**
   audio-amp-chain, concept-map-ch3, distortion-types, falstad-to-json,
   harmonic-explorer, mesh-analysis, nodal-analysis-steps, rc-discharging,
   time-constant, time-to-frequency.

## 2. Chapter conventions

| Topic | What varies |
|---|---|
| Quiz choices | Checkbox list in chapters 1-3, 11, 13-16. Bullet list in 4-7, 10, 12. One line in 8-9. |
| Practice problems | All chapters have `problems.md`. Chapters 6, 10, 11 and 12 also have `practice.md`. Several quizzes end with their own "Practice Problems" section. |
| Section numbers | Numbered (`## 1.1`) everywhere except chapters 8 and 9. |
| Page title | Chapters 8 and 9 add "Main Content:". Chapter 6 `index.md` and chapter 16 `index.md` do not follow the "Chapter N —" heading. |
| Mascot boxes | Chapter 1 mixes `!!! mascot-*` admonitions with `<div class="mascot ...">`. Chapters 2-16 use only the `div` form. |
| Mascot guide | `docs/mascots.md` says both "four" and "Five" mascots. It gives Sparky the warnings role, but chapter 1 uses Sparky to welcome, encourage and celebrate. |
| Mascot CSS | Two files, `css/mascot.css` and `css/mascots.css`. |
| Display math | Chapters 1-3 use `$$`. Later chapters use `\[ \]`, which `CLAUDE.md` prefers. |
| Diagrams | Chapter 7 embeds no simulations. Chapters 10 and 11 embed one each. Chapter 2 embeds ten. |
| Front matter | Missing on the quizzes for chapters 1-3, 8, 9 and 13. |

## 3. MicroSims (91 folders)

| Gap | Count |
|---|---|
| No `metadata.json` | 67 |
| No lesson plan in `index.md` | 54 |
| No screenshot image | 33 |
| No fullscreen link | 21 |
| Leftover `TODO.md` | 6 (background-grid, current-meter, dc-circuit, diode, falstad-to-json, learning-graph) |
| No `main.html` | 5 (background-grid, dc-circuit, diode, falstad-to-json, learning-graph) |

Code standards, across the p5.js sims:

- **Canvas parent:** many do not use `document.querySelector('main')`. 16 use
  `document.body`, 8 use `select('main').elt`, 7 set no parent, and 6 use a
  named container or string.
- **Width:** about 45 never call `updateCanvasSize()`, so they may not fit
  their container.
- **Controls:** 37 handle mouse events and create no p5.js controls. Some are
  clickable diagrams, which is fine. Others draw their own buttons.
- **Circuit library:** only 3 load `p5-circuit-lib.js`, which `CLAUDE.md` says
  to always use.
- **p5.js versions:** 1.9.0, 1.11.3, 1.11.5, 1.11.7 and 1.11.10.

## 4. Glossary

The chapter glossaries are now merged into `docs/glossary.md`. Still to tidy:

- Possible duplicates: "Superposition" and "Superposition principle";
  "Spectrum" and "Frequency spectrum"; "Harmonics" and "Harmonic content";
  "Corner frequency" and "Cutoff frequency"; "THD" and "Harmonic distortion".
- "Dependency Graph" ends mid-sentence.
- Course-building terms (GraphRAG, Pareto Analysis, Vector Store) sit among
  circuit terms.
- Merged definitions are longer than the original short ones.

## 5. Instructions that disagree with each other

- **Controls:** project `CLAUDE.md` asks for canvas-drawn buttons. The global
  instructions ask for p5.js built-in controls only.
- **Build tool:** `CLAUDE.md` describes MkDocs. The live site is built with
  Zensical.

## Suggested order

1. Decide the standards in section 5, so later fixes have one target.
2. Rebalance quiz answers and settle on one quiz format.
3. Settle chapter 16 and the `practice.md` files.
4. Bring the MicroSims up to standard in batches.
