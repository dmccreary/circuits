---
title: Intermodulation Distortion Lab
description: Two tones pass through an amplifier with quadratic and cubic terms while an FFT reveals the harmonics and intermodulation products.
---

# Intermodulation Distortion Lab

<iframe src="main.html" height="614px" width="100%" scrolling="no"></iframe>

[Run the Intermodulation Distortion Lab MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

The amplifier obeys \(v_{out} = v_{in} + a_2 v_{in}^2 + a_3 v_{in}^3\), where \(v_{in}\) is the sum of two sine tones with 0.5 V peak each (0.8 V and 0.2 V for the SMPTE preset). Blue marks the input tones, red the intermodulation products and gold the harmonics.

**Learning objective:** Predict the frequencies of the second- and third-order intermodulation products of two tones, and identify which amplifier term creates each one.

## Try It

1. **Predict.** With tones at 1000 Hz and 1500 Hz, write down every frequency you expect from the even term alone.
2. Raise **Even term a2** and check your list. Then return it to zero and raise **Odd term a3**.
3. **Phantom tone challenge.** Choose the CCIF preset. Neither input is near 1 kHz. Which slider creates a 1 kHz tone?
4. Which products sit so close to the inputs that a filter could not remove them?

Play uses your speakers, so start with the volume low. Tones near 19 kHz are inaudible to many people.

## Limitations

This model has no frequency-dependent behavior and no noise. It does not clip.

## Source

Adapted from [FFT with Two Oscillators](https://dmccreary.github.io/signal-processing/sims/fft-2-osc/) in *Signal Processing with AI* by Dan McCreary (CC BY-NC-SA 4.0).
