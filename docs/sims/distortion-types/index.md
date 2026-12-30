---
title: Distortion Types Visualizer
description: Compare soft, hard and asymmetric clipping of a sine wave, and see how each one changes the harmonic spectrum and THD.
---

# Distortion Types Visualizer

<iframe src="main.html" title="Distortion Types Visualizer" height="680px" width="100%" scrolling="no"></iframe>

[Run the Distortion Types Visualizer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

A sine wave passes through a stage that distorts it. The dashed line is the input and the solid line is the output. The spectrum shows the fundamental in blue and the added harmonics in red, relative to the fundamental. Total harmonic distortion compares the harmonics with the fundamental:

\[\text{THD} = \frac{\sqrt{A_2^2 + A_3^2 + \cdots + A_{10}^2}}{A_1} \times 100\%\]

**Learning objective:** Predict whether a type of clipping creates odd harmonics, even harmonics or both, and relate it to the symmetry of the waveform.

## Try It

1. **Predict.** Soft clipping flattens the top and bottom of the wave equally. Will the 2nd harmonic appear? Check the spectrum.
2. Choose **Hard Clip** and set the drive level to 0.60. The THD is zero. Raise the drive slowly and note where distortion begins. What does that tell you about the clipping threshold?
3. Choose **Asymmetric** and look for even harmonics. How does the output waveform differ above and below zero?
4. Switch the spectrum to **dB**. Which harmonics can you now see that were too small on the linear scale?

## Limitations

The clipping curves are simple mathematical models, not measurements of a particular amplifier. The IMD view does not contain a whole number of cycles of both tones, so some of its bars are errors from the calculation and appear even when there is almost no distortion. Use the [Intermodulation Distortion Lab](../intermodulation-distortion/index.md) to study intermodulation.

## Related Chapters

- [Chapter 14 — Signals and Audio Lab](../../chapters/14-signals-audio-lab/index.md)
