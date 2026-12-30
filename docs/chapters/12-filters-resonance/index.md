---
title: Chapter 12 — Filters and Resonance
description: Design RC, RL, RLC and active filters, then apply them to tone control, decibel levels, headroom, dynamic range and the microphone-to-speaker signal chain
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 12 — Filters and Resonance

<div data-tts-summary="true" markdown>

How can one resistor and one capacitor remove hiss from a recording, while swapping their places removes hum instead? You can predict both results from how the capacitor's reactance changes with frequency, then design the filter with a single cutoff equation.

**Learning goals**

- Design RC and RL low-pass and high-pass filters for a chosen cutoff frequency.
- Calculate the resonant frequency, quality factor and bandwidth of a series RLC band-pass filter.
- Choose between passive and active filters, and correct for loading.
- Work with voltage gain, dBV, dBu, headroom and dynamic range along an audio signal chain.

</div>

**Prerequisites** — Time constants ([Chapter 6](../06-transient-analysis-rc-rl/index.md)), second-order RLC behaviour ([Chapter 7](../07-second-order-rlc-circuits/index.md)), and transfer functions and Bode plots ([Chapter 11](../11-frequency-response-bode/index.md)).

## 12.1 Introduction

Every time you turn up the bass on a speaker system, tune a radio to a station or suppress hiss on a voice recording, a filter circuit is doing the work.

!!! mascot-definition "Sparky’s Definition — Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A filter is a circuit that selectively passes signals in a specified frequency range (the **passband**) while attenuating signals in other ranges (the **stopband**). Filters are characterized by their type (low-pass, high-pass, band-pass, band-stop), their cutoff frequency \(f_c\), and their roll-off rate in dB/decade. The boundary between passband and stopband is conventionally defined at the −3 dB point.

Chapter 11 showed you how to describe this behaviour with transfer functions and Bode plots. Now you will design circuits that produce those responses, starting with one reactive element, then two, then adding an op-amp. Audio systems supply the examples.

Throughout the chapter, \(f\) is frequency in hertz and \(\omega = 2\pi f\) is angular frequency in rad/s. A transfer function \(H(j\omega) = V_{out}/V_{in}\) compares sinusoidal voltages measured from the same ground reference.

### 12.1.1 The Audio Signal

!!! mascot-definition "Sparky’s Definition — Audio Signal"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An audio signal is a time-varying voltage (or current, or number sequence) that represents sound, with frequency content in the range of human hearing, roughly 20 Hz to 20 kHz.

The voltage is an electrical copy of the air pressure at the microphone: a higher pitch means a higher frequency, and a louder sound means a larger amplitude. A single pure tone is a sine wave,

\[v(t) = V_p \sin(2\pi f t)\]

where \(V_p\) is the peak voltage in volts, \(f\) is in hertz and \(t\) is in seconds. Real speech and music are sums of many such tones that change from moment to moment. Because the circuits here are linear, you can analyse one frequency at a time and add the results, which is why a frequency response describes what a filter does to music.

| Region | Approximate range | What you hear there |
|--------|------------------|---------------------|
| Bass | 20 Hz to 250 Hz | Kick drum, bass guitar, hum from mains wiring |
| Midrange | 250 Hz to 4 kHz | Most of the voice and many instruments |
| Treble | 4 kHz to 20 kHz | Cymbals, consonant detail, hiss |

Level is normally stated as an **RMS** voltage, the DC value that would deliver the same average power to a resistor. For a sine wave only, \(V_{rms} = V_p/\sqrt{2}\). Music has short peaks far above its RMS value, so a level that looks safe on average can still clip.

An audio signal is AC: it swings above and below its reference and carries no useful DC. Coupling capacitors exploit this by blocking the bias voltage of one stage while passing the signal to the next.

**Worked example.** A 1 kHz test tone has a peak voltage of 1.414 V. Find its period, RMS value and peak-to-peak value.

\[
\begin{aligned}
T &= \frac{1}{f} = \frac{1}{1000\ \text{Hz}} = 1\ \text{ms} \\
V_{rms} &= \frac{V_p}{\sqrt{2}} = \frac{1.414}{1.414} = 1.00\ \text{V} \\
V_{pp} &= 2V_p = 2.83\ \text{V}
\end{aligned}
\]

On an oscilloscope you would see one cycle every millisecond spanning 2.83 V from trough to crest, while an AC voltmeter would read about 1 V.

<a id="first-order-filters"></a>

## 12.2 First-Order Filters

!!! mascot-definition "Sparky’s Definition — First-Order Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A first-order filter contains one independent reactive element (one capacitor or one inductor) and one or more resistors, giving a transfer function with a single pole.

The single pole sets two limits: the stopband slope approaches 20 dB per decade, and the total phase shift is at most 90°. At the cutoff the output is \(1/\sqrt{2} \approx 0.707\) of the passband voltage, and half the passband power reaches a given resistive load. The same numbers apply to every first-order low-pass filter, whatever its parts:

| \(f/f_c\) | 0.1 | 0.5 | 1 | 2 | 10 | 100 |
|-----------|----:|----:|--:|--:|---:|----:|
| Gain (dB) | −0.04 | −0.97 | −3.01 | −6.99 | −20.04 | −40.00 |

For a high-pass filter, read the same row with \(f_c/f\) in place of \(f/f_c\). The circuits below assume an ideal source (zero output resistance) and no load.

### 12.2.1 RC Low-Pass Filter

The **RC low-pass filter** has a series resistor \(R\) and takes the output across a capacitor \(C\) connected to ground. At low frequencies the reactance \(X_C = 1/(\omega C)\) is large, so most of the source voltage appears across the capacitor. At high frequencies \(X_C\) is small, the voltage drops mostly across \(R\), and the output is attenuated.

Applying the voltage divider with \(Z_C = 1/(j\omega C)\):

<div class="chapter-block" markdown>

\[H(j\omega) = \frac{Z_C}{R + Z_C} = \frac{1}{1 + j\omega RC}\]

</div>

The output lags the input, by 45° at the cutoff. To design the filter, choose \(C\) and solve the cutoff equation \(f_c = 1/(2\pi RC)\) for \(R\).

**Worked example.** Design a low-pass filter with \(f_c = 1\) kHz using \(C = 10\) nF.

\[
\begin{aligned}
R &= \frac{1}{2\pi f_c C} = \frac{1}{2\pi \times 1000 \times 10 \times 10^{-9}} \\
  &= 15{,}915\ \Omega
\end{aligned}
\]

The nearest E24 value is 16 kΩ, which gives

\[f_c = \frac{1}{2\pi \times 16{,}000 \times 10 \times 10^{-9}} \approx 995\ \text{Hz}\]

That is within 0.5% of the target. Real capacitor tolerance, often 5% or 10%, will move the cutoff more than this rounding does.

### 12.2.2 RC High-Pass Filter

The **RC high-pass filter** swaps the two parts: the capacitor is in series and the output is taken across the resistor to ground. At low frequencies the capacitor blocks the signal; at high frequencies it behaves almost like a wire and nearly the whole input appears across \(R\).

<div class="chapter-block" markdown>

\[H(j\omega) = \frac{R}{R + 1/(j\omega C)} = \frac{j\omega RC}{1 + j\omega RC}\]

</div>

The phase runs from +90° at very low frequencies to 0° at high frequencies, passing through +45° at \(f_c\). Typical uses are DC-blocking coupling capacitors and rumble filters.

!!! mascot-thinking "Key Formula: RC Filter Cutoff Frequency"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[f_c = \frac{1}{2\pi RC} \qquad R = \frac{1}{2\pi f_c C}\]

    One formula serves both the low-pass and the high-pass circuit. Pick a convenient capacitor, calculate the resistor, then round to a standard value.

**Worked example.** A coupling capacitor feeds an amplifier input that looks like 10 kΩ to ground. With \(C = 3.3\) μF,

\[f_c = \frac{1}{2\pi \times 10{,}000 \times 3.3 \times 10^{-6}} = 4.8\ \text{Hz}\]

At 20 Hz, the bottom of the audio band, the gain is only −0.25 dB, while DC is blocked completely.

| Quantity | RC low-pass | RC high-pass |
|----------|-------------|--------------|
| Output taken across | \(C\) | \(R\) |
| Transfer function | \(1/(1+j\omega RC)\) | \(j\omega RC/(1+j\omega RC)\) |
| Cutoff frequency | \(1/(2\pi RC)\) | \(1/(2\pi RC)\) |
| Phase at \(f_c\) | −45° | +45° |
| Sloping region | Above \(f_c\): falls 20 dB/decade | Below \(f_c\): rises 20 dB/decade with frequency |

### 12.2.3 RL Low-Pass Filter

The **RL low-pass filter** has a series inductor \(L\) and takes the output across a resistor \(R\) to ground. At low frequencies \(X_L = \omega L\) is small and nearly all the voltage appears across \(R\). At high frequencies \(X_L\) is large and the output is attenuated.

<div class="chapter-block" markdown>

\[H(j\omega) = \frac{R}{R + j\omega L} = \frac{1}{1 + j\omega L/R} \qquad f_c = \frac{R}{2\pi L}\]

</div>

Notice that a larger resistance raises the cutoff here, the opposite of the RC case, because the time constant is \(\tau = L/R\).

**Worked example.** With \(R = 1\) kΩ and \(L = 10\) mH,

\[f_c = \frac{1000}{2\pi \times 0.010} \approx 15.9\ \text{kHz}\]

At 100 kHz, about \(6.3 f_c\), the ideal gain is −16.1 dB. A real inductor has winding resistance in series, so its low-frequency gain is \(R/(R + R_{winding})\), slightly below 1.

### 12.2.4 RL High-Pass Filter

The **RL high-pass filter** puts the resistor in series and takes the output across the inductor. At high frequencies the inductor's impedance is large and takes most of the voltage; at DC it is nearly a short circuit and the output is near zero.

<div class="chapter-block" markdown>

\[H(j\omega) = \frac{j\omega L}{R + j\omega L} = \frac{j\omega L/R}{1 + j\omega L/R} \qquad f_c = \frac{R}{2\pi L}\]

</div>

**Worked example.** Using the same 1 kΩ and 10 mH parts, the cutoff is still 15.9 kHz, but now a 1 kHz signal is reduced by 24.1 dB and signals far above cutoff pass.

Low audio cutoffs need large inductors: 20 Hz with 1 kΩ requires about 8 H. RC filters are therefore preferred for small signals, and RL filters appear where inductors are already present, such as power electronics and loudspeaker crossovers.

| Filter | Cutoff formula | Output across | Typical use |
|--------|---------------|---------------|-------------|
| RC low-pass | \(1/(2\pi RC)\) | \(C\) | Anti-aliasing, smoothing |
| RC high-pass | \(1/(2\pi RC)\) | \(R\) | DC blocking, rumble removal |
| RL low-pass | \(R/(2\pi L)\) | \(R\) | Supply chokes, woofer crossover |
| RL high-pass | \(R/(2\pi L)\) | \(L\) | Shunting low frequencies to ground |

#### Diagram: First-Order Filter Explorer

Before you move a slider, predict what happens to the RC and RL curves when you raise \(f_c\) tenfold. Then change \(f_c\) and watch both move together, and change \(R\) to see how the required \(C\) and \(L\) change while the curves stay put.

<div class="microsim-frame">
<iframe src="/circuits/sims/first-order-filters/main.html" title="First-order RC and RL filter comparison" width="100%" height="635px" scrolling="no"></iframe>
</div>

<a id="second-order-filters"></a>
<a id="resonance"></a>

## 12.3 Second-Order Filters and Resonance

!!! mascot-definition "Sparky’s Definition — Second-Order Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A second-order filter has two independent energy-storing elements, giving a transfer function with two poles.

A second-order low-pass or high-pass filter approaches 40 dB per decade in its stopband, twice the first-order slope. At ten times a low-pass corner it attenuates about 40 dB (a voltage ratio of 1/100) instead of 20 dB (1/10). A band-pass filter divides its two poles between the two sides, so each skirt falls 20 dB per decade far from the centre.

When the two elements are an inductor and a capacitor, they trade energy back and forth at the **resonant frequency**

\[f_0 = \frac{1}{2\pi\sqrt{LC}}\]

where their reactances are equal, \(\omega_0 L = 1/(\omega_0 C)\), and their voltages in a series circuit cancel. In a series RLC circuit, the output you choose sets the filter type: across \(C\) is low-pass, across \(L\) is high-pass, across \(R\) is band-pass, and across \(L\) and \(C\) together is band-stop (a notch at \(f_0\)).

### 12.3.1 RLC Band-Pass Filter

In a series RLC circuit with the output across \(R\), the impedances of \(L\) and \(C\) cancel at \(f_0\), leaving only \(R\) in the circuit, so the ideal gain is 1. All other frequencies see a net reactance and are attenuated.

<div class="chapter-block" markdown>

\[H(j\omega) = \frac{R}{R + j\omega L + 1/(j\omega C)} = \frac{j\omega R/L}{(j\omega)^2 + (R/L)(j\omega) + 1/(LC)}\]

</div>

<a id="quality-factor"></a>

The **quality factor** \(Q\) measures sharpness. It equals \(2\pi\) times the peak stored energy divided by the energy lost per cycle, evaluated at resonance. The **bandwidth** \(BW\) is the distance between the two −3 dB frequencies.

<div class="chapter-block" markdown>

\[Q = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{f_0}{BW} \qquad BW = \frac{R}{2\pi L}\]

</div>

Here \(R\) is the total series resistance, including the source resistance and the inductor's winding resistance. High \(Q\) means a narrow, selective response; low \(Q\) means a wide one.

| \(Q\) | Behaviour | Example application |
|---|-----------|---------------------|
| < 0.5 | Overdamped, no peak | Gentle low-pass or high-pass |
| 0.707 | Butterworth: maximally flat low-pass or high-pass | General-purpose audio |
| 1–5 | Moderately underdamped | Graphic equalizer band |
| 10–100 | High selectivity | AM radio IF filter |
| > 100 | Very sharp resonance | Crystal oscillator |

For a parallel RLC circuit the relationship inverts, \(Q = R\sqrt{C/L}\): a larger parallel resistance gives a sharper response.

### 12.3.2 RLC Band-Pass Design Procedure

Given \(f_0\) and \(Q\) (or \(f_0\) and \(BW\)):

1. Calculate the product \(LC = 1/(2\pi f_0)^2\).
2. Choose a practical inductor or capacitor.
3. Solve for the other from the \(LC\) product.
4. Calculate \(R = 2\pi f_0 L/Q\).
5. Verify \(f_0\) and \(BW = R/(2\pi L)\) with the parts you will actually use.

**Worked example.** Design a band-pass filter with \(f_0 = 10\) kHz and \(Q = 10\).

\[LC = \frac{1}{(2\pi \times 10{,}000)^2} = 2.533 \times 10^{-10}\ \text{s}^2\]

Choose \(L = 10\) mH. Then

\[
\begin{aligned}
C &= \frac{2.533 \times 10^{-10}}{10 \times 10^{-3}} = 25.3\ \text{nF} \\
R &= \frac{2\pi \times 10{,}000 \times 0.010}{10} = 62.8\ \Omega
\end{aligned}
\]

Build \(C\) from 22 nF in parallel with 3.3 nF, and use 62 Ω total series resistance. The bandwidth is then about 987 Hz, and with ideal values the passband runs from about 9.5 kHz to 10.5 kHz. A single 27 nF capacitor would move \(f_0\) down to 9.69 kHz, a shift of about 0.3 bandwidths. The higher the \(Q\), the more a given component error matters.

#### Diagram: Second-Order Filter Explorer

Predict what raising \(Q\) from 0.707 to 10 does to the low-pass curve near \(f_0\), then try it. Switch to band-pass and watch the width between the −3 dB crossings shrink as \(Q\) rises.

<div class="microsim-frame">
<iframe src="/circuits/sims/second-order-filter/main.html" title="Second-order filter frequency response" width="100%" height="535px" scrolling="no"></iframe>
</div>

#### Diagram: RLC Circuit Simulator

This simulator shows the same resonance in the time domain. Start it, close the switch and watch the ringing; then increase \(R\) and find where the oscillation stops. A circuit that rings longer has a higher \(Q\) and a narrower frequency response.

<div class="microsim-frame">
<iframe src="/circuits/sims/rlc-circuit/main.html" title="Series RLC transient response" width="100%" height="655px" scrolling="no"></iframe>
</div>

## 12.4 Passive vs. Active Filters

### 12.4.1 Passive Filters

!!! mascot-definition "Sparky’s Definition — Passive Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A passive filter is built only from resistors, capacitors and inductors, and takes all of its output power from the input signal.

Passive filters need no power supply, add little noise and work from audio through radio frequencies and at high power. They cannot provide power gain. An RC or RL first-order filter never exceeds a voltage gain of 1 (0 dB). A lightly damped LC circuit can step voltage up near resonance (the capacitor voltage in a series RLC circuit reaches about \(Q\) times the input), but it delivers no extra power. Their drawbacks are bulky inductors at low frequencies and sensitivity to whatever is connected to them.

!!! mascot-warning "Common Mistake: Loading Shifts the Cutoff Frequency of Passive Filters"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    A load \(R_L\) across the output of an RC low-pass filter sits in parallel with the capacitor. The Thévenin resistance seen by \(C\) falls to \(R \parallel R_L\), so the cutoff rises and the passband level drops:

    \[f_c = \frac{1}{2\pi (R \parallel R_L) C} \qquad H(0) = \frac{R_L}{R + R_L}\]

    Keep \(R_L\) much larger than \(R\), or buffer the output with an op-amp.

**Worked example.** A filter with \(R = 10\) kΩ and \(C = 15.9\) nF has an unloaded cutoff of 1 kHz. Connect \(R_L = 10\) kΩ. The effective resistance is 5 kΩ, so the cutoff doubles to 2 kHz and the low-frequency output is half the input (−6 dB).

<a id="active-filters"></a>

### 12.4.2 Active Filters

!!! mascot-definition "Sparky’s Definition — Active Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An active filter combines resistors and capacitors with a powered amplifying device, usually an operational amplifier.

The op-amp draws little input current and has a low closed-loop output resistance, so one stage barely loads the next: you can design stages separately and cascade them. Feedback also produces resonance-like, complex-pole behaviour from resistors and capacitors alone, so inductors are unnecessary. The energy for any gain comes from the supply.

The price is that the op-amp's finite gain-bandwidth product limits high-frequency performance, its output cannot swing beyond its supply rails, and it adds some noise and distortion.

| Property | Passive | Active |
|----------|---------|--------|
| Power gain | None | Available |
| Inductors required | Often | Not needed |
| Power supply | None | Required |
| Inter-stage loading | Must be designed for | Largely removed |
| High \(Q\) | Needs low-loss inductors | Achievable with RC parts, but sensitive to tolerances |
| Upper frequency limit | Very high (RF) | Limited by op-amp bandwidth |

!!! mascot-tip "Pro Tip: Choose Active Filters for Audio, Passive for RF"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    At audio frequencies, suitable inductors are bulky, costly and lossy, so active RC filters are usually the better choice for small signals. At many megahertz, ordinary op-amps run out of bandwidth and passive LC filters take over. Around 1 MHz, check the op-amp data sheet before deciding. Loudspeaker power crossovers are a passive exception within the audio band.

### 12.4.3 First-Order Active Low-Pass Filter (Inverting)

Place a capacitor \(C_f\) in parallel with the feedback resistor \(R_f\) of an inverting amplifier with input resistor \(R_i\). For an ideal op-amp:

<div class="chapter-block" markdown>

\[H(j\omega) = -\frac{R_f/R_i}{1 + j\omega R_f C_f}\]

</div>

The minus sign means the output is inverted. The DC gain magnitude is \(R_f/R_i\) and the cutoff is \(f_c = 1/(2\pi R_f C_f)\), so gain and cutoff are both easy to set.

**Worked example.** With \(R_i = 10\) kΩ, \(R_f = 100\) kΩ and \(C_f = 1.6\) nF, the DC gain is −10 (20 dB) and the cutoff is about 995 Hz. A 0.1 V DC input gives −1 V out.

### 12.4.4 Sallen-Key Second-Order Active Filter

The Sallen-Key topology uses one op-amp with two resistors and two capacitors in the filter network. For the equal-component low-pass version (\(R_1 = R_2 = R\), \(C_1 = C_2 = C\)) with non-inverting stage gain \(K\):

<div class="chapter-block" markdown>

\[f_0 = \frac{1}{2\pi RC} \qquad Q = \frac{1}{3 - K}\]

</div>

At unity gain (\(K = 1\)), \(Q = 0.5\): the response is −6 dB at \(f_0\), and its −3 dB frequency is only about \(0.64 f_0\). A **Butterworth** response (\(Q = 0.707\), with \(f_c = f_0\)) needs \(K \approx 1.586\). Raising \(K\) further raises \(Q\) and produces a peak near \(f_0\), and the circuit oscillates as \(K\) approaches 3. The far stopband slope stays 40 dB per decade.

<a id="filter-design"></a>

## 12.5 Filter Design Process

Filter design turns a written requirement into component values:

1. **Define specifications:** type (low-pass, high-pass, band-pass, band-stop), cutoff or centre frequency, allowed passband variation, required stopband attenuation, source and load resistance.
2. **Choose the order and topology:** first-order for a gentle slope, second-order for a steeper slope or band selectivity, active if you need gain or cannot use inductors.
3. **Calculate ideal values** from the design equations.
4. **Round to standard values.** The E12 series (typically 10% tolerance) is 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 times a power of ten. E24 (typically 5%) adds values between them.
5. **Verify** the response with the chosen values, then measure the built circuit.

**Worked example.** A signal up to 1 kHz must change by less than 1 dB, and interference at 10 kHz must be at least 30 dB down.

A first-order filter that meets the 1 dB limit needs \(f_c \ge 1.97\) kHz, which gives only 14 dB at 10 kHz, so it fails. A second-order Butterworth low-pass has \(|H| = 1/\sqrt{1 + (f/f_c)^4}\) and meets both limits when \(f_c\) is between about 1.40 kHz and 1.78 kHz.

Use an equal-component Sallen-Key stage with \(C = 10\) nF and \(R = 11\) kΩ, so \(f_c = 1.45\) kHz. For the gain, choose \(R_g = 10\) kΩ to ground and 6.2 kΩ in feedback, giving \(K = 1.62\) and \(Q = 0.72\), close to Butterworth. The loss relative to the passband is then 0.7 dB at 1 kHz and 33.6 dB at 10 kHz, so both limits are met. Account for the stage's passband gain of 4.2 dB in the rest of the chain.

## 12.6 Audio Tone Control: Bass and Treble

An **audio tone control** is an adjustable filter that lets a listener raise or lower one frequency region relative to the rest. The bass and treble knobs on an amplifier are **shelving filters**: the gain settles to one constant level well below the corner region and to another well above it, instead of rolling off without limit. With both knobs centred, the ideal response is flat.

For example, turning the bass knob to +12 dB multiplies a very low note's amplitude by about 4, while a 10 kHz cymbal passes essentially unchanged. The classic **Baxandall** circuit does this with two potentiometers in an RC network around an op-amp's feedback loop.

#### Diagram: Where Are the Bass and Treble?

Pick a track and press **Play**. **Knob detective:** find the bars that jump with each drum beat and the ones that flicker with the cymbals. Which would your bass control change, and which your treble control?

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-sound-file/main.html" title="Where Are the Bass and Treble?" width="100%" height="322px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

### 12.6.1 Bass Filter (Low-Frequency Shelving)

A **bass filter** in a tone control acts on frequencies below about 300 Hz, boosting or cutting them while leaving the upper midrange and treble nearly unaffected. It differs from a low-pass filter, which would remove the treble instead of keeping it at 0 dB. A typical adjustment range is ±12 to ±15 dB at the low end of the band, with corner frequencies set by RC time constants in the region of 100 Hz to 300 Hz.

Boost can rescue thin-sounding small speakers, but it costs headroom: +12 dB of bass needs four times the output voltage and sixteen times the power into the same load at those frequencies. Cut is useful for reducing rumble or a boomy room.

### 12.6.2 Treble Filter (High-Frequency Shelving)

A **treble filter** is the mirror image: it acts above roughly 2 to 5 kHz. Boost brightens dull material and restores consonant detail; cut softens harshness or reduces tape and preamp hiss. Unlike a high-pass filter, it leaves the bass and midrange at 0 dB instead of removing them. A typical range is ±12 to ±15 dB near 10 kHz. In the shelf formula below, a +12 dB boost has \(A_{DC} = 1\), with a zero at 3 kHz and a pole near 12 kHz.

To find the order of magnitude of the parts, use \(f = 1/(2\pi RC)\): with \(R = 10\) kΩ, a 3 kHz corner needs about 5.3 nF. Boost raises hiss along with the music, because the filter cannot tell them apart.

### 12.6.3 Shelving Filter Transfer Functions

A first-order shelving filter has the form

<div class="chapter-block" markdown>

\[H_{shelf}(j\omega) = A_{DC} \cdot \frac{1 + j\omega/\omega_z}{1 + j\omega/\omega_p}\]

</div>

where \(\omega_z\) is the zero and \(\omega_p\) the pole, in rad/s. The gain is \(A_{DC}\) at low frequencies and \(A_{DC}\,\omega_p/\omega_z\) at high frequencies.

For a bass boost with 0 dB treble, \(\omega_p < \omega_z\) and \(A_{DC} = \omega_z/\omega_p\). With \(A_{DC} = 3.98\) (+12 dB) and a pole at 100 Hz, the zero is at 398 Hz:

| Frequency | 10 Hz | 100 Hz | 1 kHz | 10 kHz |
|-----------|------:|-------:|------:|-------:|
| Gain (dB) | +12.0 | +9.3 | +0.6 | 0.0 |

## 12.7 Decibels in Audio: dBV and dBu

Hearing spans an enormous range of signal sizes, so audio levels are stated in **decibels** (dB), a logarithmic ratio. For voltages measured across equal resistances,

\[L = 20\log_{10}\!\left(\frac{V}{V_{ref}}\right)\]

Doubling a voltage adds about 6 dB, multiplying it by 10 adds 20 dB, and halving it subtracts about 6 dB. A plain "dB" value compares two levels; a suffix such as V or u fixes the reference and makes it an absolute level. All voltages in this section are RMS.

Because logarithms turn multiplication into addition, a stage that multiplies voltage by 10 followed by one that doubles it gives 20 + 6 = 26 dB. For example, raising a signal from 0.5 V to 2 V is a gain of \(20\log_{10}(4) = 12\) dB.

### 12.7.1 dBV

**dBV** is voltage level referred to 1 V RMS, common on consumer equipment data sheets.

<div class="chapter-block" markdown>

\[\text{dBV} = 20\log_{10}\!\left(\frac{V_{rms}}{1\ \text{V}}\right) \qquad V_{rms} = 10^{\,\text{dBV}/20}\ \text{V}\]

</div>

So 316 mV is \(20\log_{10}(0.316) = -10\) dBV, and 3.16 V is +10 dBV. A CD player output of 2 V RMS is +6 dBV. Negative values simply mean less than 1 V, not a negative voltage.

| dBV | \(V_{rms}\) | Typical context |
|-----|------------|-----------------|
| +6 dBV | 2.0 V | CD player output |
| 0 dBV | 1.000 V | Reference voltage |
| −10 dBV | 316 mV | Consumer line level |
| −60 dBV | 1 mV | Microphone output (typical order) |
| −80 dBV | 100 μV | Very low-output source |

### 12.7.2 dBu

**dBu** is voltage level referred to 0.775 V RMS, the usual professional audio unit.

<div class="chapter-block" markdown>

\[\text{dBu} = 20\log_{10}\!\left(\frac{V_{rms}}{0.775\ \text{V}}\right)\]

</div>

The reference is the voltage that delivers 1 mW into 600 Ω, inherited from telephone practice. Modern audio equipment usually has low-resistance outputs driving high-impedance inputs rather than matched 600 Ω loads, but the voltage reference persists. The professional nominal level of +4 dBu is 1.228 V RMS.

| dBu | dBV | \(V_{rms}\) | Context |
|-----|-----|------------|---------|
| +4 dBu | +1.8 dBV | 1.228 V | Professional line level |
| 0 dBu | −2.2 dBV | 0.775 V | Reference voltage |
| −10 dBu | −12.2 dBV | 245 mV | Below consumer line level |
| −60 dBu | −62.2 dBV | 0.775 mV | Microphone level |

The two scales differ by a fixed offset, \(\text{dBu} = \text{dBV} + 2.22\). For instance, a 2 V RMS output is +6.0 dBV and +8.2 dBu. Check the reference on a data sheet before comparing levels.

### 12.7.3 Amplifier Gain in Decibels

!!! mascot-definition "Sparky’s Definition — Amplifier Gain"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Amplifier voltage gain is the ratio of output voltage to input voltage, \(A_V = V_{out}/V_{in}\), often expressed as \(A_{dB} = 20\log_{10}|A_V|\).

Gain has no unit. Use the same measure top and bottom, both RMS or both peak. A negative \(A_V\) means inversion, so the magnitude goes inside the logarithm. An amplifier's gain also depends on frequency: every filter response in this chapter is a gain plotted against frequency.

Power gain uses \(10\log_{10}(P_{out}/P_{in})\). It equals the voltage gain in dB only when input and load resistances are equal, which is unusual in audio, so say which gain you mean.

In a cascade, linear gains multiply and decibel gains add, provided each gain is measured with the next stage connected.

\[A_{total} = A_1 A_2 A_3 \qquad A_{total,dB} = A_{1,dB} + A_{2,dB} + A_{3,dB}\]

| Voltage gain \(A_V\) | Gain in dB |
|---------------------|------------|
| 0.5 | −6 dB |
| 1 | 0 dB |
| 2 | +6 dB |
| 10 | +20 dB |
| 100 | +40 dB |
| 1,000 | +60 dB |

A real amplifier cannot supply gain without limit. Its output clips near the supply rails, and its usable bandwidth shrinks as closed-loop gain rises, approximately as \(f_{3dB} \approx GBW/(1 + R_f/R_i)\), where \(GBW\) is the op-amp's gain-bandwidth product. Splitting a large gain between stages keeps the bandwidth wide.

**Worked example.** A microphone gives −50 dBV, and you need line level at +4 dBu (about +1.8 dBV).

\[
\begin{aligned}
A_{dB} &= 1.8 - (-50) = 51.8\ \text{dB} \\
|A_V| &= 10^{51.8/20} \approx 389
\end{aligned}
\]

Use two inverting stages of gain −20 each (\(R_f = 20R_i\)). Each gives 26.0 dB, for 52.0 dB and a voltage gain of +400 overall (two inversions cancel). The input of 3.16 mV RMS becomes 1.26 V RMS. Each stage needs \(GBW\) well above \(21 \times 20\ \text{kHz} = 420\) kHz to stay flat across the audio band. Choose the first stage's \(R_i\), which is its input resistance, much larger than the microphone's source resistance.

## 12.8 Headroom and Dynamic Range

### 12.8.1 Headroom

!!! mascot-definition "Sparky’s Definition — Headroom"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Headroom is the margin in decibels between the nominal operating level and the maximum level before clipping.

<div class="chapter-block" markdown>

\[\text{Headroom (dB)} = \text{Maximum level (dBu)} - \text{Nominal level (dBu)}\]

</div>

**Clipping** flattens the tops of the waveform when the output hits its limit, adding harsh distortion. Headroom is the room left for drum hits and vocal peaks above the average level.

For example, equipment with a nominal level of +4 dBu and a maximum of +24 dBu has 20 dB of headroom. That is a factor of 10 in voltage: 1.23 V RMS nominal against 12.3 V RMS (17.4 V peak for a sine) at the limit. Check every stage, because the one with the least headroom clips first.

### 12.8.2 Dynamic Range

!!! mascot-definition "Sparky’s Definition — Dynamic Range"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Dynamic range is the span in decibels between the loudest undistorted signal and the noise floor.

<div class="chapter-block" markdown>

\[\text{Dynamic range (dB)} = \text{Maximum level (dBu)} - \text{Noise floor (dBu)}\]

</div>

Headroom looks only upward from the nominal level; dynamic range covers the whole usable span. For example, a system that clips at +24 dBu with a −90 dBu noise floor has a dynamic range of 114 dB, of which 20 dB is headroom above +4 dBu and 94 dB lies between nominal level and the noise.

| Audio medium or system | Approximate dynamic range |
|-------------|----------------------|
| CD (16-bit PCM) | 96 dB |
| 24-bit PCM (theoretical) | 144 dB |
| Vinyl LP | 60–70 dB |
| FM radio (stereo) | 50–60 dB |
| Telephone or VoIP | 30–40 dB |
| Human hearing | about 120 dB |

For an ideal \(n\)-bit converter with a full-scale sine wave, signal to quantization noise is about \(6.02n + 1.76\) dB, or 98.1 dB for 16 bits. Real hardware falls short of this, most noticeably at 24 bits.

## 12.9 Audio Transducers: Microphones and Speakers

### 12.9.1 Microphones

A **microphone** is a transducer that converts sound pressure into a voltage. For circuit design you need its **sensitivity** (output voltage for a stated sound pressure, often in dBV/Pa) and its **source impedance**. For close-up speech or singing, expect roughly −60 to −40 dBV (1 to 10 mV RMS), so the preamplifier often needs 40 to 60 dB of gain.

| Microphone type | Operating principle | Typical sensitivity | Notes |
|-----------------|---------------------|---------------------|-------|
| Dynamic (moving coil) | Coil in a magnetic field | −55 to −45 dBV/Pa | Rugged, needs no power |
| Condenser | Capacitor with a moving plate | −40 to −20 dBV/Pa | Sensitive, needs power (often 48 V phantom) |
| Ribbon | Thin aluminium ribbon in a field | −65 to −55 dBV/Pa | Fragile |

For example, a 150 Ω microphone feeding a 1.5 kΩ preamplifier input forms a voltage divider, \(1500/1650 = 0.91\), a loss of only 0.8 dB. An input resistance about ten times the source resistance or more keeps the loss small.

### 12.9.2 Speakers

A **loudspeaker** converts current through a voice coil into cone motion, which radiates sound. Its impedance is nominally 4, 8 or 16 Ω but varies considerably with frequency. Treating it as a resistor, the average power is \(P = V_{rms}^2/R\). For example, 2.83 V RMS into 8 Ω delivers 1 W, and 28.3 V RMS delivers 100 W. A power amplifier must supply the current as well as the voltage.

One cone rarely covers the whole band well, so a **crossover network** splits the signal: a low-pass filter feeds the woofer and a high-pass filter feeds the tweeter.

**Worked example.** Design a first-order two-way crossover at 3 kHz for 8 Ω drivers.

\[
\begin{aligned}
L &= \frac{R}{2\pi f_c} = \frac{8}{2\pi \times 3000} = 424\ \mu\text{H (series with woofer)} \\
C &= \frac{1}{2\pi f_c R} = \frac{1}{2\pi \times 3000 \times 8} = 6.6\ \mu\text{F (series with tweeter)}
\end{aligned}
\]

Each driver is 3 dB down at 3 kHz. Use a non-polarized capacitor, since the audio voltage reverses, and parts rated for the current. Because real driver impedance is not constant, measure the finished crossover.

## 12.10 The Complete Audio Signal Chain

A signal passes through gain, filtering and level management between microphone and speaker.

| Stage | Typical level | Gain or function |
|-------|---------------------|---------------|
| Microphone output | −60 to −40 dBV | Acoustic to electrical |
| Microphone preamp | about −10 to +4 dBu | Voltage gain set to suit the source, about 30 to 60 dB |
| Equalizer or tone control | about −10 to +4 dBu | ±12 dB shelving filters |
| Mix bus or line output | +4 dBu | Nominal professional level |
| Power amplifier input | +4 dBu | Accepts line level |
| Power amplifier output | Watts into the speaker | Supplies voltage and current |
| Speaker (8 Ω, 1 W) | about 90 dB SPL at 1 m (varies by model) | Electrical to acoustic |

Gain applied early raises the signal above the noise added by later stages, but too much gain uses up headroom. The microphone response, equalizer and crossover together shape what the listener hears.

## 12.11 Recap

<a id="1211-summary"></a>

- First-order RC and RL filters have \(f_c = 1/(2\pi RC)\) or \(f_c = R/(2\pi L)\) and approach 20 dB per decade. The output element sets low-pass or high-pass.
- A series RLC band-pass filter has \(f_0 = 1/(2\pi\sqrt{LC})\), \(Q = (1/R)\sqrt{L/C}\) and \(BW = f_0/Q\).
- Passive filters need no power but give no power gain and are affected by loading. Active filters give gain and isolation without inductors, within the op-amp's limits.
- Design means specify, choose a topology, calculate, round and verify.
- Bass and treble controls are low-frequency and high-frequency shelves.
- dBV refers to 1 V RMS and dBu to 0.775 V RMS; decibel gains add along a chain.
- Headroom runs from nominal level to clipping; dynamic range runs from noise floor to clipping.
- Microphones produce millivolts and need preamplification; crossovers route low and high frequencies to the right drivers.

## 12.12 Self-Check

**1.** An RC low-pass filter has \(R = 4.7\) kΩ and \(C = 33\) nF. What is the cutoff, and roughly what is the gain ten times higher?

??? success "Answer"
    \(f_c = 1/(2\pi \times 4700 \times 33 \times 10^{-9}) \approx 1.03\) kHz. A decade above, about 10.3 kHz, the gain is about −20 dB because one pole gives 20 dB per decade.

**2.** You halve the series resistance of an RLC band-pass filter. What happens to \(f_0\), \(Q\) and \(BW\)?

??? success "Answer"
    \(f_0\) is unchanged because it depends only on \(L\) and \(C\). \(Q\) doubles and \(BW = R/(2\pi L)\) halves, so the filter is more selective.

**3.** Why can a filter that measured correctly on the bench have a higher cutoff once connected to the next stage?

??? success "Answer"
    The next stage's input resistance loads the output. For an RC low-pass filter it appears in parallel with \(C\), lowering the effective resistance to \(R \parallel R_L\), which raises the cutoff and lowers the passband level.

**4.** A −46 dBu microphone signal passes through +50 dB of gain into equipment that clips at +24 dBu. What is the output level and remaining headroom?

??? success "Answer"
    The output is \(-46 + 50 = +4\) dBu, leaving \(24 - 4 = 20\) dB of headroom.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (22)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| First-Order Filter | 5 |
| Second-Order Filter | 5 |
| RC Low-Pass Filter | 1 |
| RC High-Pass Filter | 1 |
| RL Low-Pass Filter | 1 |
| RL High-Pass Filter | 1 |
| RLC Band-Pass Filter | 1 |
| Passive Filter | 3 |
| Active Filter | 3 |
| Filter Design | 2 |
| Audio Tone Control | 1 |
| Bass Filter | 2 |
| Treble Filter | 2 |
| Amplifier Gain | 49 |
| Decibels in Audio | 3 |
| dBV | 1 |
| dBu | 1 |
| Headroom | 1 |
| Dynamic Range | 2 |
| Audio Signal | 18 |
| Microphone | 1 |
| Speaker | 1 |

</details>

</div>
