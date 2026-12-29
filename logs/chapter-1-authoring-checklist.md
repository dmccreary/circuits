# Chapter 1 change record and migration checklist

Use [Chapter 1](../docs/chapters/01-electric-charge-basic-quantities/index.md) as the worked example. Chapters 1 and 2 have moved to the direct lesson layout. The Sparky conversion and frame cleanup already cover all 16 chapters. The [content generation guide](../CONTENT-GENERATION-GUIDE.md) is the canonical source for shared rules and reusable examples. This checklist records the migration and its checks.

## Per-chapter migration

- [ ] Compare the working copies of `index.md` and `content.md` before editing. Preserve unique material, front matter, the chapter title, lesson sections, equations, simulations, worked examples, review questions, end-of-lesson recap and annotated references. Keep one H1 and one lesson at the chapter root.
- [ ] Replace the two introductory overviews and long summary with a two-sentence hook and concrete learning goals inside `<div data-tts-summary="true" markdown>`. Leave blank lines around the Markdown inside the div. Close the div before the compact prerequisites line and its course-description link. Chapter 1 asks why two resistors heat differently and gives three learning goals.
- [ ] Keep the annotated references link near the end. Move the complete concept impact table into a closed `<details markdown>` with a descriptive summary and count. Chapter 1 has 15 rows. The audio controls follow this section.
- [ ] In [mkdocs.yml](../mkdocs.yml), keep `navigation.indexes` and put the bare chapter `index.md` path first under the chapter title. Remove the separate Overview and Content entries. Keep Problems, Quiz and Annotated References. Check the chapter list and next-page navigation.
- [ ] After moving the lesson, delete `content.md`. Do not add a `content/index.html` redirect: the author had all `content/` folders removed in December 2026, including those in Chapters 1 and 2.
- [ ] Update internal links to the final page and rendered heading IDs. Check relative images and MicroSim paths at the new depth. Chapter 1 keeps unnumbered anchors for Electrical Ground and Circuit Schematic Symbols alongside the numbered headings for old incoming links. The eight repaired links in [faq-general.md](../docs/faq-general.md) still point to the separate lessons in Chapters 5, 10, 12, 13 and 15. Update those links as each lesson moves.

## Shared changes to verify during migration

- **Narration** uses [tts-reader.js](../docs/js/tts-reader.js) and [extra.css](../docs/css/extra.css). The marked introduction supplies the speech and the article footer holds the controls. See [chapter structure](../CONTENT-GENERATION-GUIDE.md#chapter-structure-and-navigation).
- **Sparky** replaced all legacy roles. The one-time frequency exception preserved 73 existing callout bodies and four additional Sparky appearances. Warning portraits use the natural aspect ratio and responsive spacing in [mascot.css](../docs/css/mascot.css). Follow the [pose and image rules](../CONTENT-GENERATION-GUIDE.md#sparky-and-images).
- **Math** in the Power Trio needed a blank line after the portrait so Markdown preserved the display delimiters. Display equations now start at the left with modest spacing, including in admonitions. The [equation examples](../CONTENT-GENERATION-GUIDE.md#equations) show the working callout and the rare `equation-centered` opt-in.
- **Blue frames** distinguish [interactive MicroSims](../CONTENT-GENERATION-GUIDE.md#interactive-microsims). Section 1.6 Conductance is the static comparison example. The shared styles also cover tables, summaries, examples and expandable notes.

## Verification before handoff

- [ ] Run `git diff --check` and `zensical build --strict`. Review the diff for unrelated changes. Use the existing local server when running.
- [ ] Open the chapter from navigation. Test a bookmarked Content URL with a hash, related FAQ and simulation links, all exercise links and the collapsed scores.
- [ ] Check a single footer player, keyboard activation, pause, resume, progress, Stop and natural completion. Confirm speech covers only the introductory text. Simulated speech tests establish control behavior. Verify audible output separately with a browser voice.
- [ ] Compare source and rendered callout counts and bodies. Check image loading, alt text and wrapping at 375px and 1440px. Search published pages and styles for retired mascot names, raw admonition syntax and broken images.
- [ ] Inspect actual KaTeX output, including fractions, exponents and inline math. Verify `.katex-display` inside formula callouts and no `.katex-error`. Inspect section 1.6 Conductance for a clear background and zero border. Confirm one frame per MicroSim and check keyboard focus.
- [ ] Check left alignment and spacing on desktop and mobile in Conductance and the Power Trio. Verify that a long equation scrolls within its own area and that multiline cases retain their columns. Check the optional centered wrapper separately.
- [ ] Leave a blank line before lists. Check that “What we know” in 1.13 renders as two bullets and that the closing recap uses a short list in normal body type.
- [ ] At 375px, check that the final values in 1.4 and 1.13 are visible without scrolling. For long calculations, use the KaTeX aligned environment with an alignment marker before each equals sign that starts a new step. Keep local scrolling as a fallback for indivisible expressions.
- [ ] Check table type against body text. Chapter 1 opts into `chapter-tables` for 15px cells beside 16px prose. The `equation-reference` wrapper lets the Key Equations Reference rows fill the available width. At 375px and 320px, verify wide tables scroll inside their wrappers and the page stays within the viewport.
- [ ] Record any exceptions when applying the pattern to another chapter.

## Verified baseline

The strict build passed. Rendered checks found 77 chapter callouts including 17 definitions, 174 typeset expressions in callouts, 216 unframed static blocks and 69 single-framed chapter MicroSims. Chapter 1 had six working simulation URLs. Desktop and phone checks covered the warning and Power Trio. Footer audio was tested with simulated speech. These counts describe this revision and do not set future quotas.

## Chapter 2 migration

The lesson moved to the chapter root with a `content/index.html` redirect. The long overview became a hook and three goals, the recap became a list, the key equations use `equation-reference`, long calculations are aligned, and the self-check now has explained answers. The 18 concept scores are unchanged. No welcome, encouragement or celebration callouts were added.

Chapter 2 simulation frames now match each drawing's height. The voltage divider was blank because it called `map()` before `setup()`; that is fixed, and its canvas was made taller so its buttons show. The ten canvases now scale to their frames (CSS on the canvas, `aspect-ratio` on the iframes). The potentiometer controls moved into their panel and overlapping labels there and in the resistor structure were separated. Still open: at 375px the scaled text and touch targets are very small; a stacked phone layout would need each simulation redrawn.

## Chapters 3–16 migration

All 16 chapters now have the direct lesson layout, expanded toward the concept depth targets. MicroSims were left for a later pass. All chapter `content/` redirect folders were removed, so old Content URLs return "not found".
