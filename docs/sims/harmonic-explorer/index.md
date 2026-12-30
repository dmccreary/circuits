---
title: Harmonic Content Explorer
description: Build square, triangle and sawtooth waves from up to seven harmonics, and see the waveform and spectrum change together.
---

# Harmonic Content Explorer

<iframe src="main.html" title="Harmonic Content Explorer" height="578px" width="100%" scrolling="no"></iframe>

[Run the Harmonic Content Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

The black curve is the sum of up to seven sine waves at multiples of the fundamental frequency \(f_0\). The thin colored curves are the individual harmonics, and the bars show their magnitudes. The formula under the charts updates as you change them. Amplitudes are scaled so that the fundamental of each preset is 1.

**Learning objective:** Predict how adding or removing a harmonic changes the shape of a periodic waveform.

## Try It

1. **Predict.** Choose **Square** and press **Step Through**. Before each **Add Next**, say whether the new harmonic will flatten the top or sharpen the edges. Steps 2, 4 and 6 change nothing. Why?
2. Compare **Square** and **Triangle**. Both contain only odd harmonics. Which one has harmonics that shrink faster, and how does that show in the waveform?
3. Choose **Sawtooth** and find the harmonics that the square wave does not have.
4. **Sign challenge.** Start from **Square** and drag H3 to about −0.33. The bars stay the same, but the waveform changes. What information is missing from a magnitude spectrum?

## Limitations

Seven harmonics are not enough to draw a true corner, so ripples remain near the edges of the square and sawtooth waves. Adding more harmonics narrows the ripples but does not remove the overshoot at a jump, which is known as the Gibbs phenomenon.

## Related Chapters

- [Chapter 14 — Signals and Audio Lab](../../chapters/14-signals-audio-lab/index.md)
