# Circuits content generation guide

This is the canonical authoring guide for anyone or any agent creating or revising Circuits content. Apply the sections relevant to the requested work. Keep shared conventions here and record chapter-specific changes in the [Chapter 1 migration checklist](logs/chapter-1-authoring-checklist.md).

Read this guide before drafting student-facing chapters, lesson plans, workshops, quizzes, FAQ entries, glossary entries or simulations. Instructor-only notes and answer keys are exempt from the mascot and student voice guidance.

## Start with the course

Read the [course description](docs/course-description.md), the relevant chapter and its neighbors, the [glossary](docs/glossary.md), and the navigation in [mkdocs.yml](mkdocs.yml). Check the working tree for existing edits. Edit sources under `docs/` and shared assets in place. Zensical generates `site/`.

Use [Chapter 1](docs/chapters/01-electric-charge-basic-quantities/index.md) as the example for new or explicitly migrated chapters. Some older chapters still split the overview and lesson. Check both files before editing and keep unrelated migrations separate.

## Plan concept depth

Use the [learning graph](docs/learning-graph/learning-graph.json) to check prerequisites and sequence concepts. Each node’s `cis` is its Concept Impact Score. A foundational idea such as charge supports many later concepts, so give it space for explanation, demonstration and practice.

For a full lesson draft, use the chapter-content generator’s Step 2.3b as a planning aid. Normalize against the maximum score across the **whole book**. Compute `E = log(1 + cis) / log(1 + maximum_cis)`, using zero if the maximum is at most one.

| Depth | Score | Approximate words per concept | Include |
| --- | --- | --- | --- |
| A | E ≥ 0.5 | 500–750 | Worked example and a diagram, table, chart or MicroSim |
| B | 0.2 ≤ E < 0.5 | 250–400 | Worked example |
| C | E < 0.2 | 120–200 | Precise definition and an example if it helps |

Sum the concept estimates to plan a chapter. Treat them as guidance. Stop when the concept is clear. If an explanation needs more substance, add a calculation, a useful contrast between circuit behaviors or an experiment the reader can try. Avoid boilerplate openings, repeated definitions and padding. Keep scores in the collapsed table, outside the teaching narrative.

## Write a lesson students can use

- Open with a concrete circuit question and a reason to investigate it. Connect the explanation to what students can predict, calculate, measure or troubleshoot.
- Introduce each physical quantity, its symbol and SI unit together. State voltage polarity, reference node and current direction where needed. Distinguish peak and RMS values, frequency and angular frequency, and ideal models and component limits.
- In worked examples, sketch or describe the circuit, list the known values, choose a relation, substitute with units and check the magnitude and sign. Compare the result to a physical expectation or a simulation.
- Keep equations, diagrams, prose, answer keys and simulation defaults consistent. Check calculations independently. Preserve established notation, accessible descriptions and safety cautions.
- Connect problems and quiz questions to the learning goals. Explain why an answer works. Check referenced sections and annotate each source with what it helps the reader understand. Reuse established glossary entries.

## Chapter structure and navigation

Leave a blank line before every numbered or bulleted list so Zensical parses it. Indent nested material consistently. Give each new reader-facing page an entry in the existing side navigation. Keep supporting assets and redirects out of navigation.

Keep descriptive front matter, one H1 and numbered sections. Use the existing `unit1-styled` wrapper where present. Make the chapter title open the lesson directly. Put a two-sentence hook and concise learning goals in the marked summary, followed by one compact prerequisites line outside it. Avoid a second introductory overview. Keep the lesson recap, worked examples, review questions and annotated references.

```markdown
<div data-tts-summary="true" markdown>

Why do two resistors connected across the same battery heat up differently? You can predict the difference from the voltage and resistance.

**Learning goals**

- Calculate the current through each resistor.
- Compare power dissipation with the rated power.

</div>

**Prerequisites** — Basic algebra. See the [course description](../../course-description.md).
```

Adapt the example to the actual course prerequisites. At the end, put the existing concept impact table inside a closed `<details markdown>` with a `<summary>` giving the correct count. Preserve all scores. Leave blank lines around Markdown inside HTML wrappers.

[The reader](docs/js/tts-reader.js) uses the marked text and appends one small **Listen to Summary** button at the article footer. Keep playback controls out of the introduction and the narration text. Stop and progress appear only during an active session. Verify the idle, playing, paused and completed states.

In `mkdocs.yml`, keep `navigation.indexes`. Put the bare chapter `index.md` first under the chapter title, then Problems, Quiz and Annotated References. When migrating, remove the separate Overview and Content entries and consolidate the lesson at the root. Preserve old bookmarks using the [Chapter 1 redirect](docs/chapters/01-electric-charge-basic-quantities/content/index.html) with a relative canonical link, query string, hash and HTML fallback. Retire the old `content.md` only after merging unique material. Update incoming links, preserve useful anchor aliases, and check the generated heading IDs.

## Sparky and images

Sparky the Lightbulb is the only teaching mascot. Use the [callout examples](docs/mascots.md), [pose preview](docs/learning-graph/mascot-test.md) and [shared styles](docs/css/mascot.css). Every formal definition callout uses Sparky. Keep normal frequency guidance for new work. The one-time conversion of existing callouts retained every appearance regardless of frequency.

| Purpose | Admonition | Portrait in `docs/img/mascots/` |
| --- | --- | --- |
| Definition | `mascot-definition` | `neutral.png` |
| Key formula or reasoning | `mascot-thinking` | `thinking.png` |
| Practical tip | `mascot-tip` | `tip.png` |
| Mistake or safety warning | `mascot-warning` | `warning.png` |
| Welcome, encouragement, celebration | `mascot-welcome`, `mascot-encouraging`, `mascot-celebration` | `welcome.png`, `encouraging.png`, `celebration.png` |

```markdown
!!! mascot-definition "Sparky’s Definition — Electric Current"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Electric current is the rate at which charge passes a point in a circuit.
```

Use Markdown image syntax, meaningful alt text and source-relative paths. Use attribute lists for classes and sizes. Raw HTML image paths can resolve incorrectly on non-index pages. Give diagrams alt text describing the connections or observation that matters. Use one portrait per callout. Keep the original image aspect ratio. For warning spacing, compare with the pose preview and adjust the shared float and paragraph margins. Avoid fixed square slots, clipping, or edits to the artwork.

## Equations

Use KaTeX with `\(...\)` for inline expressions and `\[...\]` for display equations. Existing dollar delimiters are supported. Keep a short expression such as `\(V = IR\)` in the sentence. Use a display for derivations or a result that needs its own line.

**Display equations start at the left edge of the available text column**, including in admonitions. The [shared stylesheet](docs/css/extra.css) supplies modest vertical spacing. Preserve the alignment inside multiline expressions and horizontal scrolling for long formulas. Avoid manual spacing, extra paragraphs and per-page CSS. The optional `chapter-equation` wrapper groups formulas and explanations.

Close surrounding raw HTML paragraphs before an admonition. Indent each content line four spaces and leave blank lines before and after a display. A formula immediately following an image in the same paragraph can lose the backslashes needed for rendering.

```markdown
!!! mascot-thinking "Key Formula: The Power Trio"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[P = VI = I^2R = \frac{V^2}{R}\]

    Use \(P = VI\) when you know voltage and current.
```

For a rare standalone headline equation, explicitly opt in to centering around that equation alone.

```markdown
<div class="equation-centered" markdown>

\[P = VI\]

</div>
```

## Interactive MicroSims

Reserve a single blue rectangular frame for an interactive MicroSim. Static formulas, summaries, tables, images, notes and examples should remain visually distinct. Use plain Markdown or `chapter-block` for ordinary spacing. Keep keyboard focus indicators visible.

```html
<div class="microsim-frame">
<iframe src="/circuits/sims/water-flow-analogy/main.html" title="Water flow analogy for electric current" width="100%" height="450"></iframe>
</div>
```

When a change in a parameter or time reveals the concept, embed a working MicroSim. Reuse an appropriate existing one first. New simulations live in `docs/sims/<kebab-case-id>/` with an embeddable `main.html` and a teaching page in `index.md`. Choose p5.js for circuit drawings and physical models, Chart.js for plotted data, vis-network for interactive graphs, or Mermaid for a static process diagram.

[The fullscreen script](docs/js/microsim-fullscreen.js) adds a Full page link to chapter embeds containing `sims/` in the source. Verify that it opens the same simulation and avoid a duplicate button. Use the actual simulation path and drawing height. Give students a prediction to make, a control to change and an outcome to observe. Check controls at phone width and confirm the frame contains the whole drawing and control area.

For p5.js circuits, use the [shared component library](src/circuits-js-lib/p5-circuit-lib.js). Use its resistor, inductor, capacitor, battery, photoresistor and animated wire functions with the established orientation and label constants. Keep drawings and controls responsive.

- Start animations stopped. Place canvas-based Start/Stop and Reset controls together at lower left. Reset returns to the stopped initial state. Advance `animationTime` by `deltaTime` only while running. Use a slow observable speed, typically a multiplier around 25–30.
- Use a light gray control area about 100 px high with adequate margins. Right-align each slider label, current value and unit to the left of its track. Allow at least 250 px of label space in the standard layout and provide labeled ticks for discrete values. Check for overlap on narrow screens.

## Verify the result

1. Run `git diff --check` and `zensical build --strict` from the repo root. Use the existing preview server when one is running. Keep generated output out of source edits.
2. Open the rendered page at desktop and phone widths, for example 1440 and 375 px. Follow navigation, old URLs, anchors, references and simulation links. Check the score disclosure, footer audio and keyboard access. Distinguish simulated playback checks from hearing actual speech.
3. Check that each callout has the intended title and one loaded Sparky image. Compare warning spacing with the mascot preview. Inspect the rendered math, including `.katex-display`, fractions, exponents and inline notation. Look for raw delimiters and `.katex-error`. Confirm that wide equations scroll locally and the page itself fits the viewport.
4. Compare a plain static equation such as Chapter 1 Conductance with a framed simulation. Exercise the simulation controls and check that interactive areas and static material are distinguishable.
5. Review the source diff against the requested scope. Record meaningful exceptions and remaining verification limits. Update this guide when a shared convention changes.


## Template provenance

Adapted for Circuits from the `book-installer` v1.0.9 initialization assets in `ibook-skills` (CC BY-NC 4.0), especially `assets/init-textbook/CONTENT-GENERATION-GUIDE.md` and `AGENTS.md.template`. The Circuits examples, chapter layout, Sparky poses, math styling and p5.js controls reflect this repository. Keep these local choices when consulting newer generic templates.
