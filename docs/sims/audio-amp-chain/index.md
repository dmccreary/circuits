---
title: Audio Amplifier Chain
description: Follow a microphone signal through a preamp, mixer and power amplifier, and find the gain at which the preamp clips.
---

# Audio Amplifier Chain

<iframe src="main.html" title="Audio Amplifier Chain" height="630px" width="100%" scrolling="no"></iframe>

[Run the Audio Amplifier Chain MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

Each block shows its output level in dBV, where 0 dBV is 1 V RMS. Gains in decibels add, so the preamp output is the microphone level plus the preamp gain. The model limits the preamp to +6 dBV. The power stage also shows the power it would deliver to an 8 Ω speaker, \(P = V_{rms}^2/8\).

**Learning objective:** Calculate the level at each stage of an audio chain in dBV, and predict when a stage will clip.

## Try It

1. **Predict.** The microphone is at −50 dBV. What preamp gain brings the output to 0 dBV? Set it and check the Preamp block.
2. Work out the gain at which the preamp passes its +6 dBV limit. Choose **Preamp** under **View stage** and raise the gain 1 dB at a time until the peaks flatten.
3. With the preamp clipping, turn **Master Volume** down and view the **Speaker** stage. Its level falls. Does turning down the volume repair the damage done by the preamp?
4. Set the microphone to −40 dBV, the preamp gain to 40 dB and the master volume to 0 dB. Calculate the power into 8 Ω, then compare it with the display.

## Limitations

The mixer has unity gain, and the power stage applies only the master volume, so this model never reaches its +20 dBV power amplifier limit. Only the clipping stage is drawn with flattened peaks. The later stages carry the reduced level but are drawn as clean sine waves, although a real clipped signal stays clipped. **Show noise floor** adds noise that is much larger than a real preamp would produce, to make it visible.

## Related Chapters

- [Chapter 15 — Audio Applications](../../chapters/15-audio-applications/index.md)
