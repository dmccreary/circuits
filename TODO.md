# TODO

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
