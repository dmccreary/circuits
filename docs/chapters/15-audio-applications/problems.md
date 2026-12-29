---
title: Chapter 15 Practice Problems — Audio Applications and Amplifiers
description: Practice problems with solutions for Chapter 15 covering audio signal chains, SNR, noise, THD, and amplifier classes
---

<div class="unit1-styled" markdown>

# Chapter 15 Practice Problems

## Practice Problems

### Problem 1 — Audio Signal Chain Gain

A microphone produces −60 dBV. The signal passes through three stages: a preamplifier (+50 dB gain), a tone control stage (−2 dB insertion loss), and a power amplifier stage (+20 dB voltage gain).

**(a)** Calculate the signal level in dBV at the output of each stage.

**(b)** Calculate the final output voltage in volts (RMS).

**(c)** Convert the final output level to dBu.

**(d)** The system clips at +18 dBV. How much headroom exists above the nominal output?

??? success "Solution"
    **(a)** Signal levels at each stage:

    - After preamp: \(-60 + 50 = -10\text{ dBV}\) (line level, approximately 316 mV)
    - After tone control: \(-10 + (-2) = -12\text{ dBV}\)
    - After power amp stage: \(-12 + 20 = +8\text{ dBV}\)

    **(b)** Final output voltage:

    \[V_{out} = 10^{8/20} = 10^{0.4} = 2.51\text{ V RMS}\]

    **(c)** Convert to dBu: \(\text{dBu} = \text{dBV} + 2.218 = 8 + 2.218 = 10.22\text{ dBu}\)

    **(d)** Headroom above nominal output:

    \[\text{Headroom} = 18 - 8 = 10\text{ dB}\]

---

### Problem 2 — Thermal Noise Calculation

A microphone preamplifier has an input resistor of 1 kΩ at room temperature (T = 293 K), and operates over a 20 kHz audio bandwidth.

**(a)** Calculate the RMS thermal noise voltage from the input resistor.

**(b)** The preamp has 40 dB gain. What is this noise voltage referred to the output?

**(c)** If the signal at the preamp input is 1 mV (RMS), calculate the SNR at the output.

**(d)** If the preamp itself adds 2 μV of equivalent input noise, what is the total input-referred noise?

??? success "Solution"
    **(a)** Thermal noise: \(V_n = \sqrt{4kTRB}\)

    \[V_n = \sqrt{4 \times 1.38\times10^{-23} \times 293 \times 1000 \times 20{,}000}\]

    \[= \sqrt{4 \times 1.38\times10^{-23} \times 293 \times 2\times10^7}\]

    \[= \sqrt{3.234\times10^{-13}} = 5.69\times10^{-7}\text{ V} = 0.569\text{ μV RMS}\]

    **(b)** After 40 dB gain (voltage ratio = 100):

    \[V_{n,out} = 100 \times 0.569\text{ μV} = 56.9\text{ μV RMS}\]

    **(c)** Input signal = 1 mV = 1000 μV. Input noise = 0.569 μV. SNR at output (same as input, since gain applies to both equally):

    \[\text{SNR} = 20\log_{10}\left(\frac{1000}{0.569}\right) = 20\log_{10}(1757) = 64.9\text{ dB}\]

    **(d)** Total input-referred noise (sum in quadrature since uncorrelated):

    \[V_{n,total} = \sqrt{(0.569)^2 + (2)^2} = \sqrt{0.324 + 4} = \sqrt{4.324} = 2.08\text{ μV}\]

    The amplifier's own noise dominates over the resistor thermal noise.

---

### Problem 3 — Total Harmonic Distortion

An audio amplifier outputs a 1 kHz sine wave with amplitude 1 V (fundamental). Measurement shows the following harmonic content:

| Harmonic | Frequency | Amplitude |
|----------|-----------|-----------|
| 2nd | 2 kHz | 25 mV |
| 3rd | 3 kHz | 12 mV |
| 4th | 4 kHz | 5 mV |
| 5th | 5 kHz | 3 mV |

**(a)** Calculate the THD percentage.

**(b)** Express the THD in dB below the fundamental.

**(c)** Is this amplifier suitable for high-fidelity audio (THD < 0.1%)?

**(d)** The 3rd harmonic is particularly objectionable in audio. Why?

??? success "Solution"
    **(a)** THD calculation:

    \[\text{THD} = \frac{\sqrt{V_2^2 + V_3^2 + V_4^2 + V_5^2}}{V_1} \times 100\%\]

    \[= \frac{\sqrt{25^2 + 12^2 + 5^2 + 3^2}}{1000}\text{ mV/mV} \times 100\%\]

    \[= \frac{\sqrt{625 + 144 + 25 + 9}}{1000} \times 100\% = \frac{\sqrt{803}}{1000} \times 100\% = \frac{28.3}{1000} \times 100\% = 2.83\%\]

    **(b)** THD in dB: \(20\log_{10}(0.0283) = 20 \times (-1.548) = -31.0\text{ dB}\) below the fundamental.

    **(c)** 2.83% THD far exceeds the 0.1% threshold for high-fidelity audio. This amplifier would produce audibly colored, distorted sound and is not suitable for high-fidelity applications.

    **(d)** The 3rd harmonic is an octave plus a fifth above the fundamental, which is consonant on its own. The concern is what it indicates: a symmetric (cubic) nonlinearity, which also produces the 3rd-order intermodulation products \(2f_1 - f_2\) and \(2f_2 - f_1\) with real program material. Those products are usually unrelated to the music and sound harsh.

---

### Problem 4 — Amplifier Efficiency

A Class A audio amplifier delivers 10 W to a speaker load. The DC power supply provides 100 W to the amplifier.

**(a)** Calculate the efficiency of the Class A amplifier.

**(b)** A Class AB amplifier delivering the same 10 W uses 16.7 W from the supply. Calculate its efficiency.

**(c)** How much power is dissipated as heat in each amplifier?

**(d)** Why can a Class A amplifier with a resistive load never exceed 25% efficiency?

??? success "Solution"
    **(a)** Class A efficiency:

    \[\eta_A = \frac{P_{out}}{P_{in}} \times 100\% = \frac{10}{100} \times 100\% = 10\%\]

    **(b)** Class AB efficiency:

    \[\eta_{AB} = \frac{10}{16.7} \times 100\% = 59.9\% \approx 60\%\]

    **(c)** Heat dissipated:

    - Class A: \(P_{heat} = 100 - 10 = 90\text{ W}\) (nine times the signal power!)
    - Class AB: \(P_{heat} = 16.7 - 10 = 6.7\text{ W}\)

    **(d)** In Class A, the output transistor conducts continuously with a bias current at least as large as the peak load current, so the supply power is nearly constant regardless of signal level. For a resistive (series-fed) load with supply voltage \(V_S\), the largest undistorted swing is \(V_{peak} = V_S/2\) and the average supply current is \(V_S/(2R_L)\):

    \[\eta_{max} = \frac{P_{out,max}}{P_{dc}} = \frac{V_S^2/(8R_L)}{V_S^2/(2R_L)} = 25\%\]

    This applies only at full output; at lower levels efficiency is even lower. Transformer or inductor loading raises the theoretical limit to 50%.

---

### Problem 5 — Noise Cascade in a Signal Chain

An audio system has three cascaded stages. Each stage's performance:
- Stage 1 (preamp): Gain = 40 dB, Input-referred noise = 2 μV
- Stage 2 (EQ): Gain = 0 dB (unity), Input-referred noise = 100 μV
- Stage 3 (power amp): Gain = 20 dB, Input-referred noise = 500 μV

**(a)** What is the total voltage gain of the chain?

**(b)** Refer all noise sources to the input of Stage 1. What is the dominant noise source?

**(c)** Calculate the total input-referred noise.

**(d)** Why is the preamplifier's noise usually the most critical in a chain, and why is that not so here?

??? success "Solution"
    **(a)** Total gain: \(40 + 0 + 20 = 60\text{ dB}\), or voltage ratio \(= 1000\times\).

    **(b)** Refer each stage's noise to the system input by dividing by the gain preceding that stage:

    - Stage 1 noise at input: \(2\text{ μV}\) (already at input)
    - Stage 2 noise referred to input: divide by Stage 1 gain (×100): \(100/100 = 1\text{ μV}\)
    - Stage 3 noise referred to input: divide by Stages 1×2 gain (×100): \(500/100 = 5\text{ μV}\)

    The dominant source is Stage 3, at 5 μV input-referred. Stage 1 (2 μV) is also significant.

    **(c)** Total input-referred noise (add in quadrature):

    \[V_{n,total} = \sqrt{2^2 + 1^2 + 5^2} = \sqrt{4 + 1 + 25} = \sqrt{30} = 5.48\text{ μV}\]

    **(d)** Preamplifier noise receives the full chain gain: 2 μV × 1000 = 2 mV at the output. Later noise is divided by the preceding gain when referred to the input, so with a high-gain preamp it usually matters little. Here the power amplifier's input-referred noise (500 μV) is so large that it still dominates: 500 μV × 10 = 5 mV at the output. Reducing it is the first improvement to make.

</div>
