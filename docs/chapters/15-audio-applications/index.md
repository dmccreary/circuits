---
title: Chapter 15 — Audio Applications and Amplifiers
description: Follow an audio signal from microphone to loudspeaker and quantify gain, thermal noise, SNR, harmonic and intermodulation distortion, clipping, and grounding
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 15 — Audio Applications and Amplifiers

<div data-tts-summary="true" markdown>

A microphone delivers about 1 mV, but a loudspeaker may need 20 V and more than 2 A. How do you build that much gain without also making the hiss, hum and distortion loud enough to hear?

**Learning goals**

- Trace the audio signal chain and calculate the voltage gain each stage must supply.
- Compare Class A, B, AB and D power amplifiers by efficiency, heat and distortion.
- Calculate thermal noise, signal-to-noise ratio, total harmonic distortion and intermodulation frequencies.
- Predict when a stage will clip, and reduce hum with grounding, shielding and balanced connections.

</div>

**Prerequisites** — [Chapter 12](../12-filters-resonance/index.md): filters and frequency response; [Chapter 13](../13-operational-amplifiers/index.md): op-amp gain; [Chapter 14](../14-signals-audio-lab/index.md): Fourier analysis and harmonics.

## 15.1 Introduction

A recording should sound like the original performance, only louder. That requirement of **faithful amplification** drives every design decision in audio electronics. This chapter follows two threads: the **signal chain**, the functional blocks audio passes through, and the **quality metrics**, which tell you whether each block is doing its job.

Unless stated otherwise, signal and noise voltages in this chapter are RMS values. Two decibel scales describe absolute voltage levels: dBV is referenced to 1 V RMS, and dBu is referenced to 0.775 V RMS.

## 15.2 The Audio Signal Chain

!!! mascot-definition "Sparky’s Definition — Audio Amplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An audio amplifier is a circuit that increases the power of a signal in the audio frequency range, about 20 Hz to 20 kHz, while keeping its waveform as close to the original as possible.

In practice, no single stage supplies all of the gain. The job is divided into specialized stages.

### The Standard Signal Chain

| Stage | Function | Typical Output Level |
|---|---|---|
| Source (mic, instrument, playback) | Convert sound or stored audio to an electrical signal | −60 dBV to 0 dBV |
| Preamplifier | Raise a low-level signal to line level | About 1 V RMS (0 dBV) |
| Signal processing (EQ, effects, mixing) | Shape frequency content and blend sources | Line level |
| Power amplifier | Supply the voltage swing and current that drive speakers | 10 W to 1000 W or more |
| Loudspeaker | Convert electrical power to acoustic energy | Sound pressure level |

**Line level** is the handoff point between stages. Nominal consumer line level is −10 dBV (0.316 V RMS), and professional line level is +4 dBu (1.23 V RMS). This chapter uses 1 V RMS (0 dBV) as a round design target.

#### Diagram: Your Voice as a Spectrum

You are the source at the start of the signal chain. Press **Start**, allow the microphone, then **whistle, hum and say “sss”**. Which one comes closest to a single spectral line? The sound is analyzed in your browser.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-live-audio/main.html" title="Your Voice as a Spectrum" width="100%" height="482px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

### Typical Source Signal Levels

| Source | Level (dBV) | Approximate Voltage | Preamp Gain to Reach 0 dBV |
|---|---|---|---|
| Dynamic microphone | −60 dBV | 1 mV | 40–60 dB |
| Condenser microphone | −40 dBV | 10 mV | 20–40 dB |
| Electric guitar (passive) | −20 dBV | 100 mV | 10–20 dB |
| CD player / line out | 0 dBV | 1 V | 0 dB (already at line level) |

The lower figure in each gain range is enough for loud sources. A quiet dynamic-microphone signal is 1000 times smaller in voltage than a 1 V line output, a difference of 60 dB.

For example, suppose a 1 mV microphone must produce 20 V RMS across a loudspeaker. The total voltage gain is 20,000, or \(20\log_{10}(20{,}000) = 86\) dB. You might split it as 60 dB in the preamplifier (to 1 V) and 26 dB in the power amplifier (to 20 V). Decibel gains of cascaded stages add.

!!! mascot-thinking "Key Reasoning: The Noise Cascade Principle"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    Noise present at a stage input is amplified by that stage and by every stage that follows. A 2 μV noise voltage at the preamplifier input, after 60 dB of gain, becomes 2 mV at the output. A 2 μV disturbance added directly at the final output stays 2 μV. With a large preamplifier gain, the first stage usually dominates the system's signal-to-noise ratio.

!!! mascot-warning "Common Mistake: Thinking Later Stages Don't Matter for Noise"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    To compare noise from different stages, refer each one back to the system input by dividing by the voltage gain that precedes it. If a late-stage op-amp adds 10 μV of noise after 1000× of gain, its input-referred contribution is 10 nV, which is negligible. After only 10× of gain, the same op-amp contributes 1 μV, which may matter. Compute the input-referred noise before dismissing any stage.

#### Diagram: Audio Signal Chain

<div class="microsim-frame">
<iframe src="/circuits/sims/audio-signal-chain/main.html" width="100%" height="395px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

Predict the output level before moving a control. In this model the power amplifier adds 30 dB, and any level above +10 dBV is flagged as clipping. Start with a −50 dBV microphone and 40 dB of preamp gain, then lower **Volume** until the power-stage clipping indicator disappears.

## 15.3 Preamplifiers

!!! mascot-definition "Sparky’s Definition — Preamplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A preamplifier is the first amplifying stage of an audio chain. It raises a weak source signal to line level while adding as little noise and distortion as possible.

### Key Preamplifier Requirements

- **Suitable input impedance:** Much larger than the source impedance, so the source is not loaded. Microphone preamps typically present 1 kΩ–10 kΩ; instrument preamps 1 MΩ or higher.
- **Low noise figure:** The noise figure (NF), in dB, compares the stage's total input noise with the thermal noise of the source resistance alone. A few dB or less is good.
- **Variable gain:** Source levels vary widely, so microphone preamps commonly adjust from about 20 dB to 60 dB.
- **Flat frequency response:** ±0.5 dB from 20 Hz to 20 kHz is a typical specification.
- **Low output impedance:** Drives cables and downstream equipment without signal loss.

### Preamplifier Topologies

Most modern preamplifiers are built around low-noise op-amps. The non-inverting configuration is common for single-ended sources because its input impedance is very high, set mainly by any bias resistor you add rather than by the feedback resistors.

<div class="chapter-equation" markdown>

**Non-inverting preamplifier gain (ideal op-amp)**

\[A_V = 1 + \frac{R_f}{R_i}\]

</div>

For a gain of 100 (40 dB), choose \(R_i = 1\ \text{k}\Omega\) and \(R_f = 99\ \text{k}\Omega\). A 1 mV input then gives 100 mV. The feedback resistors also make thermal noise: \(R_i \parallel R_f \approx 990\ \Omega\) appears in the noise calculation like a resistor in series with the source. Using 100 Ω and 9.9 kΩ keeps the same gain with less noise, at the cost of more output current from the op-amp.

The **instrumentation amplifier** (in-amp) is the preferred topology for balanced microphone inputs. Its high common-mode rejection ratio (CMRR) rejects noise and hum induced equally on both signal conductors while amplifying the differential signal.

Examples of parts used in preamplifiers are the NE5532 (low voltage noise, general-purpose audio), the OPA2134 (FET-input audio op-amp with very low distortion) and the INA217 (instrumentation amplifier intended for microphone preamps, with gain set by one resistor and CMRR above 100 dB at high gain). Check the current data sheet before designing with any of them.

## 15.4 Power Amplifiers

!!! mascot-definition "Sparky’s Definition — Power Amplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A power amplifier is the final stage of an audio chain. It takes a line-level signal and delivers the voltage swing and current needed to drive a low-impedance loudspeaker.

A power amplifier typically turns about 1 V RMS into tens of volts across a 4 Ω or 8 Ω load, so it provides voltage gain (often 20–30 dB) as well as a very large current gain. For 50 W into a resistive 8 Ω load:

\[
\begin{aligned}
V_{rms} &= \sqrt{PR} = \sqrt{50 \times 8} = 20\ \text{V} \\
V_{peak} &= \sqrt{2} \times 20 = 28.3\ \text{V} \\
I_{peak} &= \frac{V_{peak}}{R} = 3.54\ \text{A}
\end{aligned}
\]

The challenge is to do this efficiently and with little distortion. The amplifier classes balance those goals in different ways. Efficiency \(\eta = P_{out}/P_{supply}\), and the difference between the two powers becomes heat.

### Class A

In a **Class A** amplifier, the output transistor conducts for the full 360° of the input cycle. The bias current is high enough that the transistor never cuts off, even at peak output swing.

- **Advantage:** No handover between devices, so there is no crossover distortion.
- **Disadvantage:** Supply power is drawn continuously, and the transistor dissipates the most when no signal is present. With a resistive (series-fed) load the efficiency cannot exceed 25%; transformer or inductor loading raises the theoretical limit to 50%.
- **Typical use:** Audiophile and headphone amplifiers where the thermal penalty is acceptable.

### Class B

In a **Class B** amplifier, two complementary transistors share the load. One handles positive half-cycles and the other negative half-cycles, so each conducts for 180°.

- **Advantage:** Much higher efficiency: 78.5% theoretical maximum, about 70% or less in practice.
- **Disadvantage:** Near the zero crossing neither transistor conducts. This dead zone causes **crossover distortion**, which is readily audible and makes pure Class B unsuitable for audio.

### Class AB

**Class AB** is the dominant choice among linear power amplifiers. A small quiescent current makes each transistor conduct slightly beyond its 180° half-cycle, removing the dead zone while keeping efficiency high.

- **Efficiency:** About 50–65% at high output; lower at typical listening levels.
- **Distortion:** Very low with good negative-feedback design.
- **Heat:** Moderate; heat sinking is required but manageable.
- **Typical use:** Home stereo receivers, car audio and professional PA amplifiers.

### Class D (Switching Amplifier)

**Class D** amplifiers convert the audio signal to a high-frequency pulse-width modulated (PWM) waveform, switch the transistors fully on or fully off (typically at 300 kHz–1 MHz), and recover the audio with a low-pass filter.

- **Efficiency:** Often above 90%, because the transistors spend little time in the power-dissipating linear region.
- **Heat:** Low, so many designs need only small heat sinks and no fan.
- **Complexity:** Requires precise PWM generation and a well-designed output filter.
- **Distortion:** Depends on implementation; good modern designs rival Class AB.
- **Typical use:** Subwoofers, battery-powered speakers, automotive amplifiers and hearing aids.

### Power Amplifier Class Comparison

| Class | Conduction Angle | Efficiency | Distortion | Heat | Typical Application |
|---|---|---|---|---|---|
| A | 360° | ≤25% (resistive load) | Low, no crossover | Very high | High-end audiophile |
| B | 180° | ≤78.5% | High (crossover) | Moderate | Rarely used alone |
| AB | 180°–360° | About 60% | Low | Moderate | Most linear audio amplifiers |
| D | Switching | >90% | Low (good designs) | Low | Portable, subwoofers |

To deliver 50 W, a 60% efficient Class AB amplifier draws 83 W and turns 33 W into heat. A 90% efficient Class D amplifier draws 56 W and turns only about 6 W into heat.

!!! mascot-warning "Safety Warning: Power Amplifier High Voltages and Heat"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }
    Power amplifiers often use supply rails of ±20 V to ±70 V and can deliver several amperes, enough to cause serious burns and arcing. Disconnect mains power, discharge large filter capacitors through a suitably rated resistor, and confirm with a meter before working inside. A 10,000 μF capacitor charged to 70 V stores about 25 J. Heatsinks can reach 60–80 °C, so let them cool before touching internal parts.

#### Diagram: Audio Amplifier Chain

<div class="microsim-frame">
<iframe src="/circuits/sims/audio-amp-chain/main.html" width="100%" height="424px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

With the microphone at −50 dBV, predict the preamp gain at which the output passes this model's +6 dBV preamp limit. Then raise **Preamp Gain**, select the Preamp stage and watch the waveform peaks.

## 15.5 Signal-to-Noise Ratio and Noise Floor

!!! mascot-definition "Sparky’s Definition — Signal-to-Noise Ratio"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The signal-to-noise ratio (SNR) compares the power of the wanted signal with the power of the noise, in decibels. When both RMS voltages are measured at the same point across the same resistance, it is calculated from their voltage ratio.

<div class="chapter-equation" markdown>

\[SNR = 20\log_{10}\!\left(\frac{V_{signal}}{V_{noise}}\right)\ \text{dB}\]

</div>

A higher SNR means cleaner audio. An SNR figure is meaningful only with its reference signal level and noise bandwidth. Doubling the signal with unchanged noise raises SNR by 6 dB; halving the noise does the same.

!!! mascot-definition "Sparky’s Definition — Noise Floor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The noise floor is the RMS noise level that remains in a system, within a stated bandwidth, when no signal is applied. Signals well below it are masked by the noise.

The noise floor is often expressed in dBV. For example, a preamplifier with a voltage gain of 100 shows 200 μV RMS at its output with its input terminated in the source resistance. Its output noise floor is

\[20\log_{10}\!\left(\frac{200 \times 10^{-6}}{1}\right) = -74\ \text{dBV}\]

Dividing by the gain gives an input-referred noise of 2 μV. A 1 mV microphone signal therefore has an SNR of \(20\log_{10}(1\ \text{mV}/2\ \mu\text{V}) = 54\) dB. Turning up a later volume control raises signal and noise together, so it cannot improve this figure.

### SNR Quality Benchmarks

| SNR | Quality Category | Typical Application |
|---|---|---|
| >110 dB | Excellent | Studio-grade converters and preamps |
| 90–110 dB | Professional | Mixing consoles, audiophile equipment |
| 70–90 dB | High consumer | Home stereo receivers, quality headphone amps |
| <70 dB | Consumer / budget | Inexpensive portable devices |

### Worked Example — SNR Calculation

A microphone preamplifier has a maximum output of 2 V RMS and an output noise floor of 20 μV RMS. What is the SNR at maximum output?

\[SNR = 20\log_{10}\!\left(\frac{2\ \text{V}}{20 \times 10^{-6}\ \text{V}}\right) = 20\log_{10}(100{,}000) = 100\ \text{dB}\]

A 100 dB SNR is professional quality: the noise is 100,000 times smaller in voltage than the full-level signal.

### Dynamic Range

**Dynamic range** is the ratio between the maximum undistorted output level and the noise floor, in dB. For an amplifier that clips at 10 V RMS with a 10 μV output noise floor:

\[DR = 20\log_{10}\!\left(\frac{10\ \text{V}}{10 \times 10^{-6}\ \text{V}}\right) = 20\log_{10}(10^6) = 120\ \text{dB}\]

## 15.6 Thermal Noise

!!! mascot-definition "Sparky’s Definition — Thermal Noise"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Thermal noise, also called Johnson-Nyquist noise, is the random voltage produced by the thermal motion of charge carriers in any resistance above absolute zero. It is present even when no current is applied.

Thermal noise is not a manufacturing flaw. It follows from thermodynamics, so even a perfect resistor produces it.

!!! mascot-thinking "Key Formula: Thermal Noise Voltage"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[V_{noise} = \sqrt{4 k_B T R \,\Delta f}\]

    This is the open-circuit RMS noise voltage of resistance \(R\) (Ω) at absolute temperature \(T\) (K) over a noise bandwidth \(\Delta f\) (Hz). Boltzmann's constant is \(k_B = 1.38 \times 10^{-23}\ \text{J/K}\).

Three factors that you can influence control thermal noise:

- **Temperature:** Lowering \(T\) reduces noise. This is why some radio-astronomy receivers are cooled with liquid helium.
- **Resistance:** Use the smallest practical resistor values in the signal path.
- **Bandwidth:** A narrower bandwidth collects less noise. Limiting an audio circuit to about 20 kHz removes noise you could not hear anyway.

Because of the square root, a resistance 100 times larger gives only 10 times more noise voltage.

| Resistance | Thermal noise at 300 K, 20 kHz bandwidth |
|---|---|
| 150 Ω | 0.22 μV |
| 1 kΩ | 0.58 μV |
| 10 kΩ | 1.82 μV |
| 100 kΩ | 5.75 μV |
| 1 MΩ | 18.2 μV |

### Worked Calculation — Thermal Noise of a 10 kΩ Source

A source has a resistance of 10 kΩ. At 300 K over the audio band (20 Hz to 20 kHz, \(\Delta f \approx 20{,}000\) Hz), what noise voltage does the source itself produce?

\[
\begin{aligned}
V_{noise} &= \sqrt{4 \times (1.38 \times 10^{-23}) \times 300 \times 10{,}000 \times 20{,}000} \\
&= \sqrt{4 \times (1.38 \times 10^{-23}) \times 6 \times 10^{10}} \\
&= \sqrt{3.31 \times 10^{-12}} \\
&\approx 1.82 \times 10^{-6}\ \text{V} = 1.82\ \mu\text{V RMS}
\end{aligned}
\]

At 290 K the result is about 1.79 μV, so ordinary room-temperature changes matter little. Any preamplifier connected to this source sees at least this noise, however well the amplifier is designed. Against a 1 mV signal, it limits the SNR to \(20\log_{10}(1000/1.82) = 54.8\) dB.

!!! mascot-thinking "Key Reasoning: Independent Noise Adds as Root Sum of Squares"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    Independent noise sources, such as resistor thermal noise and op-amp voltage and current noise, add in quadrature. If the source contributes 1.82 μV and the op-amp 2 μV, the total is

    \[\sqrt{1.82^2 + 2^2} = \sqrt{3.31 + 4} \approx 2.70\ \mu\text{V}\]

    It is not 3.82 μV. The larger source dominates, so reduce it first.

**Try it:** connect a 1 kΩ, then a 100 kΩ, resistor from the input of a high-gain, low-noise preamp to ground and compare the output hiss on an AC voltmeter. Keep the output below clipping and start with headphones off your ears.

## 15.7 Total Harmonic Distortion (THD)

!!! mascot-definition "Sparky’s Definition — Audio Distortion"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Audio distortion is any unwanted change in the shape or spectrum of a signal as it passes through a system, apart from added noise and a uniform change of level or time delay.

| Type | What changes | Example |
|---|---|---|
| Linear distortion | Relative amplitude or phase of frequencies already present | Weak bass through an undersized coupling capacitor |
| Nonlinear distortion | New frequencies appear | Harmonics, intermodulation products, clipping |

A tone control makes linear changes on purpose. The metrics below measure nonlinear distortion.

!!! mascot-definition "Sparky’s Definition — Harmonic Distortion"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Harmonic distortion is the appearance in the output of frequencies at integer multiples of the input frequency, caused by a nonlinear transfer function.

Feed a pure 1 kHz sine wave into a distorting amplifier and the output contains 1 kHz (the fundamental), 2 kHz (2nd harmonic), 3 kHz (3rd harmonic) and so on. An ideal linear amplifier has \(v_{out} = A v_{in}\). A real one has extra terms:

<div class="chapter-equation" markdown>

\[v_{out} = a_1 v_{in} + a_2 v_{in}^2 + a_3 v_{in}^3 + \cdots\]

</div>

The \(a_2\) term produces 2nd-harmonic distortion, and the \(a_3\) term produces 3rd-harmonic distortion. For example, let \(a_1 = 10\), \(a_2 = 0.5\ \text{V}^{-1}\) and \(v_{in} = V\cos\omega t\). The squared term creates a 2nd harmonic of peak value \(a_2 V^2/2\). With \(V = 0.1\) V peak, the fundamental is 1 V peak and the harmonic 2.5 mV peak, or 0.25%. Doubling the input doubles the percentage to 0.50%.

### Even vs. Odd Harmonics

- **Even harmonics (2nd, 4th, 6th…):** Come from an asymmetric transfer curve, which treats positive and negative half-cycles differently. The 2nd and 4th are octaves of the fundamental and are often described as adding warmth.
- **Odd harmonics (3rd, 5th, 7th…):** Come from a symmetric transfer curve, such as equal limiting on both half-cycles. Strong high-order harmonics (7th and above) tend to sound harsh.

These sound descriptions are rules of thumb. The level and order of the harmonics and the program material all matter.

### The THD Formula

!!! mascot-definition "Sparky’s Definition — Total Harmonic Distortion (THD)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Total harmonic distortion is the RMS sum of all harmonic voltages divided by the RMS voltage of the fundamental, expressed as a percentage.

<div class="chapter-equation" markdown>

\[THD = \frac{\sqrt{V_2^2 + V_3^2 + V_4^2 + \cdots}}{V_1} \times 100\%\]

</div>

Here \(V_1\) is the RMS voltage of the fundamental and \(V_n\) that of the \(n\)-th harmonic. A THD figure depends on the test frequency, output level and load.

### Worked Example — THD Calculation

A spectrum analyzer measures the following at the output of a power amplifier with a 1 kHz input and 10 V RMS output:

| Harmonic | Frequency | Measured RMS Voltage |
|---|---|---|
| Fundamental (\(V_1\)) | 1 kHz | 10.000 V |
| 2nd (\(V_2\)) | 2 kHz | 15.0 mV |
| 3rd (\(V_3\)) | 3 kHz | 8.0 mV |
| 4th (\(V_4\)) | 4 kHz | 3.0 mV |

\[
\begin{aligned}
THD &= \frac{\sqrt{(0.015)^2 + (0.008)^2 + (0.003)^2}}{10} \times 100\% \\
&= \frac{\sqrt{2.98 \times 10^{-4}}}{10} \times 100\% \\
&= \frac{0.01726}{10} \times 100\% \approx 0.173\%
\end{aligned}
\]

### THD Quality Table

| THD | Audio Quality | Assessment |
|---|---|---|
| < 0.01% | Excellent | Below audibility for most listeners |
| 0.01% – 0.1% | High quality | Professional and audiophile equipment |
| 0.1% – 1% | Acceptable | Good consumer equipment |
| 1% – 5% | Noticeable | Low-cost gear; audible coloration |
| > 5% | Significant | Obvious distortion; objectionable in most contexts |

The 0.173% result is acceptable for a mid-range consumer amplifier. To get below 0.1%, run at lower output (more headroom), apply more negative feedback or choose a more linear output stage.

## 15.8 Intermodulation Distortion (IMD)

Music contains many frequencies at once. When two or more pass through a nonlinear system together, they mix.

!!! mascot-definition "Sparky’s Definition — Intermodulation Distortion (IMD)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Intermodulation distortion is the creation, by a nonlinear system, of new frequencies at sums and differences of multiples of two or more input frequencies.

### How IMD Products Are Generated

For input tones \(f_1\) and \(f_2\), the quadratic term (\(a_2\)) and cubic term (\(a_3\)) produce these mixed products:

<div class="chapter-equation" markdown>

\[\text{2nd order:}\quad f_1 + f_2, \quad |f_2 - f_1|\]

\[\text{3rd order:}\quad |2f_1 \pm f_2|, \quad |2f_2 \pm f_1|\]

</div>

The difference products \(2f_1 - f_2\) and \(2f_2 - f_1\) are the most troublesome: when the two tones are close together, these products fall close to them, where filtering cannot remove them. They usually have no harmonic relationship to the music, so they can be heard as dissonance even at low levels.

### Example — IMD Product Frequencies

Input tones: \(f_1 = 1000\) Hz and \(f_2 = 1500\) Hz.

| Product Type | Calculation | Resulting Frequency |
|---|---|---|
| 2nd-order sum | \(f_1 + f_2\) | 2500 Hz |
| 2nd-order difference | \(f_2 - f_1\) | 500 Hz |
| 3rd-order (lower) | \(2f_1 - f_2\) | 500 Hz (coincides) |
| 3rd-order (upper) | \(2f_2 - f_1\) | 2000 Hz |

The 500 Hz and 2500 Hz products are not harmonics of either tone. The 2000 Hz product happens to equal the 2nd harmonic of 1 kHz. With 19 kHz and 20 kHz instead, the difference products are 1 kHz, 18 kHz and 21 kHz: a clearly audible 1 kHz tone appears although neither input was near it.

### Standard IMD Test Methods

- **SMPTE/DIN method:** 60 Hz and 7 kHz, with the low tone four times the amplitude of the high tone. Widely used for amplifier qualification.
- **CCIF method (difference tone):** Two closely spaced high-frequency tones of equal amplitude, such as 19 kHz and 20 kHz. The 1 kHz difference product is easy to measure.

#### Diagram: Intermodulation Distortion Lab

**Summon a phantom tone.** Choose the CCIF preset, where neither input is anywhere near 1 kHz. Predict which slider will create a 1 kHz tone, then raise it. Start with your volume low.

<div class="microsim-frame">
<iframe src="/circuits/sims/intermodulation-distortion/main.html" title="Intermodulation Distortion Lab" width="100%" height="614px" scrolling="no"></iframe>
</div>

## 15.9 Clipping

!!! mascot-definition "Sparky’s Definition — Clipping"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Clipping is the flattening of waveform peaks that occurs when a stage is asked for more output voltage or current than it can deliver.

For example, a stage with a voltage gain of 20 and a maximum output swing of ±24 V receives a 1.5 V peak sine wave. It would need 30 V peak, so it clips. The largest unclipped input is \(24/20 = 1.2\) V peak, or 0.85 V RMS.

### Hard Clipping

**Hard clipping** occurs abruptly when a transistor saturates or a supply rail is reached, leaving flat tops and bottoms. Symmetric hard clipping of a sine wave generates strong odd harmonics (3rd, 5th, 7th…); in the limit the wave approaches a square wave. THD can easily exceed 10%.

Hard clipping is heard from overdriven transistor stages. It can also damage tweeters in PA systems, because the harmonics and the higher average power of a clipped wave put more high-frequency energy into them.

### Soft Clipping

**Soft clipping** is a gradual onset of limiting: the gain compresses progressively as the signal approaches the limit, as in many vacuum-tube stages. The rounded corners put less energy into high-order harmonics, so it sounds less harsh. Whether the harmonics are even or odd depends on symmetry: symmetric soft clipping gives odd harmonics only, while asymmetric stages (such as single-ended tube stages) add even harmonics. Guitar effects pedals use soft clipping deliberately.

### Headroom

**Headroom** is the margin, in dB, between the normal operating level and the clipping level. Professional equipment often keeps about 20 dB to handle transient peaks. Digital audio expresses level relative to 0 dBFS (digital full scale).

<div class="chapter-equation" markdown>

\[\text{Headroom} = 20\log_{10}\!\left(\frac{V_{clip}}{V_{nominal}}\right)\ \text{dB}\]

</div>

For example, an amplifier that clips at 28.3 V RMS (100 W into 8 Ω) and normally runs at 2.83 V RMS (1 W) has 20 dB of headroom.

## 15.10 Practical Design: Grounding, Shielding, and Balanced Connections

A circuit that measures well on the bench can still hum and buzz in a real system because of interference and shared ground paths.

### Star Grounding

In a **star ground**, circuit ground returns meet at a single point instead of being daisy-chained along a shared conductor. When different currents share a conductor, its voltage drop adds to the signal (**common-impedance coupling**). A related problem, the **ground loop**, arises when equipment has two or more ground paths between the same points, so that stray magnetic fields and ground potential differences drive current around the loop. Mains hum at 50 Hz or 60 Hz, or its harmonics, is the classic symptom.

!!! mascot-tip "Pro Tip: Use a Star Ground and Keep High-Current Paths Away from Signal Paths"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Never let output-stage return current share a trace with the preamplifier input ground. Run separate returns from the input connector, each op-amp stage and the power-supply capacitors to one star point near the supply. Never remove a mains safety earth to cure hum.

### Shielded Cables

A **shielded cable** surrounds the signal conductors with a conductive braid or foil. The shield intercepts electric-field (capacitively coupled) interference and helps reject radio-frequency interference. It does little against low-frequency magnetic fields; twisting the conductors and keeping loop area small help there.

- **Balanced cable:** The shield carries no signal. Professional equipment normally bonds it (XLR pin 1) to the metal chassis. Disconnecting one end can break a ground loop but weakens radio-frequency protection.
- **Unbalanced cable:** The shield is also the signal return, so it must be connected at both ends.

### Balanced Connections

A **balanced connection** uses two conductors with matched impedances to ground, usually driven with opposite-polarity copies of the signal. Noise induced along the cable appears equally on both (common-mode noise). The receiver, a differential or instrumentation amplifier with high CMRR, takes the difference: the common noise cancels, and two opposite-polarity signals of amplitude \(V\) give \(2V\).

For unity differential gain, the common-mode noise is reduced by the CMRR. A receiver with 80 dB CMRR reduces that noise voltage by a factor of 10,000, so 10 mV of induced hum appears as 1 μV. Impedance imbalance in the source, cable or receiver reduces the real rejection.

Professional audio commonly uses 3-pin XLR connectors: pin 1 shield, pin 2 hot, pin 3 cold. Balancing is why long studio cable runs can stay quiet.

### Component Selection for Low Noise

| Component | Recommendation | Reason |
|---|---|---|
| Op-amp (preamp stage) | NE5532, OPA2134, AD797 | Choose voltage and current noise to suit the source resistance |
| Resistors | 1% metal film, lowest practical value | Low excess noise; lower value means less thermal noise |
| Capacitors (signal path) | Film (polypropylene or polyester) | Low distortion |
| Capacitors (bypass) | Ceramic (X7R) close to each IC, plus larger bulk capacitors | Wideband supply decoupling |
| PCB layout | Short signal traces, guard rings around sensitive nodes | Minimize parasitic coupling |

## 15.11 Chapter Summary

1. The **signal chain** runs source → preamplifier → processing → power amplifier → loudspeaker, with line level as the handoff.
2. **Preamplifiers** need suitable input impedance, low noise and adjustable gain; with high gain, their noise usually dominates system SNR.
3. **Power amplifier classes** trade efficiency against distortion: A (≤25% resistive load), AB (about 60%), D (over 90%).
4. **SNR** is \(20\log_{10}(V_s/V_n)\); the **noise floor** is what remains with no signal.
5. **Thermal noise** is \(\sqrt{4k_BTR\Delta f}\): 1.82 μV for 10 kΩ at 300 K over 20 kHz.
6. **THD** is \(\sqrt{V_2^2+V_3^2+\cdots}/V_1 \times 100\%\).
7. **IMD** creates sum and difference frequencies that are usually unrelated to the music.
8. **Clipping** may be hard or soft; symmetry decides whether even harmonics appear.
9. **Star grounding, shielding and balanced connections** control hum and interference.

## 15.12 Self-Check

??? question "1. A 10 mV microphone signal must reach 1 V RMS. What preamp gain is needed?"
    The voltage ratio is 100, so the gain is \(20\log_{10}(100) = 40\) dB.

??? question "2. You replace a 100 kΩ input resistor with a 1 kΩ resistor. What happens to its thermal noise voltage?"
    Noise voltage varies as \(\sqrt{R}\), so it falls by \(\sqrt{100} = 10\) times, from 5.75 μV to 0.575 μV (300 K, 20 kHz). Check that the source can still drive the lower resistance.

??? question "3. Tones of 3 kHz and 3.5 kHz enter a nonlinear amplifier. What are the difference products up to 3rd order?"
    \(f_2 - f_1 = 500\) Hz, \(2f_1 - f_2 = 2.5\) kHz and \(2f_2 - f_1 = 4\) kHz.

??? question "4. Why does Class AB avoid the crossover distortion of Class B?"
    A small bias current keeps both output transistors conducting through the zero crossing, so there is no dead zone while one hands over to the other.

??? question "5. Your system hums at 60 Hz only when two mains-powered units are connected by an unbalanced cable. What do you suspect?"
    A ground loop. Power both from the same outlet, use a balanced connection or an isolation transformer, and keep every safety earth in place.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (11)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Audio Amplifier | 3 |
| Preamplifier | 1 |
| Power Amplifier | 1 |
| Signal-to-Noise Ratio | 3 |
| Noise Floor | 6 |
| Thermal Noise | 7 |
| Audio Distortion | 2 |
| Harmonic Distortion | 4 |
| THD | 1 |
| Intermodulation Distortion | 3 |
| Clipping | 1 |

</details>

</div>
