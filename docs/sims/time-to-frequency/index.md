---
title: Time Domain to Frequency Domain
description: Compare common periodic waveforms with their frequency spectra, side by side.
---

# Time Domain to Frequency Domain

<iframe src="main.html" title="Time Domain to Frequency Domain" height="460px" width="100%" scrolling="no"></iframe>

[Run the Time Domain to Frequency Domain MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

The left chart shows three periods of a waveform built from its harmonics. The right chart shows the amplitude of each harmonic. Turn on **Show harmonics on time plot** to color the bars to match the sine waves that make up the waveform. Amplitudes are scaled so that the fundamental is 1.

**Learning objective:** Match a periodic waveform to its spectrum, using which harmonics are present and how quickly they shrink.

## Try It

1. **Predict.** Which harmonics will a triangle wave have? Compare its spectrum with that of the square wave.
2. Change \(f_0\) and watch both charts. What happens to the period, and to the spacing between the spectral lines?
3. Choose **Pulse** and set the duty cycle to 25%. Which harmonics disappear? Try 20% and look for the pattern.
4. Switch to **dB**. In a square wave, how many decibels below the fundamental is the 3rd harmonic? Check it with \(20\log_{10}(1/3)\).

## Limitations

The waveform is built from at most 15 harmonics, so square, sawtooth and pulse edges show ripples. The pulse is shown without its DC level. Because each spectrum is scaled to its own fundamental, you cannot compare actual amplitudes between pulses with different duty cycles.

## Related Chapters

- [Chapter 8 — AC Signals and Sinusoids](../../chapters/08-ac-signals-sinusoidal/index.md)
- [Chapter 14 — Signals and Audio Lab](../../chapters/14-signals-audio-lab/index.md)
