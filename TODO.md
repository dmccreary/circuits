# TODO

## Cover image corrections (deferred)

`docs/img/cover.png` is the landing page cover and the social media preview. Two of its diagrams have technical errors. The generation prompt is `docs/img/cover-image-prompt.md`.

- [ ] Phasor diagram (bottom right): label the arrow **V**, not `jω`. `jω` is a frequency variable, not a phasor.
- [ ] Phasor diagram: move `|V|` next to the arrow, since the magnitude is the arrow's length. It now sits beside the dashed vertical projection.
- [ ] Bode plot (bottom center): space the decades equally on the log frequency axis. The gap from 10² to 10³ is now about twice as wide as the gaps on either side.
- [ ] Bode plot: put the −3 dB marker level with the −3 tick. It now sits above it.
- [ ] Update the prompt before regenerating. It asks for the `jω` label, and it does not mention equal decade spacing or the marker position.
- [ ] Keep the size at 1200x630 and check the new image on the landing page at desktop and phone widths.

## Phone layout (deferred)

Found while checking Chapter 2 at 375px wide. Desktop layout is the current priority.

### Simulations are too small to use comfortably

The canvases scale down to fit, so text is hard to read and sliders and buttons are hard to touch. A fix means redrawing each one with its controls stacked below the drawing.

Approximate size at 375px, as a share of full size:

| Simulation in `docs/sims/` | Scale |
|----------------------------|------:|
| `resistor-physical-structure` | 37% |
| `ohms-law-calculator` | 37% |
| `resistor-color-code` | 37% |
| `potentiometer` | 37% |
| `linear-vs-nonlinear` | 37% |
| `series-circuit` | 42% |
| `parallel-circuit` | 42% |
| `series-parallel-circuit` | 42% |
| `voltage-divider` | 42% |
| `ohms-triangle` | 63% |

- [ ] Stacked phone layout for each simulation above.
- [ ] Check touch dragging on the scaled sliders. It has not been tested.
- [ ] `ohms-triangle` has a 480px minimum canvas width. Let it reflow narrower.

### Other

- [ ] The parallel resistance formula in the Chapter 2 "Key Formula" callout is slightly wider than the screen and scrolls sideways.
- [ ] The simulations in other chapters have not been checked at phone width.
