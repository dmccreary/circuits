---
title: Square Wave Through an RC Filter
description: A square wave passes through a first-order RC low-pass filter, comparing each harmonic and the waveform before and after.
---

# Square Wave Through an RC Filter

<iframe src="main.html" height="532px" width="100%" scrolling="no"></iframe>

[Run the Square Wave Through an RC Filter MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

The input is a \(\pm 1\) V square wave. Each odd harmonic has peak amplitude \(4/(\pi n)\), and the ideal unloaded filter multiplies it by \(1/\sqrt{1+(nf_0/f_c)^2}\) and shifts it by \(-\arctan(nf_0/f_c)\). Under each pair of bars are the input peak (gray), output peak (purple) and phase shift.

**Learning objective:** Calculate how a first-order low-pass filter scales and shifts each harmonic, and predict the shape of the output waveform.

## Try It

1. With both sliders at 1000 Hz, calculate the output peak of the 3rd harmonic, then check it under the bars.
2. **Shape-shifter challenge.** Make the output look almost square, then almost triangular. What did you do to \(f_c\) each time?
3. Set \(f_c\) to 100 Hz and \(f_0\) to 1000 Hz. Why does the circuit now behave like an integrator?

## Limitations

The waveform is the sum of odd harmonics through n = 199, so the sharpest corners are slightly rounded.

## Source

Adapted from [FFT Waveform Types](https://dmccreary.github.io/signal-processing/sims/fft-waveform-types/) in *Signal Processing with AI* by Dan McCreary (CC BY-NC-SA 4.0).
