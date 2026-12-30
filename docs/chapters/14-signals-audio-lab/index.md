---
title: Chapter 14 — Signal Analysis and Fourier Series
description: Build periodic signals from sinusoids, read their spectra, use waveform symmetry and predict what a filter or amplifier does to them
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 14 — Signal Analysis and Fourier Series

<div data-tts-summary="true" markdown>

Why does a 1 kHz square wave sound harsher than a 1 kHz sine wave, and why does a low-pass filter round off its corners? You can predict both by splitting the waveform into sinusoids and following each one through the circuit.

**Learning goals**

- Find the fundamental frequency, harmonics and Fourier coefficients of a periodic signal.
- Read and sketch amplitude and phase spectra, and compare the harmonic content of square, triangle and sawtooth waves.
- Use even, odd and half-wave symmetry to remove coefficients before integrating.
- Predict how a filter or a nonlinear amplifier changes a periodic waveform.

</div>

**Prerequisites** — Signals and passive components ([Chapter 5](../05-passive-components/index.md)), sinusoidal AC signals ([Chapter 8](../08-ac-signals-sinusoidal/index.md)) and frequency response ([Chapter 11](../11-frequency-response-bode/index.md)).

## 14.1 Introduction

Every circuit you have analyzed so far has a well-defined response to a sinusoidal input: the transfer function \(H(j\omega)\) scales the amplitude and shifts the phase. Real signals such as speech, music, clock pulses and sensor readings are rarely pure sinusoids. How do you predict what a filter or amplifier will do to them?

The key is a result that Jean-Baptiste Joseph Fourier presented around 1807: a periodic signal can be written as a sum of sinusoids. A signal \(f(t)\), usually a voltage or current, is **periodic with period \(T\)** (in seconds) if \(f(t+T) = f(t)\) for all \(t\).

!!! mascot-definition "Sparky’s Definition — Fourier Series"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A Fourier series represents a periodic signal \(f(t)\) with period \(T\) as a DC component plus a sum of harmonically related sinusoids:

    \[f(t) = a_0 + \sum_{n=1}^{\infty}\left[a_n\cos(n\omega_0 t) + b_n\sin(n\omega_0 t)\right]\]

    Here \(\omega_0 = 2\pi/T\) is the fundamental angular frequency in rad/s. The sum is generally infinite, and \(a_0\), \(a_n\) and \(b_n\) carry the units of \(f(t)\).

The series turns one hard problem into many easy ones. A linear circuit obeys superposition, so you can solve for each sinusoid with phasors and add the answers. It also gives you a second view of the signal. Instead of plotting voltage against time, you can plot how large each sinusoid is against its frequency.

The waveforms you meet in electronics all have such a series. A mathematical fine point: where the waveform jumps, the series converges to the midpoint of the jump. A sum with only a finite number of terms overshoots near a jump by about 9 % of the jump height, an effect called the **Gibbs phenomenon**. Adding terms makes the overshoot narrower, but not shorter.

## 14.2 The Fourier Series Formula

Each value of \(n\) contributes a pair of terms, \(a_n\cos(n\omega_0 t)\) and \(b_n\sin(n\omega_0 t)\), at the same frequency. To build the series for a given waveform, you need the numbers \(a_0\), \(a_n\) and \(b_n\).

### Fourier Coefficients

The coefficient formulas follow from the **orthogonality** of sines and cosines: over one period, the product of two different basis functions averages to zero. Multiplying \(f(t)\) by one basis function and integrating therefore isolates its coefficient.

!!! mascot-thinking "Key Formula: Fourier Coefficient Integrals"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[a_0 = \frac{1}{T}\int_0^T f(t)\,dt\]

    \[a_n = \frac{2}{T}\int_0^T f(t)\cos(n\omega_0 t)\,dt\]

    \[b_n = \frac{2}{T}\int_0^T f(t)\sin(n\omega_0 t)\,dt\]

    \(a_0\) is the **average value** (DC component). The factor is \(1/T\) for \(a_0\) but \(2/T\) for \(a_n\) and \(b_n\).

You may integrate over any interval of length \(T\), such as \([-T/2,\ T/2]\). Choose the limits that make the integral simplest.

### Amplitude–Phase Form

A cosine and a sine at the same frequency combine into one sinusoid with a **peak** amplitude \(c_n\) and phase \(\phi_n\):

<div class="chapter-equation" markdown>

\[f(t) = a_0 + \sum_{n=1}^{\infty} c_n \cos(n\omega_0 t + \phi_n)\]

\[c_n = \sqrt{a_n^2 + b_n^2}, \qquad \phi_n = \operatorname{atan2}(-b_n,\ a_n)\]

</div>

The two-argument arctangent keeps track of the quadrant. When \(a_n > 0\), it equals \(-\arctan(b_n/a_n)\).

**Worked example: combine one pair of terms.** A voltage with \(f_0 = 100\) Hz is \(v(t) = 2 + 3\cos(\omega_0 t) + 4\sin(\omega_0 t)\) V, where \(\omega_0 = 2\pi(100) = 628\) rad/s.

- The DC component is \(a_0 = 2\) V.
- The peak amplitude is \(c_1 = \sqrt{3^2 + 4^2} = 5\) V.
- The phase is \(\phi_1 = \operatorname{atan2}(-4,\ 3) = -53.1^\circ\).

So \(v(t) = 2 + 5\cos(\omega_0 t - 53.1^\circ)\) V. As a check, at \(t = 0\) both forms give 5 V. The voltage swings from \(-3\) V to \(+7\) V, centered on the 2 V average.

#### Diagram: Wrap a Signal Around a Circle

Those coefficient integrals multiply a signal by a spinning reference and average the result. Here you can watch that happen. **Hunt for the frequency:** change the circle period until the center of mass jumps away from the middle. How does that period compare with the signal's period?

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/frequency-detection/main.html" title="Wrap a Signal Around a Circle" width="100%" height="597px" scrolling="no"></iframe>
</div>

## 14.3 Fundamental Frequency and Harmonics

### Fundamental Frequency

!!! mascot-definition "Sparky’s Definition — Fundamental Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The fundamental frequency \(f_0\) of a periodic signal is the reciprocal of its shortest period \(T\):

    \[f_0 = \frac{1}{T}, \qquad \omega_0 = 2\pi f_0\]

    \(f_0\) is in hertz (cycles per second) and \(\omega_0\) is in radians per second.

The fundamental sets the repetition rate of the whole waveform. In music, it usually sets the pitch you hear. It is not necessarily the largest component, and it can even be missing. When several sinusoids are added, the fundamental frequency is the greatest common divisor of their frequencies: the fastest rate at which all of them can start a new cycle together.

**Worked example: find the fundamental.** A test signal contains sinusoids at 400 Hz, 600 Hz and 1000 Hz.

The greatest common divisor of 400, 600 and 1000 is 200, so

\[f_0 = 200\text{ Hz}, \qquad T = \frac{1}{200\text{ Hz}} = 5\text{ ms}\]

In 5 ms the three sinusoids complete 2, 3 and 5 whole cycles, so the sum repeats. They are the 2nd, 3rd and 5th harmonics of a 200 Hz fundamental that has zero amplitude. On an oscilloscope you would still measure a 5 ms period, even though a spectrum analyzer shows nothing at 200 Hz.

If you change the 1000 Hz component to 1100 Hz, the greatest common divisor drops to 100 Hz and the period doubles to 10 ms. A small change in one component can change the repetition rate of the whole signal.

#### Diagram: Build the 400, 600 and 1000 Hz Signal

Set the three sliders to 400, 600 and 1000 Hz and press **Start**. **Find the missing fundamental:** the waveform repeats every 5 ms, but is there a spike at 200 Hz? Then move the third tone to 1100 Hz and predict the new period.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-3-osc/main.html" title="Build the 400, 600 and 1000 Hz Signal" width="100%" height="582px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

### Harmonics

!!! mascot-definition "Sparky’s Definition — Harmonics"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Harmonics are the sinusoidal components of a periodic signal at integer multiples of its fundamental frequency. The \(n\)th harmonic has frequency \(nf_0\) and angular frequency \(n\omega_0\).

| Harmonic number \(n\) | Frequency | Name | Example with \(f_0 = 500\) Hz |
|---|---|---|---|
| 1 | \(f_0\) | Fundamental (1st harmonic) | 500 Hz |
| 2 | \(2f_0\) | 2nd harmonic | 1000 Hz |
| 3 | \(3f_0\) | 3rd harmonic | 1500 Hz |
| 4 | \(4f_0\) | 4th harmonic | 2000 Hz |
| \(n\) | \(nf_0\) | \(n\)th harmonic | \(500n\) Hz |

Harmonics with \(n = 1, 3, 5, \ldots\) are **odd harmonics**, and those with \(n = 2, 4, 6, \ldots\) are **even harmonics**. Odd and even refer to the harmonic number, not the frequency in hertz.

**Worked example: list the harmonics of a square wave.** A 500 Hz square wave switches between \(+2\) V and \(-2\) V with equal time at each level. It contains only odd harmonics, with peak amplitudes \(c_n = 4A/(n\pi)\), where \(A = 2\) V (Section 14.6 shows the series).

| \(n\) | Frequency | Peak amplitude | RMS value \(c_n/\sqrt{2}\) |
|---|---|---|---|
| 1 | 500 Hz | 2.546 V | 1.801 V |
| 3 | 1500 Hz | 0.849 V | 0.600 V |
| 5 | 2500 Hz | 0.509 V | 0.360 V |
| 7 | 3500 Hz | 0.364 V | 0.257 V |

The fundamental's peak, 2.55 V, is larger than the 2 V level of the square wave itself. That is not a mistake. The higher harmonics subtract from the middle of each half-cycle and add near the edges, flattening the top to 2 V.

### Harmonic Content

**Harmonic content** is the set of harmonics a signal contains, with their amplitudes \(c_n\) and, when shape matters, their phases \(\phi_n\). Two signals with the same fundamental frequency differ in shape because their harmonic content differs. In sound, this is a large part of **timbre**: it is why a violin and a clarinet playing concert A (440 Hz) do not sound alike.

One way to summarize harmonic content is to ask how much of the signal's AC power is in the fundamental. For the 2 V square wave, the total mean-square value is \(2^2 = 4\text{ V}^2\), and the fundamental supplies \(1.801^2 = 3.24\text{ V}^2\), or 81 %. The other 19 % is spread over the higher harmonics. A zero-mean triangle wave has about 98.6 % of its power in the fundamental, so it sounds much closer to a pure tone.

#### Diagram: Harmonic Explorer

Choose **Square**, press **Step Through** and predict where each new harmonic will flatten or sharpen the waveform before you add it.

<div class="microsim-frame">
<iframe src="/circuits/sims/harmonic-explorer/main.html" title="Harmonic explorer: add harmonics and watch the waveform and spectrum change" width="100%" height="578px" scrolling="no"></iframe>
</div>

## 14.4 Spectrum Representation

A **spectrum** is a description of a signal by the frequencies it contains: how much of each frequency is present, and with what phase. The time-domain waveform and the spectrum describe the same signal. The first answers "what is the voltage at this instant?" and the second answers "which frequencies are in it?"

A periodic signal has a **discrete line spectrum**: components exist only at \(0, f_0, 2f_0, 3f_0, \ldots\), with nothing between the lines. A one-time pulse does not repeat, so it has a **continuous spectrum** spread over a range of frequencies, which the Fourier transform describes. Making the period longer pushes the lines of a periodic signal closer together, which is the bridge between the two cases.

!!! mascot-definition "Sparky’s Definition — Frequency Spectrum"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The frequency spectrum of a signal is a plot of its Fourier components against frequency. For a periodic signal, the **amplitude spectrum** plots \(c_n\) against \(nf_0\), and the **phase spectrum** plots \(\phi_n\) against \(nf_0\).

For example, a 0 V to 5 V, 1 kHz square wave (50 % duty cycle) has these lines. Section 14.8 derives them.

| Frequency | 0 (DC) | 1 kHz | 2 kHz | 3 kHz | 4 kHz | 5 kHz |
|---|---|---|---|---|---|---|
| Amplitude (V) | 2.50 | 3.18 | 0 | 1.06 | 0 | 0.64 |

The DC line is the average value. The other entries are peak amplitudes.

### Reading a Spectrum Plot

| Feature in spectrum | Meaning in time domain |
|---|---|
| Single line at \(f_0\) | Pure sinusoid at the fundamental frequency |
| Lines at \(f_0, 3f_0, 5f_0, \ldots\) only | Half-wave symmetry (about the average value) |
| Lines at both odd and even multiples | No half-wave symmetry |
| Rapidly falling amplitudes | Smooth, slowly changing waveform |
| Slowly falling amplitudes | Sharp transitions; many harmonics needed |
| DC line at \(f = 0\) | Nonzero average value |

For filter gain and power calculations, the amplitude spectrum is often enough. The phase spectrum matters when the output shape or signal delay is important, as in audio and communications systems. Two signals with identical amplitude spectra and different phases can look quite different on an oscilloscope.

### Parseval's Theorem

The mean-square value of a periodic signal equals the sum of the contributions of its DC component and each harmonic:

<div class="chapter-equation" markdown>

\[\frac{1}{T}\int_0^T [f(t)]^2\, dt = a_0^2 + \frac{1}{2}\sum_{n=1}^{\infty} c_n^2\]

</div>

You can therefore find the average power from either the waveform or the spectrum. For a voltage across a resistor \(R\), divide by \(R\). For the signal in Section 14.2 across \(100\,\Omega\), the mean-square voltage is \(2^2 + 5^2/2 = 16.5\text{ V}^2\). The RMS voltage is 4.06 V and the average power is \(16.5/100 = 0.165\) W.

#### Diagram: Time to Frequency Domain

Compare the square and triangle spectra. Then choose **Pulse** and predict which lines disappear when the duty cycle is 25 %.

<div class="microsim-frame">
<iframe src="/circuits/sims/time-to-frequency/main.html" title="Time domain waveform and matching frequency spectrum" width="100%" height="460px" scrolling="no"></iframe>
</div>

#### Diagram: Same Magnitudes, Different Shapes

**Magic trick challenge:** change the waveform's shape without moving a single magnitude bar. In view **A**, try the phase presets and sliders. Which phase setting gives the tallest peak?

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/phase-spectrum/main.html" title="Same Magnitudes, Different Shapes" width="100%" height="638px" scrolling="no"></iframe>
</div>

## 14.5 Waveform Symmetry

**Waveform symmetry** means that one part of a waveform is a mirrored, inverted or shifted copy of another part. Before computing any integral, sketch at least one full period and look for it. Each type of symmetry forces a whole class of coefficients to zero.

!!! mascot-definition "Sparky’s Definition — Waveform Symmetry"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    For all values of \(t\), a periodic waveform has:

    - **even symmetry** if \(f(-t) = f(t)\)
    - **odd symmetry** if \(f(-t) = -f(t)\)
    - **half-wave symmetry** if \(f\!\left(t + \tfrac{T}{2}\right) = -f(t)\)

Even and odd symmetry depend on where you put \(t = 0\). Delaying the signal can turn a sine (odd) into a cosine (even), or destroy both properties. Half-wave symmetry does not depend on the time origin. Shifting the origin changes the phases \(\phi_n\) but not the amplitudes \(c_n\).

### Even Symmetry

An even waveform is a mirror image about the vertical axis. The product of the even \(f(t)\) and the odd function \(\sin(n\omega_0 t)\) is odd, so its integral from \(-T/2\) to \(T/2\) is zero:

\[b_n = 0 \text{ for all } n \quad \text{(DC and cosine terms only)}\]

**Examples:** a cosine wave, a triangle wave with a peak at \(t = 0\), a rectangular pulse train with a pulse centered on \(t = 0\), and a full-wave rectified sine.

For instance, \(f(t) = 1 + 2\cos(\omega_0 t) + 0.5\cos(2\omega_0 t)\) is even, because replacing \(t\) with \(-t\) changes nothing. An even waveform may have any average value. You can also integrate over only half a period and double the result:

\[a_n = \frac{4}{T}\int_0^{T/2} f(t)\cos(n\omega_0 t)\,dt\]

### Odd Symmetry

An odd waveform is symmetric through the origin: rotating its graph by 180° about \((0, 0)\) leaves it unchanged. The product of the odd \(f(t)\) and the even function \(\cos(n\omega_0 t)\) is odd and integrates to zero. The average value is zero for the same reason:

\[a_0 = 0, \quad a_n = 0 \text{ for all } n \quad \text{(sine terms only)}\]

**Examples:** a sine wave, a square wave with a rising edge at \(t = 0\), and a sawtooth ramping through the origin.

For instance, \(f(t) = 4\sin(\omega_0 t) - \sin(2\omega_0 t)\) is odd, yet it contains an even harmonic. Odd symmetry says which terms are sines, not which harmonic numbers appear. Adding a DC offset destroys odd symmetry, but subtracting the average may reveal it again. The nonzero coefficients can be found from half a period:

\[b_n = \frac{4}{T}\int_0^{T/2} f(t)\sin(n\omega_0 t)\,dt\]

### Half-Wave Symmetry

With half-wave symmetry, the second half of each period is the first half turned upside down. Shifting a harmonic by \(T/2\) multiplies it by \((-1)^n\). Only odd \(n\) produces the required sign reversal, so the DC term and all even harmonics vanish:

\[a_0 = 0, \quad a_n = b_n = 0 \text{ for even } n \quad \text{(odd harmonics only)}\]

**Examples:** a 50 % duty square wave and a triangle wave, both centered on zero.

For instance, \(f(t) = \sin(\omega_0 t) + 0.3\sin(3\omega_0 t)\) has half-wave symmetry. Adding \(0.2\sin(2\omega_0 t)\) breaks it, because the 2nd harmonic repeats every \(T/2\) instead of reversing. In an amplifier, this is a useful diagnostic. Distortion that treats positive and negative halves identically creates only odd harmonics. Even harmonics show that the two halves are being treated differently, for example by an off-center bias point.

### Symmetry Summary Table

| Symmetry | Condition | Effect on Fourier series |
|---|---|---|
| Even | \(f(-t) = f(t)\) | \(b_n = 0\) (DC and cosines only) |
| Odd | \(f(-t) = -f(t)\) | \(a_0 = 0\), \(a_n = 0\) (sines only) |
| Half-wave | \(f(t+T/2) = -f(t)\) | \(a_0 = 0\); \(a_n = b_n = 0\) for even \(n\) |

!!! mascot-tip "Pro Tip: Check Symmetry Before Computing Any Integrals"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    Spend 30 seconds checking all three symmetries first. A waveform can have more than one. A square wave with a rising edge at \(t = 0\) is both odd and half-wave symmetric, so you only need \(b_n\) for odd \(n\).

## 14.6 Common Waveforms and Their Spectra

Three waveforms appear so often in electronics that their series are worth knowing. In each formula, \(A\) is the peak value, the waveform is centered on zero and \(t = 0\) is a rising zero crossing (for the square wave, a rising edge).

### Square Wave

A square wave alternates between \(+A\) and \(-A\) with a 50 % duty cycle. It has odd and half-wave symmetry, so only odd sine terms survive.

\[f(t) = \frac{4A}{\pi}\left[\sin(\omega_0 t) + \frac{1}{3}\sin(3\omega_0 t) + \frac{1}{5}\sin(5\omega_0 t) + \cdots\right]\]

- Only odd harmonics are present.
- Amplitudes \(c_n = 4A/(n\pi)\) fall as \(1/n\), which is slow.
- Many harmonics are needed to represent the sharp edges.

### Triangle Wave

A triangle wave ramps linearly between \(+A\) and \(-A\). It has half-wave symmetry, and it is odd or even depending on where you put the origin.

\[f(t) = \frac{8A}{\pi^2}\left[\sin(\omega_0 t) - \frac{1}{9}\sin(3\omega_0 t) + \frac{1}{25}\sin(5\omega_0 t) - \cdots\right]\]

- Only odd harmonics are present.
- Amplitudes \(c_n = 8A/(\pi^2 n^2)\) fall as \(1/n^2\), which is fast.
- The waveform itself has no jumps; only its slope jumps.

### Sawtooth Wave

A sawtooth wave ramps linearly from \(-A\) to \(+A\) and then resets abruptly. With the origin at the middle of a ramp it has odd symmetry, but it has no half-wave symmetry.

\[f(t) = \frac{2A}{\pi}\left[\sin(\omega_0 t) - \frac{1}{2}\sin(2\omega_0 t) + \frac{1}{3}\sin(3\omega_0 t) - \cdots\right]\]

- Both odd and even harmonics are present.
- Amplitudes \(c_n = 2A/(n\pi)\) fall as \(1/n\).
- If you remove the even harmonics, what remains is a square wave of amplitude \(A/2\).

### Waveform Comparison

| Waveform | Harmonics present | Amplitude decay | Shape |
|---|---|---|---|
| Sine | Fundamental only | — | Smooth |
| Square | Odd only | \(1/n\) | Jumps |
| Triangle | Odd only | \(1/n^2\) | Continuous, with corners |
| Sawtooth | All | \(1/n\) | Ramp with a jump |

!!! mascot-warning "Common Mistake: Assuming Square and Triangle Waves Decay Alike"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    Both contain only odd harmonics, but their spectra differ. The 9th harmonic of a square wave is \(1/9\) of its fundamental. The 9th harmonic of a triangle wave is only \(1/81\) of its fundamental, which is 9 times smaller by comparison.

#### Diagram: Which Harmonics Does Each Waveform Have?

**Guess the lineup.** Before selecting each waveform, predict which harmonic numbers will appear and how tall the 3rd one is compared with the fundamental. Hover over a line to check.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-waveform-types/main.html" title="Which Harmonics Does Each Waveform Have?" width="100%" height="532px" scrolling="no"></iframe>
</div>

#### Diagram: Build a Waveform One Harmonic at a Time

Press **Play** on the square wave and watch the sum converge. Can more harmonics ever flatten the overshoot at the jumps? Then drag in the time plot to **draw your own waveform** and see its spectrum.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fourier-series-explorer/main.html" title="Build a Waveform One Harmonic at a Time" width="100%" height="627px" scrolling="no"></iframe>
</div>

## 14.7 Applications

A linear circuit responds to each harmonic separately. Multiply each amplitude by \(|H(jn\omega_0)|\), add the phase \(\angle H(jn\omega_0)\) and sum the results. A linear circuit never creates a new frequency.

### Audio Timbre and Musical Instruments

Every instrument has its own harmonic profile. A flute tone can be close to a pure sine, with one dominant line. A violin on the same note has many strong harmonics that give it richness. A clarinet in its low register emphasizes the odd harmonics. These profiles change with loudness, register and time, and Fourier analysis lets you measure them for synthesis and equalization.

### Amplifier Distortion Analysis

When a sinusoid passes through a **nonlinear** amplifier, the output contains harmonics that were not in the input. **Total harmonic distortion (THD)** compares them with the fundamental:

\[\text{THD} = \frac{\sqrt{c_2^2 + c_3^2 + c_4^2 + \cdots}}{c_1} \times 100\,\%\]

For example, output peaks of \(c_1 = 2.00\) V, \(c_2 = 30\) mV and \(c_3 = 40\) mV give a THD of \(50\text{ mV}/2000\text{ mV} = 2.5\,\%\). High-fidelity amplifiers often specify THD well below 0.1 %. Whether you can hear a given amount depends on which harmonics are present and on the program material.

### Filter Design for Harmonic Control

A low-pass filter attenuates the high harmonics, which rounds sharp edges. Consider a \(\pm 1\) V, 1 kHz square wave driving an ideal, unloaded first-order RC low-pass filter with a 1 kHz cutoff, so that \(|H| = 1/\sqrt{1+n^2}\) and the phase is \(-\arctan n\).

| \(n\) | Input peak (V) | \(\lvert H\rvert\) | Output peak (V) | Phase |
|---|---|---|---|---|
| 1 | 1.273 | 0.707 | 0.900 | \(-45.0^\circ\) |
| 3 | 0.424 | 0.316 | 0.134 | \(-71.6^\circ\) |
| 5 | 0.255 | 0.196 | 0.050 | \(-78.7^\circ\) |

The 3rd harmonic falls from one third of the fundamental to about 15 % of it, so the output looks much rounder. **Anti-aliasing filters** ahead of an analog-to-digital converter use the same idea, attenuating components above half the sampling rate (the Nyquist frequency) before they can masquerade as lower frequencies.

#### Diagram: Square Wave Through an RC Low-Pass Filter

This is the table above, brought to life. **Shape-shifter challenge:** make the output look nearly square, then nearly triangular, using only the two sliders.

<div class="microsim-frame">
<iframe src="/circuits/sims/square-wave-rc-filter/main.html" title="Square Wave Through an RC Low-Pass Filter" width="100%" height="534px" scrolling="no"></iframe>
</div>

#### Diagram: Signal Distortion Types

Predict whether each kind of clipping produces even harmonics. Then compare soft, hard and asymmetric clipping while you raise the drive level and watch THD.

<div class="microsim-frame">
<iframe src="/circuits/sims/distortion-types/main.html" title="Distortion types: clipping, harmonic spectrum and THD" width="100%" height="550px" scrolling="no"></iframe>
</div>

### Power Systems — Harmonic Pollution

Nonlinear loads, such as motor drives, switched-mode power supplies and fluorescent lighting, draw non-sinusoidal currents from the power grid. In a 50 Hz system, the 3rd, 5th and 7th harmonics are at 150, 250 and 350 Hz. They add heating in conductors and transformers and can disturb sensitive equipment. The 3rd harmonic is a particular concern in three-phase four-wire systems, because the currents from the three phases add in the neutral instead of canceling. The line-current spectrum is a standard tool for assessing power quality.

## 14.8 Worked Example — Fourier Coefficients of a Rectangular Pulse Train

Find the Fourier series of this pulse train, repeated with period \(T\):

\[f(t) = \begin{cases} A & 0 < t < T/2 \\ 0 & T/2 < t < T \end{cases}\]

### Step 1 — Identify Symmetry

As given, the waveform is not even, not odd and not half-wave symmetric, because the second half is zero rather than \(-A\). We evaluate all three integrals. (Notice, though, that subtracting the average would leave an odd square wave. We use that to check the answer.)

### Step 2 — DC Coefficient \(a_0\)

\[a_0 = \frac{1}{T}\int_0^{T/2} A\, dt = \frac{1}{T}\cdot A\cdot\frac{T}{2} = \frac{A}{2}\]

The waveform is \(A\) for half the period and 0 for the other half, so the average is \(A/2\).

### Step 3 — Cosine Coefficients \(a_n\)

Because \(\omega_0 = 2\pi/T\), the upper limit gives \(n\omega_0 T/2 = n\pi\):

\[a_n = \frac{2A}{T}\left[\frac{\sin(n\omega_0 t)}{n\omega_0}\right]_0^{T/2} = \frac{2A}{T}\cdot\frac{\sin(n\pi) - \sin 0}{n\omega_0} = 0\]

All cosine coefficients vanish because \(\sin(n\pi) = 0\) for every integer \(n\).

### Step 4 — Sine Coefficients \(b_n\)

\[\begin{aligned}
b_n &= \frac{2}{T}\int_0^{T/2} A\sin(n\omega_0 t)\, dt \\
&= \frac{2A}{T}\left[-\frac{\cos(n\omega_0 t)}{n\omega_0}\right]_0^{T/2} \\
&= \frac{2A}{T}\cdot\frac{T}{2n\pi}\left[1 - \cos(n\pi)\right] \\
&= \frac{A}{n\pi}\left[1 - (-1)^n\right]
\end{aligned}\]

| \(n\) | \((-1)^n\) | \(1 - (-1)^n\) | \(b_n\) |
|---|---|---|---|
| 1 | \(-1\) | 2 | \(2A/\pi\) |
| 2 | \(+1\) | 0 | 0 |
| 3 | \(-1\) | 2 | \(2A/(3\pi)\) |
| 4 | \(+1\) | 0 | 0 |
| 5 | \(-1\) | 2 | \(2A/(5\pi)\) |

Even harmonics vanish, and odd harmonics have \(b_n = 2A/(n\pi)\).

### Step 5 — Complete Fourier Series

\[f(t) = \frac{A}{2} + \frac{2A}{\pi}\left[\sin(\omega_0 t) + \frac{1}{3}\sin(3\omega_0 t) + \frac{1}{5}\sin(5\omega_0 t) + \cdots\right]\]

### Interpretation

The result is a DC level of \(A/2\) plus a square wave that switches between \(+A/2\) and \(-A/2\). Its series has the factor \(4(A/2)/\pi = 2A/\pi\), which agrees with our coefficients. With \(A = 5\) V, you get the lines listed in Section 14.4.

## 14.9 Summary

- A periodic signal is a DC term plus sinusoids at integer multiples of \(f_0 = 1/T\).
- The coefficient integrals give \(a_0\), \(a_n\) and \(b_n\), and \(c_n = \sqrt{a_n^2+b_n^2}\) is each harmonic's peak amplitude.
- A periodic signal has a line spectrum. Parseval's theorem gives its power from those lines.
- Even symmetry removes sines, odd symmetry removes DC and cosines, and half-wave symmetry removes DC and even harmonics.
- Square and sawtooth amplitudes fall as \(1/n\); triangle amplitudes fall as \(1/n^2\).
- Linear circuits reshape a spectrum; nonlinear circuits add new frequencies.

Practice with the [problems](./problems.md), then take the [chapter quiz](./quiz.md).

## 14.10 Self-Check

1. A waveform repeats every 0.25 ms. What are its fundamental frequency and the frequency of its 5th harmonic?
2. A signal is \(f(t) = 3 + 2\sin(\omega_0 t)\). Is it odd?
3. A spectrum analyzer shows lines at 1 kHz, 2 kHz and 3 kHz from an amplifier driven by a 1 kHz sine wave. Is the amplifier linear?
4. A \(\pm 3\) V square wave is measured with a true-RMS meter, and then only its fundamental is measured. What does each reading show, ideally?

??? success "Answers"

    1. \(f_0 = 1/(0.25\text{ ms}) = 4\) kHz, so the 5th harmonic is at 20 kHz.
    2. No. The DC offset makes \(f(-t) = 3 - 2\sin(\omega_0 t)\), which is not \(-f(t)\). Subtracting the offset leaves an odd sine wave.
    3. No. A linear circuit cannot create frequencies that were absent from its input. The 2 kHz line also shows that the two halves of the waveform are treated differently.
    4. The whole square wave reads 3 V RMS. The fundamental has a peak of \(4(3)/\pi = 3.82\) V, or 2.70 V RMS. The difference is the power carried by the higher harmonics, not a loss.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (10)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Fourier Series | 13 |
| Fundamental Frequency | 38 |
| Harmonics | 24 |
| Harmonic Content | 6 |
| Spectrum | 1 |
| Frequency Spectrum | 4 |
| Waveform Symmetry | 1 |
| Even Symmetry | 2 |
| Odd Symmetry | 2 |
| Half-Wave Symmetry | 2 |

</details>

</div>
