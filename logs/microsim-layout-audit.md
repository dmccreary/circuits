# MicroSim Layout and Functionality Audit (2026-12-29)

Every MicroSim in `docs/sims/` with a page to load, plus the simulations that
chapters embed from the signal-processing textbook, was loaded in a headless
browser at the width chapters use (648px). Each was then driven: every slider
to both ends, every button and menu, and clicks on the drawing. Screenshots of
the repaired simulations were reviewed by eye.

## What was wrong

- **Clipped on the left and controls off their labels.** Many simulations drew
  a 700-820px canvas in a 648px chapter frame.
- **Controls below the frame.** 163 of 320 page/width checks of embedded frames
  cut off part of the simulation partway through the repair. The final check
  found none, apart from the learning graph viewer, whose list scrolls.
- **Labels on wires, on curves or on each other**, mostly at slider extremes or
  in the last step of a walkthrough.
- **Broken or empty.** `wire` and `templates` had no working page. `circuit-lib`
  drew only two of its five parts. `circuit-similarity` showed no chart in its
  frame.

## Physics and answer changes to review

These change what students see, so they deserve an author's check.

| Simulation | Change |
|---|---|
| `series-circuit` | Answer key is now 3 nodes and 3 branches, matching Chapter 1 section 1.9 |
| `opamp-configurations` | All three schematics redrawn. The input resistor had been unconnected |
| `opamp-golden-rules` | When the output clips, V- is no longer shown as 0 V |
| `iv-characteristics` | Curves no longer flatten at 20 mA |
| `second-order-filter` | High-pass peak gain corrected. Damping names corrected. Starts at Q = 1, 1 kHz |
| `distortion-types` | Two-tone spectrum no longer shows false bars. The two-tone checkbox works |
| `audio-amp-chain` | Clipping carries to later stages. Noise floor follows the gain |
| `audio-signal-chain` | Consumer line level is -10 dBV (was labelled 0). Tone controls reach the power amp |
| `first-order-filters`, `filter-frequency-response` | Default R is exactly 1 kΩ |
| `mutual-inductance`, `phasor-transform`, `rms-calculation` | Start stopped, as the content guide requires |

Printed answers for the bridge, mesh, supermesh, supernode, superposition,
matrix, delta-wye and KVL/KCL simulations were compared with an independent
calculation and agree.

## Decisions for the author

- [ ] **Delta-wye names differ.** The simulation uses Ra, Rb, Rc for the delta
      and R1, R2, R3 for the wye. Chapter 3 uses Rab, Rbc, Rca and Ra, Rb, Rc.
- [ ] **`mutual-inductance`:** the iron core only raises k from 0.45 to 0.52.
      The page says iron takes k toward 1.
- [ ] **`linear-vs-nonlinear`:** the voltage slider covers ±2 V. Is that enough?
- [ ] **`node-branch-trainer`** shows the expected counts while students count.
- [ ] **`audio-signal-chain`** has no limiter, so full gain reads 125 kW.

## Not done

- Phone layout. It stays deferred in `TODO.md`.
- Many simulations still draw their own sliders and buttons instead of using
  p5.js controls. They work, and were aligned but not converted.
- `diode`, `falstad-to-json` and `learning-graph` have no page to test.
- Two repairs (`fft-live-audio`, `fft-waveform-types`) are in the
  signal-processing repository and reach this book after that site is deployed.

## Keeping it this way

Each simulation records its height in a `CANVAS_HEIGHT` comment. After changing
one, update the comment and run `sync-iframe-heights.py` from the
`microsim-utils` skill. The layout rules learned here are in that skill's
`common-fixes.md`.
