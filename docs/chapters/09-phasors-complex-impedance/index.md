---
title: "Chapter 9 — Phasors and Complex Impedance"
description: "Use phasors and complex impedance to analyze sinusoidal circuits with algebra, from component reactance to resonance and bandwidth"
version: 0.02
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 9 — Phasors and Complex Impedance

<div data-tts-summary="true" markdown>

Why can the voltage across a capacitor in a series circuit be many times larger than the voltage of the source that drives it? You can predict it by replacing every sine wave with one complex number and every component with an impedance.

**Learning goals**

- Convert sinusoids to phasors, add them, and convert phasor results back to time-domain expressions.
- Calculate reactance, impedance and admittance, and use them to solve series, parallel and combined AC circuits.
- Predict the resonant frequency, quality factor, bandwidth, passband and stopband of an RLC circuit.

</div>

**Prerequisites** — [Chapter 5](../05-passive-components/index.md) (resistors, capacitors, inductors), [Chapter 7](../07-second-order-rlc-circuits/index.md) (RLC behavior) and [Chapter 8](../08-ac-signals-sinusoidal/index.md) (amplitude, frequency, phase, RMS), plus complex-number arithmetic.

<a id="introduction-freezing-the-dance"></a>
<a id="phasors-rotating-vectors-frozen-in-time"></a>
<a id="phasors"></a>
<a id="complex-numbers"></a>

## 9.1 Phasors: Rotating Vectors Frozen in Time

An AC voltage never stops moving. If you want the current in a circuit containing capacitors and inductors, Kirchhoff's laws give you a differential equation, and you must solve it again for every new circuit. There is a shortcut. In a linear circuit driven by sinusoids of **one frequency**, after the start-up transient has died away, every voltage and current is a sinusoid at that same frequency. The only things that differ from one signal to another are the amplitude and the phase angle. Two numbers per signal are all you need to find.

!!! mascot-definition "Sparky’s Definition — Phasor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A phasor is a complex number that represents the magnitude and phase angle of a sinusoid of known frequency. For \(v(t) = V_m\cos(\omega t + \phi)\), the phasor is \(\mathbf{V} = V_m\angle\phi = V_m e^{j\phi}\).

Here \(V_m\) is the peak voltage in volts (V), \(\phi\) is the phase angle, \(\omega = 2\pi f\) is the angular frequency in radians per second (rad/s), \(f\) is the frequency in hertz (Hz), and \(j = \sqrt{-1}\). Electrical engineers write \(j\) because \(i\) already means current.

Picture an arrow of length \(V_m\) spinning counterclockwise on the complex plane, \(\omega\) radians every second. Its shadow on the real axis traces out \(v(t)\). The phasor is a photograph of that arrow at \(t = 0\). In symbols,

\[
v(t) = \text{Re}\{\mathbf{V}e^{j\omega t}\} = \text{Re}\{V_m e^{j(\omega t + \phi)}\}
\]

The phasor holds everything about the sinusoid except the frequency, which you write down separately.

| Notation | Meaning |
|----------|---------|
| \(v(t)\) | Time-domain signal (lowercase, a function of \(t\)) |
| \(\mathbf{V}\) | Phasor (bold uppercase, no time dependence) |
| \(V_m\) or \(\lvert\mathbf{V}\rvert\) | Magnitude (peak value unless marked RMS) |
| \(\phi\) or \(\angle\phi\) | Phase angle relative to a cosine at \(t = 0\) |

A phasor has two forms. **Polar form** \(V_m\angle\phi\) is convenient for multiplying and dividing. **Rectangular form** \(a + jb\) is convenient for adding and subtracting. Convert between them with

\[
a = V_m\cos\phi, \qquad b = V_m\sin\phi, \qquad V_m = \sqrt{a^2 + b^2}, \qquad \phi = \text{atan2}(b, a)
\]

The two-argument arctangent `atan2` keeps the angle in the correct quadrant. A plain \(\tan^{-1}(b/a)\) is off by 180° whenever \(a\) is negative.

!!! mascot-tip "Pro Tip: Convert Sine to Cosine Before Writing Phasors"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Cosine is the usual phasor reference, so 0° lies along the positive real axis. Use \(\sin(x) = \cos(x - 90^\circ)\) and \(-\cos(x) = \cos(x + 180^\circ)\) before writing the phasor. Mixing sine and cosine references puts angles wrong by 90°.

### Worked example: from waveform to phasor and back

A sensor output is \(v(t) = 12\sin(377t + 20^\circ)\) V. Find its frequency, phasor and RMS value.

First rewrite it as a cosine:

\[
v(t) = 12\cos(377t + 20^\circ - 90^\circ) = 12\cos(377t - 70^\circ)\text{ V}
\]

The frequency is \(f = 377/(2\pi) = 60.0\) Hz. The peak phasor and its rectangular form are

\[
\mathbf{V} = 12\angle -70^\circ = 4.10 - j11.28\text{ V}
\]

The RMS value is \(12/\sqrt{2} = 8.49\) V. Some books, and all power calculations in Chapter 10, use RMS phasors, so the same signal would be written \(8.49\angle -70^\circ\) V RMS. Either choice works if you stay with it and label it. This chapter uses **peak** phasors unless a value says RMS.

To go back, read off the magnitude and angle and restore the frequency: \(\mathbf{I} = 0.25\angle 40^\circ\) A at \(\omega = 377\) rad/s means \(i(t) = 0.25\cos(377t + 40^\circ)\) A.

**Predict first:** in the visualizer below, what happens to the frozen arrow and to the waveform when you change the phase from 45° to −45°?

#### Diagram: Phasor Transformation Visualizer

<div class="microsim-frame">
<iframe src="/circuits/sims/phasor-transform/main.html" width="100%" height="500px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Phasor Transformation Visualizer</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: explain

Learning Objective: Students will explain the relationship between a time-domain sinusoid and its phasor representation by observing both simultaneously.

Visual elements:

- Left panel: Time-domain waveform v(t) = Vm cos(ωt + φ)
- Right panel: Complex plane with phasor arrow
- Animated rotating phasor (optional) showing e^(jωt) rotation
- Real-axis projection tracking the time waveform
- Current time marker on waveform
- Phase angle arc on phasor diagram

Interactive controls:

- Slider: Magnitude Vm (1 to 10)
- Slider: Phase angle φ (-180° to 180°)
- Toggle: Show rotating version vs frozen phasor
- Slider: Animation speed (when rotating)
- Button: Freeze at current angle
- Display: Phasor in polar and rectangular form

Step-through mode:

- Stage 1: Show time-domain sinusoid
- Stage 2: Show rotating phasor and how projection creates sinusoid
- Stage 3: "Freeze" the phasor at t=0 to get the static phasor

Annotations:

- "Magnitude = peak amplitude"
- "Phase = starting angle at t=0"
- Formula showing transformation

Default parameters:

- Vm = 5
- φ = 45°
- ω = 2π rad/s (1 Hz for visible animation)

Canvas layout:

- Dual panel: 300 × 350 pixels each
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="phasor-diagrams-seeing-phase-relationships"></a>

## 9.2 Phasor Diagrams: Seeing Phase Relationships

A **phasor diagram** is a drawing of several phasors of the same frequency on one complex plane. Arrow lengths show magnitudes and the angles between arrows show phase differences. All arrows spin together at \(\omega\), so their relative positions never change.

- Arrows pointing the same way are **in phase**.
- An arrow counterclockwise from another **leads** it.
- An arrow clockwise from another **lags** it.
- Arrows at right angles are 90° apart, a quarter of a period.

You may choose any one signal as the **reference** and give it 0°. In a series circuit the current is the natural reference because every element carries it. In a parallel circuit use the voltage, which every branch shares. Voltages and currents have different units, so their arrow lengths are drawn to separate scales; only the angles between them compare directly.

In a series RC circuit with 3 V peak across the resistor and 4 V peak across the capacitor, the capacitor voltage lags the current by 90°:

```text
  V_R = 3 V (and the current I) at 0°
  o━━━━━━━━━━━▶
  ┃ ╲
  ┃   ╲   V_S = 5 V at -53.1°
  ┃     ╲
  ▼       ╲▶
  V_C = 4 V at -90°
```

The source is the diagonal, 5 V, not the 7 V that adding meter readings would suggest.


### Phasor Addition

**Phasor addition** is adding sinusoids of the same frequency by adding their complex numbers. Convert each to rectangular form, add the real parts and the imaginary parts separately, then convert back:

\[
\mathbf{V}_1 + \mathbf{V}_2 = (a_1 + a_2) + j(b_1 + b_2)
\]

Graphically, place the arrows head to tail, as with vectors. For \(v_1 = 10\cos(\omega t)\) V and \(v_2 = 10\cos(\omega t + 90^\circ)\) V,

\[
\mathbf{V}_1 + \mathbf{V}_2 = (10 + j0) + (0 + j10) = 10 + j10 = 14.14\angle 45^\circ\text{ V}
\]

so the sum is \(14.14\cos(\omega t + 45^\circ)\) V. The same rule serves KCL: two branch currents of \(10\angle 0^\circ\) mA and \(6\angle -60^\circ\) mA combine to \(13 - j5.20 = 14.0\angle -21.8^\circ\) mA, not 16 mA. Sinusoids of different frequencies cannot be added this way, because their arrows rotate at different speeds.

#### Diagram: Phasor Addition Visualizer

<div class="microsim-frame">
<iframe src="/circuits/sims/phasor-addition/main.html" width="100%" height="500px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Phasor Addition Visualizer</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: calculate

Learning Objective: Students will calculate the sum of two sinusoidal signals using phasor addition and verify the result graphically.

Visual elements:

- Left panel: Phasor diagram showing V₁, V₂, and V_total
- V₁ and V₂ shown in different colors (blue, red)
- V_total shown as resultant (green)
- Head-to-tail construction visible
- Right panel: Time-domain plot showing all three waveforms
- Verification that sum waveform matches vector sum

Interactive controls:

- Slider: V₁ magnitude (1 to 10)
- Slider: V₁ phase (-180° to 180°)
- Slider: V₂ magnitude (1 to 10)
- Slider: V₂ phase (-180° to 180°)
- Toggle: Show/hide construction lines
- Display: All three phasors in polar form

Calculations displayed:

- V₁ + V₂ in rectangular: (a₁+a₂) + j(b₁+b₂)
- Conversion to polar: |V_total|∠θ
- Time-domain expression of sum

Default parameters:

- V₁ = 10∠0°
- V₂ = 10∠90°
- V_total = 14.14∠45°

Canvas layout:

- Phasor diagram: 300 × 350 pixels
- Time-domain plot: 300 × 350 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="impedance-acs-generalized-resistance"></a>
<a id="impedance"></a>

## 9.3 Impedance: AC's Generalized Resistance

Resistance tells you how much voltage it takes to drive a given DC current. In an AC circuit you also need to know **when** the current peaks compared with the voltage. One complex number answers both questions.

!!! mascot-definition "Sparky’s Definition — Impedance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Impedance \(\mathbf{Z}\) is the ratio of the voltage phasor across a two-terminal element or network to the current phasor through it, \(\mathbf{Z} = \mathbf{V}/\mathbf{I}\), measured in ohms (Ω). It describes the total opposition to sinusoidal current, both in size and in phase.

The current reference arrow points **into** the terminal marked positive for the voltage (the passive sign convention). With that convention Ohm's law holds for phasors:

\[
\mathbf{V} = \mathbf{I}\mathbf{Z}
\]

Dividing two phasors divides their magnitudes and subtracts their angles, so

\[
\lvert\mathbf{Z}\rvert = \frac{V_m}{I_m}, \qquad \theta_Z = \phi_v - \phi_i
\]

The magnitude is the number of peak volts needed per peak ampere (the RMS ratio is the same). The angle is how far the voltage leads the current. Impedance is not a phasor in the strict sense: it does not stand for a rotating sinusoid. It is a fixed complex ratio that usually changes with frequency.

| Component | Time-domain law | Impedance | Voltage compared with current |
|-----------|-----------------|-----------|-------------------------------|
| Resistor | \(v = Ri\) | \(\mathbf{Z}_R = R\) | In phase |
| Inductor | \(v = L\,di/dt\) | \(\mathbf{Z}_L = j\omega L\) | Leads by 90° |
| Capacitor | \(i = C\,dv/dt\) | \(\mathbf{Z}_C = 1/(j\omega C) = -j/(\omega C)\) | Lags by 90° |

!!! mascot-thinking "Key Formula: Component Impedances"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[
    \mathbf{Z}_R = R, \qquad \mathbf{Z}_L = j\omega L, \qquad \mathbf{Z}_C = \frac{1}{j\omega C} = \frac{-j}{\omega C}
    \]

    Ideal resistors are frequency independent. Inductive impedance grows with frequency and capacitive impedance shrinks. All of them combine by the same series and parallel rules as DC resistors, using complex arithmetic.

### Worked example: identify a hidden circuit

A two-terminal box contains two components in series. You apply \(v(t) = 10\cos(1000t)\) V and measure a steady current \(i(t) = 20\cos(1000t - 53.13^\circ)\) mA into the positive terminal. What is inside?

Divide the phasors:

\[
\mathbf{Z} = \frac{10\angle 0^\circ\text{ V}}{0.020\angle -53.13^\circ\text{ A}} = 500\angle 53.13^\circ\text{ Ω} = 300 + j400\text{ Ω}
\]

The real part is a 300 Ω resistance. The imaginary part is positive, so the other element behaves as an inductor with \(\omega L = 400\) Ω:

\[
L = \frac{400}{1000} = 0.40\text{ H}
\]

One measurement of amplitude ratio and phase identified both parts. Note the limit: a measurement at one frequency only tells you the **equivalent** circuit at that frequency. A more complicated network could give the same 500 Ω at 53.13° at 1000 rad/s and behave differently elsewhere. Repeating the test at a second frequency is a good way to check your model.

### Series and parallel impedances

Impedances in series add. In parallel, their reciprocals add:

\[
\mathbf{Z}_{series} = \mathbf{Z}_1 + \mathbf{Z}_2 + \cdots, \qquad \frac{1}{\mathbf{Z}_{parallel}} = \frac{1}{\mathbf{Z}_1} + \frac{1}{\mathbf{Z}_2} + \cdots
\]

One surprise has no DC counterpart. Magnitudes do not simply add, and a series combination can have a **smaller** magnitude than one of its parts. A \(+j100\) Ω inductor in series with a \(-j80\) Ω capacitor totals only \(+j20\) Ω, because their voltages oppose each other at every instant.

<a id="reactance"></a>

### Reactance: The Imaginary Part

Write any impedance in rectangular form as \(\mathbf{Z} = R + jX\). The real part \(R\) is resistance. The imaginary part \(X\) is reactance.

!!! mascot-definition "Sparky’s Definition — Reactance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Reactance \(X\) is the imaginary part of impedance, measured in ohms. It is the opposition to sinusoidal current that comes from storing energy in electric or magnetic fields and returning it, rather than turning it into heat.

The sign of \(X\) tells you which kind of storage wins:

- \(X > 0\) is **inductive**: voltage leads current.
- \(X < 0\) is **capacitive**: voltage lags current.
- \(X = 0\) means the terminals look purely resistive.

This book uses \(X_L = \omega L\) and \(X_C = 1/(\omega C)\) as **positive magnitudes**. The signs appear when you combine them, so the net reactance of a series circuit is

\[
X = X_L - X_C
\]

Why does reactance dissipate no average power? For an ideal element the voltage and current are 90° apart, say \(v = V_m\cos\omega t\) and \(i = I_m\sin\omega t\) for an inductor. The instantaneous power absorbed is

\[
p(t) = vi = V_mI_m\cos\omega t\,\sin\omega t = \frac{V_mI_m}{2}\sin 2\omega t
\]

It is positive for a quarter cycle while the component fills with energy, then negative for a quarter cycle while the energy goes back to the circuit. Over a full cycle the average is zero. The current is still real, though: it heats every resistance it passes through, including the wires and the source's internal resistance.

Reactance and resistance share the unit ohm, but you cannot add them directly. They describe voltages a quarter cycle apart, so 3 Ω of resistance in series with 4 Ω of reactance has a magnitude of 5 Ω, not 7 Ω. Reactance also belongs to a stated frequency. A label such as "this capacitor is 100 Ω" means nothing until you say at what \(f\). Capacitance and inductance are properties of the part; reactance is a property of the part **and** the signal.

#### Worked example: which element wins?

A 100 mH inductor is in series with a 10 µF capacitor. Find the net reactance at 100 Hz and at 300 Hz.

| Frequency \(f\) | \(X_L = 2\pi fL\) | \(X_C = 1/(2\pi fC)\) | Net \(X = X_L - X_C\) | Behavior |
|---|---|---|---|---|
| 100 Hz | 62.8 Ω | 159.2 Ω | −96.3 Ω | Capacitive |
| 159.2 Hz | 100 Ω | 100 Ω | 0 Ω | Resonant |
| 300 Hz | 188.5 Ω | 53.1 Ω | +135.4 Ω | Inductive |

The same two parts look like a capacitor at low frequency and like an inductor at high frequency. Between them is a frequency where the reactances cancel, which [Section 9.8](#98-resonance-in-ac-circuits) examines.

**Experiment to try:** drive one component from a signal generator, measure the RMS voltage across it and the RMS current through it, and compute \(X = V/I\) at several frequencies. An inductor's result should rise in proportion to \(f\), after you allow for its winding resistance. A capacitor's should fall in proportion to \(1/f\).


### Capacitive Reactance

A capacitor passes current only while its voltage is changing, \(i = C\,dv/dt\). Faster changes need more current for the same voltage swing. Differentiating a sinusoid in the phasor domain multiplies it by \(j\omega\), so

\[
\mathbf{I} = j\omega C\,\mathbf{V} \qquad\Rightarrow\qquad \mathbf{Z}_C = \frac{\mathbf{V}}{\mathbf{I}} = \frac{1}{j\omega C} = -jX_C
\]

!!! mascot-definition "Sparky’s Definition — Capacitive Reactance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Capacitive reactance \(X_C = 1/(\omega C) = 1/(2\pi fC)\) is the magnitude, in ohms, of the opposition an ideal capacitor offers to a sinusoidal current. The capacitor's impedance is \(-jX_C\), and its current leads its voltage by 90°.

Current leads because charge has to arrive **before** the voltage can build up. The current is largest when the voltage crosses zero and is changing fastest, and the current is zero when the voltage reaches its peak.

For a 1 µF capacitor, each tenfold increase in frequency divides the reactance by ten:

| Frequency | \(X_C\) of 1 µF | Peak current at 1 V peak |
|---|---|---|
| 0 Hz (DC) | Infinite (open circuit) | 0 |
| 60 Hz | 2653 Ω | 0.377 mA |
| 1 kHz | 159.2 Ω | 6.28 mA |
| 10 kHz | 15.9 Ω | 62.8 mA |
| 100 kHz | 1.59 Ω | 628 mA |

At very high frequency an ideal capacitor approaches a short circuit. Larger capacitance also lowers \(X_C\), because more charge must move for each volt of swing.

#### Worked example: choose a coupling capacitor

A capacitor in series with a 1 kΩ load blocks DC and passes audio. How much of the source voltage reaches the load at 20 Hz with 10 µF?

\[
X_C = \frac{1}{2\pi(20)(10\times10^{-6})} = 796\text{ Ω}
\]

The divider magnitude is

\[
\left\lvert\frac{\mathbf{V}_R}{\mathbf{V}_S}\right\rvert = \frac{R}{\sqrt{R^2 + X_C^2}} = \frac{1000}{\sqrt{1000^2 + 796^2}} = 0.782
\]

At 20 Hz you lose 22% of the amplitude. At 1 kHz, \(X_C\) is only 15.9 Ω and the fraction is 0.9999. To do better at the bottom of the range, increase \(C\). With 100 µF, \(X_C = 79.6\) Ω at 20 Hz and the fraction rises to 0.997. Notice that subtracting 796 Ω from a 1000 Ω divider would give the wrong answer; the two impedances are at right angles.

Reactances of capacitors combine in a way that follows from the formula. Two capacitors in series add their reactances, because the same current flows through both and their voltages are in phase with each other. That raises the total \(X_C\), which matches the smaller series capacitance you found in Chapter 5. In parallel, capacitances add, so the total reactance falls. For example, two 1 µF capacitors at 1 kHz give 318 Ω in series and 79.6 Ω in parallel.

A real capacitor also has a small series resistance (ESR) and series inductance. Above its self-resonant frequency it behaves like an inductor, so the table's high-frequency rows are ideal values. Stay within the voltage rating, which the **peak** voltage must not exceed, and observe polarity on electrolytic types.


### Inductive Reactance

An inductor opposes changes in current, \(v = L\,di/dt\). A faster-changing current induces a larger voltage. In phasor form,

\[
\mathbf{V} = j\omega L\,\mathbf{I} \qquad\Rightarrow\qquad \mathbf{Z}_L = j\omega L = jX_L
\]

!!! mascot-definition "Sparky’s Definition — Inductive Reactance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Inductive reactance \(X_L = \omega L = 2\pi fL\) is the magnitude, in ohms, of the opposition an ideal inductor offers to a sinusoidal current. The inductor's impedance is \(+jX_L\), and its current lags its voltage by 90°.

The voltage is largest when the current crosses zero, because that is when the current changes fastest. A memory aid for both elements is **ELI the ICE man**: in an inductor (L), voltage \(E\) comes before current \(I\); in a capacitor (C), current comes before voltage.

| Frequency | \(X_L\) of 10 mH | Peak current at 1 V peak |
|---|---|---|
| 0 Hz (DC) | 0 Ω (short circuit) | Set only by winding and source resistance |
| 60 Hz | 3.77 Ω | 265 mA |
| 1 kHz | 62.8 Ω | 15.9 mA |
| 10 kHz | 628 Ω | 1.59 mA |
| 100 kHz | 6283 Ω | 0.159 mA |

Inductors and capacitors are mirror images:

| Property | Inductor | Capacitor |
|----------|----------|-----------|
| Reactance | \(X_L = \omega L\), rises with \(f\) | \(X_C = 1/(\omega C)\), falls with \(f\) |
| At DC in steady state | Short circuit | Open circuit |
| At very high frequency | Open circuit | Short circuit |
| Typical job | Block high frequencies (choke) | Block DC, bypass high frequencies |

#### Worked example: a coil on AC and on DC

A coil has \(L = 50\) mH and winding resistance \(R = 20\) Ω. Compare its current on 12 V RMS at 60 Hz with its current on 12 V DC.

On AC the reactance is \(X_L = 2\pi(60)(0.050) = 18.85\) Ω, so

\[
\mathbf{Z} = 20 + j18.85 = 27.48\angle 43.3^\circ\text{ Ω}
\]

\[
I_{rms} = \frac{12}{27.48} = 0.437\text{ A}
\]

On DC there is no reactance, and the current is \(12/20 = 0.60\) A. A coil designed for AC use can therefore overheat on DC of the same voltage.

You can also run this backwards to measure an unknown inductor: measure \(R\) with an ohmmeter, measure \(\lvert\mathbf{Z}\rvert = V/I\) on AC, then compute \(L = \sqrt{\lvert\mathbf{Z}\rvert^2 - R^2}/(2\pi f)\).

Real inductors lose ideal behavior when the core saturates at high current and when the capacitance between turns causes self-resonance at high frequency.

!!! danger "Interrupting inductor current causes a high-voltage spike"
    Opening a switch in series with a coil forces the current to change very quickly, and \(v = L\,di/dt\) can reach hundreds of volts. This can cause a shock, arcing or a destroyed transistor. Use a flyback diode or another suppression network on switched coils. Phasor analysis describes only the sinusoidal steady state, so it does not predict this spike.

#### Diagram: Reactance vs Frequency

<div class="microsim-frame">
<iframe src="/circuits/sims/reactance-frequency/main.html" width="100%" height="450px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Reactance vs Frequency</summary>
Type: microsim

Bloom Level: Analyze (L4)
Bloom Verb: examine

Learning Objective: Students will examine how inductive and capacitive reactance vary with frequency and identify the crossover point where they are equal.

Visual elements:

- Log-log plot of reactance vs frequency
- X_L curve (positive, increasing) in red
- X_C curve (positive magnitude, decreasing) in blue
- Crossover point where X_L = X_C marked (resonant frequency)
- Current frequency marker (vertical line)
- Display showing X_L and X_C at current frequency

Interactive controls:

- Slider: Inductance L (0.1mH to 100mH, log scale)
- Slider: Capacitance C (0.1nF to 100μF, log scale)
- Slider: Frequency f (1Hz to 1MHz, log scale)
- Toggle: Linear vs Log scale
- Display: f₀ = 1/(2π√LC) resonant frequency

Annotations:

- "X_L = ωL = 2πfL" on inductor curve
- "X_C = 1/(ωC) = 1/(2πfC)" on capacitor curve
- "Resonance: X_L = X_C" at crossover

Default parameters:

- L = 10mH
- C = 1μF
- f₀ ≈ 1592 Hz

Canvas layout:

- Plot area: 600 × 350 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="complex-impedance-and-the-impedance-triangle"></a>

## 9.4 Complex Impedance and the Impedance Triangle

A real circuit mixes resistance with reactance, so its impedance has both a real and an imaginary part.

!!! mascot-definition "Sparky’s Definition — Complex Impedance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Complex impedance is impedance written as a complex quantity, \(\mathbf{Z} = R + jX = \lvert\mathbf{Z}\rvert\angle\theta\), in which \(R\) is the resistance, \(X\) is the reactance, \(\lvert\mathbf{Z}\rvert\) is the magnitude in ohms and \(\theta\) is the angle by which voltage leads current.

The two forms are linked by

\[
\lvert\mathbf{Z}\rvert = \sqrt{R^2 + X^2}, \qquad \theta = \text{atan2}(X, R)
\]

\[
R = \lvert\mathbf{Z}\rvert\cos\theta, \qquad X = \lvert\mathbf{Z}\rvert\sin\theta
\]

For a network of passive R, L and C parts, \(R\) is never negative, so \(\theta\) lies between −90° and +90°.

### Doing the arithmetic

| Operation | Best form | Rule |
|-----------|-----------|------|
| Add or subtract | Rectangular | Combine real parts and imaginary parts separately |
| Multiply | Polar | Multiply magnitudes, add angles |
| Divide | Polar | Divide magnitudes, subtract angles |
| Reciprocal | Polar | \(1/(\lvert\mathbf{Z}\rvert\angle\theta) = (1/\lvert\mathbf{Z}\rvert)\angle -\theta\) |

Remember that \(j^2 = -1\), so \(1/j = -j\). To divide in rectangular form, multiply top and bottom by the complex conjugate of the denominator.

### Worked example: a parallel RC combination

A 1 kΩ resistor is in parallel with a 159.15 nF capacitor at 1 kHz. Find the impedance and an equivalent series circuit.

The capacitor has \(X_C = 1/(2\pi \times 1000 \times 159.15\times10^{-9}) = 1000\) Ω. Then

\[
\begin{aligned}
\mathbf{Z} &= \frac{(1000)(-j1000)}{1000 - j1000} \\
&= \frac{1{,}000{,}000\angle -90^\circ}{1414\angle -45^\circ} \\
&= 707\angle -45^\circ\text{ Ω} = 500 - j500\text{ Ω}
\end{aligned}
\]

The parallel pair behaves, **at this frequency only**, like 500 Ω of resistance in series with 500 Ω of capacitive reactance:

```text
  Parallel circuit              Series equivalent at 1 kHz

  o──┬──────────┐               o───[ 500 Ω ]───┐
     │          │                               │
  [1 kΩ]     [-j1000 Ω]                    [-j500 Ω]
     │          │                               │
  o──┴──────────┘               o───────────────┘
```

The equivalent resistance is not 1 kΩ, even though the only resistor is 1 kΩ. Change the frequency and both parts of the equivalent change. Check the limits: near DC the capacitor is open and \(\mathbf{Z} \to 1000\) Ω; at very high frequency it is a short and \(\mathbf{Z} \to 0\).

| Frequency | \(X_C\) | \(\mathbf{Z}\) of the parallel pair |
|---|---|---|
| 100 Hz | 10 kΩ | \(995\angle -5.7^\circ\) Ω |
| 1 kHz | 1 kΩ | \(707\angle -45^\circ\) Ω |
| 10 kHz | 100 Ω | \(99.5\angle -84.3^\circ\) Ω |

The same circuit is nearly a resistor at one end of the range and nearly a capacitor at the other. That change is what makes RC networks useful as filters.

When you report a complex impedance, give the frequency with it, and state which form you mean. "707 Ω at −45°, 1 kHz" and "500 − j500 Ω at 1 kHz" are the same statement. "707 Ω" alone omits the phase, and you cannot use it to add this network to another one.

### The impedance triangle

The **impedance triangle** is a right triangle with \(R\) as the horizontal leg, \(X\) as the vertical leg and \(\lvert\mathbf{Z}\rvert\) as the hypotenuse. The angle between \(R\) and the hypotenuse is \(\theta\). Draw \(X\) upward for inductive circuits and downward for capacitive ones.

```text
                    ╱│
            |Z|   ╱  │
                ╱    │ X (reactance)
              ╱      │
            ╱ θ      │
          ╱──────────┘
            R (resistance)
```

Multiply every side by the series current \(I\) and you get the **voltage triangle**, with sides \(V_R\), \(V_X\) and \(V_S\).

| Condition | Angle | Circuit behavior |
|-----------|-------|------------------|
| \(X = 0\) | \(\theta = 0^\circ\) | Purely resistive |
| \(X > 0\) | \(\theta > 0^\circ\) | Inductive: current lags voltage |
| \(X < 0\) | \(\theta < 0^\circ\) | Capacitive: current leads voltage |
| \(R = 0\) | \(\theta = \pm 90^\circ\) | Purely reactive |

For a series RL circuit with \(R = 30\) Ω and \(X_L = 40\) Ω, the impedance is \(30 + j40 = 50\angle 53.13^\circ\) Ω. A 10 V peak source drives 0.2 A peak, which lags by 53.13°.

#### Diagram: Impedance Triangle Explorer

<div class="microsim-frame">
<iframe src="/circuits/sims/impedance-triangle/main.html" width="100%" height="500px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Impedance Triangle Explorer</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: calculate

Learning Objective: Students will calculate impedance magnitude and phase angle from resistance and reactance using the impedance triangle.

Visual elements:

- Impedance triangle with R on horizontal, X on vertical, |Z| as hypotenuse
- Phase angle θ marked with arc
- Labels showing R, X, |Z|, and θ values
- Color coding: R (blue), X (red for inductive, green for capacitive), |Z| (purple)
- Phasor diagram showing V and I relationship

Interactive controls:

- Slider: Resistance R (0 to 100Ω)
- Slider: Reactance X (-100 to +100Ω)
- Toggle: Show as R-L or R-C circuit
- Display: Z in rectangular and polar form
- Display: Phase relationship (leads/lags)

Calculations displayed:

- |Z| = √(R² + X²) with values
- θ = tan⁻¹(X/R) with values
- Power factor = cos(θ)

Visual feedback:

- Triangle updates in real-time
- Positive X shows above horizontal (inductive)
- Negative X shows below horizontal (capacitive)

Default parameters:

- R = 30Ω
- X = 40Ω (inductive)
- |Z| = 50Ω, θ = 53.13°

Canvas layout:

- Triangle/phasor area: 450 × 350 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="admittance-and-susceptance"></a>

## 9.5 Admittance and Susceptance

**Admittance** \(\mathbf{Y}\) is the reciprocal of impedance, the ratio of current phasor to voltage phasor. It measures how easily sinusoidal current flows, in siemens (S), formerly called mhos (℧).

\[
\mathbf{Y} = \frac{1}{\mathbf{Z}} = \frac{\mathbf{I}}{\mathbf{V}} = G + jB
\]

The real part \(G\) is **conductance**. **Susceptance** \(B\) is the imaginary part of admittance, also in siemens. For single ideal elements, a capacitor has \(B_C = +\omega C\) and an inductor has \(B_L = -1/(\omega L)\). The signs are the opposite of those for reactance.

| Quantity | Symbol | Unit | Definition |
|----------|--------|------|------------|
| Impedance | \(\mathbf{Z}\) | Ω | \(R + jX\) |
| Resistance, reactance | \(R\), \(X\) | Ω | Real and imaginary parts of \(\mathbf{Z}\) |
| Admittance | \(\mathbf{Y}\) | S | \(G + jB\) |
| Conductance, susceptance | \(G\), \(B\) | S | Real and imaginary parts of \(\mathbf{Y}\) |

Multiplying by the complex conjugate converts one to the other:

\[
\mathbf{Y} = \frac{1}{R + jX} = \frac{R - jX}{R^2 + X^2}, \qquad G = \frac{R}{R^2 + X^2}, \qquad B = \frac{-X}{R^2 + X^2}
\]

For \(\mathbf{Z} = 30 + j40\) Ω this gives \(\mathbf{Y} = 0.012 - j0.016\) S. Use admittance for parallel branches, because parallel admittances simply add: the 1 kΩ and \(-j1000\) Ω pair in Section 9.4 is \(\mathbf{Y} = 1 + j1\) mS.

!!! mascot-warning "Common Mistake: Taking Reciprocals One Part at a Time"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    When \(X \neq 0\), \(G\) is **not** \(1/R\) and \(B\) is **not** \(1/X\). For \(30 + j40\) Ω, \(1/R\) would give 0.0333 S instead of 0.012 S. Take the reciprocal of the whole complex impedance, then separate the real and imaginary parts.

<a id="ac-resistance-and-power-factor"></a>

## 9.6 AC Resistance and Power Factor

**AC resistance**, or effective resistance, is the resistance that accounts for all the power a component actually dissipates at a given frequency: \(R_{ac} = P/I_{rms}^2\). It is often larger than the DC resistance you read on an ohmmeter because of:

- **Skin effect:** high-frequency current crowds toward the surface of a conductor, leaving less copper in use.
- **Proximity effect:** fields from neighboring conductors crowd the current further, especially in tightly wound coils.
- **Core losses:** a magnetic core in an inductor or transformer heats as its magnetization reverses.

In copper, the current mostly flows within a skin depth of about 8.4 mm at 60 Hz but only about 65 µm at 1 MHz. A thick wire that is fine for mains frequency wastes most of its cross-section at radio frequency. Designers use thin-walled tubing or litz wire, made of many insulated strands.

The **power factor** is the fraction of the apparent power that becomes real power:

\[
\text{Power factor} = \cos\theta = \frac{R}{\lvert\mathbf{Z}\rvert}
\]

| Power factor | \(\theta\) | Load |
|--------------|------------|------|
| 1.0 | 0° | Purely resistive |
| 0.8 lagging | +36.87° | Inductive |
| 0.8 leading | −36.87° | Capacitive |
| 0 | ±90° | Purely reactive |

"Lagging" and "leading" describe the current. [Chapter 10](../10-ac-power-analysis/index.md) develops AC power in detail.

<a id="phasor-domain-analysis-the-method"></a>

## 9.7 Phasor Domain Analysis: The Method

**AC circuit analysis** can now be done with the tools you already know from DC.

!!! mascot-definition "Sparky’s Definition — AC Circuit Analysis"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    AC circuit analysis is finding the voltages, currents and related quantities in a circuit driven by alternating sources. For a linear circuit in sinusoidal steady state, it is done by representing sources as phasors and components as impedances, then applying circuit laws with complex arithmetic.

The **phasor domain**, also called the frequency domain, is this algebraic description in which each sinusoid is a phasor and time no longer appears. Calculus turns into multiplication:

| Time domain | Phasor domain |
|-------------|---------------|
| \(v(t) = V_m\cos(\omega t + \phi)\) | \(\mathbf{V} = V_m\angle\phi\) |
| \(dv/dt\) | \(j\omega\mathbf{V}\) |
| \(\int v\,dt\) (steady-state part) | \(\mathbf{V}/(j\omega)\) |
| Differential equation | Algebraic equation |

Follow three steps:

1. **Transform.** Write each source as a phasor with a consistent reference (cosine, peak or RMS). Replace R, L and C with \(R\), \(j\omega L\) and \(1/(j\omega C)\) at the source frequency. Mark polarities and current directions.
2. **Solve.** Use Ohm's law, KVL, KCL, series and parallel reduction, dividers, nodal or mesh analysis, and Thevenin or Norton equivalents, all with complex numbers.
3. **Transform back.** Turn \(V_m\angle\phi\) into \(V_m\cos(\omega t + \phi)\).

The method needs a **linear** circuit, **sinusoidal** sources and **steady state**. It says nothing about the switch-on transient of [Chapter 6](../06-transient-analysis-rc-rl/index.md). If sources have different frequencies, solve one frequency at a time and add the results in the time domain by superposition. Never add their phasors.


### Worked example: series RLC analysis

Find the steady-state current when \(v_s(t) = 100\cos(1000t)\) V drives \(R = 10\) Ω, \(L = 20\) mH and \(C = 50\) µF in series.

The impedances at \(\omega = 1000\) rad/s are

\[
\mathbf{Z}_R = 10\text{ Ω}, \qquad \mathbf{Z}_L = j(1000)(0.020) = j20\text{ Ω}, \qquad \mathbf{Z}_C = \frac{1}{j(1000)(50\times10^{-6})} = -j20\text{ Ω}
\]

The total is \(10 + j20 - j20 = 10\) Ω, so

\[
\mathbf{I} = \frac{100\angle 0^\circ}{10} = 10\angle 0^\circ\text{ A}, \qquad i(t) = 10\cos(1000t)\text{ A}
\]

The reactances cancel: this is resonance. The current is in phase with the source and limited only by resistance. The element voltages are \(\mathbf{V}_R = 100\angle 0^\circ\) V, \(\mathbf{V}_L = 200\angle 90^\circ\) V and \(\mathbf{V}_C = 200\angle -90^\circ\) V. The last two are twice the source, and they cancel in KVL.

### Worked example: a series-parallel circuit

A 10 V peak source at \(\omega = 1000\) rad/s feeds \(R_1 = 100\) Ω in series with a parallel pair, \(R_2 = 200\) Ω and \(C = 5\) µF.

```text
      ┌───[ R1 = 100 Ω ]───┬──────────┐  node A (+)
      │                    │          │
  (~) 10∠0° V        [R2 = 200 Ω]  [-j200 Ω]
      │                    │          │
      └────────────────────┴──────────┘  reference (−)
```

**Combine the parallel pair.**

\[
\mathbf{Z}_p = \frac{(200)(-j200)}{200 - j200} = 100 - j100 = 141.4\angle -45^\circ\text{ Ω}
\]

**Find the source current.**

\[
\mathbf{I} = \frac{10\angle 0^\circ}{200 - j100} = \frac{10\angle 0^\circ}{223.6\angle -26.57^\circ} = 44.72\angle 26.57^\circ\text{ mA}
\]

**Find the node voltage and branch currents.**

\[
\mathbf{V}_A = \mathbf{I}\mathbf{Z}_p = 6.325\angle -18.43^\circ\text{ V}
\]

\[
\mathbf{I}_{R2} = \frac{\mathbf{V}_A}{200} = 31.62\angle -18.43^\circ\text{ mA}, \qquad \mathbf{I}_C = \frac{\mathbf{V}_A}{-j200} = 31.62\angle 71.57^\circ\text{ mA}
\]

**Check.** The branch currents are 90° apart, so their sum has magnitude \(\sqrt{2}\times 31.62 = 44.72\) mA at \(26.57^\circ\), matching KCL. The drop across \(R_1\) is \(4.472\angle 26.57^\circ\) V, and adding it to \(\mathbf{V}_A\) returns \(10\angle 0^\circ\) V, matching KVL. In time form, \(v_A(t) = 6.325\cos(1000t - 18.43^\circ)\) V.

**Cross-check with Thevenin.** Remove the capacitor. The open-circuit voltage is \(10 \times 200/300 = 6.667\) V and the Thevenin resistance is \(100 \parallel 200 = 66.67\) Ω. Reconnecting the capacitor,

\[
\mathbf{V}_A = 6.667\angle 0^\circ \times \frac{-j200}{66.67 - j200} = 6.325\angle -18.43^\circ\text{ V}
\]

#### Diagram: Phasor Domain Circuit Solver

<div class="microsim-frame">
<iframe src="/circuits/sims/phasor-circuit-solver/main.html" width="100%" height="550px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Phasor Domain Circuit Solver</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: solve

Learning Objective: Students will solve for current and voltage in series RLC circuits using phasor domain analysis.

Visual elements:

- Circuit schematic showing series RLC with AC source
- Impedance calculation panel showing Z_R, Z_L, Z_C, Z_total
- Phasor diagram showing V_s, V_R, V_L, V_C, I
- KVL verification: V_s = V_R + V_L + V_C shown graphically
- Time-domain waveform showing voltage and current

Step-through mode:

- Step 1: "Transform source to phasor"
- Step 2: "Calculate component impedances"
- Step 3: "Sum impedances for Z_total"
- Step 4: "Calculate current phasor I = V/Z"
- Step 5: "Calculate component voltage phasors"
- Step 6: "Transform back to time domain"

Interactive controls:

- Slider: Frequency f or ω
- Slider: R (1 to 100Ω)
- Slider: L (1mH to 100mH)
- Slider: C (0.1μF to 100μF)
- Source voltage amplitude (fixed or adjustable)
- Button: Step through / Auto-solve

Displays:

- Z_total in rectangular and polar form
- I in polar form and time domain
- V_R, V_L, V_C phasors
- Resonant frequency indicator

Default parameters:

- f = 1000/(2π) ≈ 159 Hz (ω = 1000 rad/s)
- R = 10Ω, L = 20mH, C = 50μF
- At resonance, X_L = X_C = 20Ω

Canvas layout:

- Circuit diagram: 250 × 400 pixels (left)
- Phasor diagram: 350 × 400 pixels (right)
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="resonance-in-ac-circuits"></a>

## 9.8 Resonance in AC Circuits

!!! mascot-definition "Sparky’s Definition — Resonance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Resonance is the condition in which the inductive and capacitive effects in a circuit cancel, so that its terminals look purely resistive. In the ideal series or parallel RLC circuit this happens when \(X_L = X_C\).

Setting \(\omega L = 1/(\omega C)\) gives the resonant angular frequency \(\omega_0\) in rad/s and the resonant frequency \(f_0\) in hertz:

\[
\omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}
\]

Physically, energy swings back and forth between the capacitor's electric field and the inductor's magnetic field. At \(f_0\) the two exchange exactly what each other needs, so the source only has to replace what the resistance turns into heat. Resistance does not appear in the formula for these two ideal topologies. In practical networks where loss sits inside one branch, the resonant frequency shifts somewhat.

You can find resonance on the bench by sweeping a signal generator while watching the source current and voltage on two oscilloscope channels (measure current as the voltage across a small series resistor). At \(f_0\) the two traces line up. Below \(f_0\) a series RLC circuit is capacitive and the current leads; above it the circuit is inductive and the current lags.

### Worked example: a radio tuning circuit

What is the resonant frequency of \(L = 100\) µH with \(C = 253\) pF?

\[
f_0 = \frac{1}{2\pi\sqrt{(100\times10^{-6})(253\times10^{-12})}} = 1.00\times10^{6}\text{ Hz} = 1.00\text{ MHz}
\]

At that frequency each reactance is \(2\pi f_0 L = 629\) Ω. Because \(f_0 \propto 1/\sqrt{C}\), you must make the capacitor four times smaller, about 63 pF, to tune to 2 MHz.


### Series Resonance

**Series resonance** is resonance in a series RLC circuit. There \(\mathbf{Z} = R\), the minimum impedance, so the current reaches its maximum \(V_s/R\) and is in phase with the source. The **quality factor** \(Q\) compares reactance with resistance:

\[
Q = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 CR} = \frac{1}{R}\sqrt{\frac{L}{C}}
\]

The voltages across L and C are each \(Q\) times the source voltage and 180° apart, so they cancel as a pair. With \(Q = 100\) and a 2 V source, each reaches 200 V.

!!! danger "Series resonance can produce dangerous voltages"
    A small source can put a large voltage across the inductor and capacitor of a high-Q circuit. Check component voltage ratings against \(Q\) times the source peak, and do not touch the junction between L and C while the circuit is powered.


### Parallel Resonance

**Parallel resonance** is resonance in a parallel circuit, often called a **tank**. In the ideal parallel RLC circuit the inductive and capacitive susceptances cancel, leaving \(\mathbf{Y} = 1/R\). The impedance is then **maximum** and the source current **minimum**, while a large current circulates between L and C. Here \(Q = R/(\omega_0 L)\), so a **larger** parallel resistance gives a higher Q.

With \(R = 10\) kΩ, \(L = 10\) mH, \(C = 1\) µF and 10 V peak applied, \(f_0 = 1592\) Hz, both reactances are 100 Ω and \(Q = 100\). The source supplies only 1 mA, yet 100 mA circulates in each reactive branch. A real coil's winding resistance limits how high the impedance at resonance can rise.

| Property | Series resonance | Parallel resonance |
|----------|------------------|--------------------|
| Impedance at \(f_0\) | Minimum (\(= R\)) | Maximum (\(= R\) in ideal parallel RLC) |
| Source current at \(f_0\) | Maximum | Minimum |
| Magnified quantity | L and C voltage | L and C current |
| Quality factor | \(Q = \omega_0 L/R\) | \(Q = R/(\omega_0 L)\) |

Whether either one passes or rejects a frequency depends on **where you take the output**. A series RLC with output across R is a band-pass filter. A series LC branch connected across the signal path shorts out \(f_0\) and acts as a notch. A parallel LC placed in series with the signal path blocks \(f_0\).

#### Diagram: Series vs Parallel Resonance

<div class="microsim-frame">
<iframe src="/circuits/sims/resonance-comparison/main.html" width="100%" height="500px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Series vs Parallel Resonance</summary>
Type: microsim

Bloom Level: Analyze (L4)
Bloom Verb: compare

Learning Objective: Students will compare series and parallel resonance by observing impedance and current behavior as frequency sweeps through resonance.

Visual elements:

- Split display: Series RLC (left) and Parallel RLC (right)
- Top plots: |Z| vs frequency for each configuration
- Bottom plots: |I| vs frequency for each configuration
- Resonant frequency marked on all plots
- Current frequency marker (sweepable)
- Energy flow animations showing circulating current at resonance

Interactive controls:

- Slider: Frequency sweep (0.1× to 10× f₀)
- Slider: Q factor (affects bandwidth)
- Button: Auto-sweep animation
- Toggle: Show series only / parallel only / both
- Display: Current impedance and current values

Annotations:

- Series at f₀: "Z minimum, I maximum"
- Parallel at f₀: "Z maximum, I minimum"
- "Same resonant frequency!"

Default parameters:

- L = 10mH, C = 1μF
- f₀ ≈ 1592 Hz
- Q = 10 (for visible bandwidth)

Canvas layout:

- Dual configuration display: 600 × 400 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="bandwidth-selectivity-passband-and-stopband"></a>

## 9.9 Bandwidth, Selectivity, Passband, and Stopband

A resonant circuit does not respond to one frequency only. It responds strongly to a band around \(f_0\) and weakly far from it. Take the output of a series RLC circuit across R and define the response \(\mathbf{H} = \mathbf{V}_R/\mathbf{V}_S\):

\[
\mathbf{H} = \frac{R}{R + j\left(\omega L - \dfrac{1}{\omega C}\right)}
\]

At \(f_0\) the magnitude \(\lvert\mathbf{H}\rvert\) is 1. In decibels (dB) it is \(20\log_{10}\lvert\mathbf{H}\rvert\), so the peak is 0 dB.

### Bandwidth

!!! mascot-definition "Sparky’s Definition — Bandwidth"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Bandwidth (BW) is the width, in hertz, of the range of frequencies over which a circuit responds effectively. For a band-pass response it is \(f_2 - f_1\), the distance between the two cutoff frequencies where the magnitude falls to \(1/\sqrt{2} = 0.707\) of its peak.

Those points are called **−3 dB** or **half-power** frequencies: with the voltage across R at 0.707 of its peak, the power in R is half its peak value. They occur where the net reactance equals \(\pm R\). For the series RLC circuit,

\[
\text{BW} = f_2 - f_1 = \frac{f_0}{Q} = \frac{R}{2\pi L}
\]

\[
f_{1,2} = f_0\left(\sqrt{1 + \frac{1}{4Q^2}} \mp \frac{1}{2Q}\right) \approx f_0 \mp \frac{\text{BW}}{2}
\]

The approximation is good when \(Q\) is about 10 or more.

Bandwidth is measured in hertz, so compare it with \(f_0\) before judging a circuit narrow or wide. A 10 kHz bandwidth is 10% of a 100 kHz center frequency but only 0.01% of a 100 MHz one. To measure it, set the source to \(f_0\), note the output amplitude, then lower and raise the frequency until the output falls to 0.707 of that value. Keep the source amplitude constant while you sweep.

#### Worked example: find the band

A series circuit has \(L = 10\) mH, \(C = 1\) µF and \(R = 10\) Ω. Then \(f_0 = 1592\) Hz and \(Q = \sqrt{L/C}/R = 100/10 = 10\), so BW \(= 1592/10 = 159\) Hz. The exact cutoffs are \(f_1 = 1514\) Hz and \(f_2 = 1673\) Hz. The approximation \(f_0 \pm \text{BW}/2\) gives 1512 Hz and 1671 Hz. Doubling \(R\) halves \(Q\) and doubles the bandwidth without moving \(f_0\).

### Selectivity

**Selectivity** is the ability of a circuit to separate a wanted frequency from unwanted frequencies nearby. For a resonant circuit it rises with \(Q\): a higher Q gives a narrower band and a sharper peak.

| \(Q\) | Bandwidth as a fraction of \(f_0\) | \(\lvert\mathbf{H}\rvert\) at \(2f_0\) |
|---|---|---|
| 1 | 100% | 0.55 |
| 10 | 10% | 0.067 |
| 100 | 1% | 0.0067 |

A receiver choosing between stations 10 kHz apart near 1 MHz needs a bandwidth of roughly 10 kHz, so \(Q\) near 100. Too much selectivity is also a fault: a band narrower than the signal cuts off part of the information it carries.

### Passband

!!! mascot-definition "Sparky’s Definition — Passband"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The passband is the range of frequencies that a circuit transmits with little attenuation. The usual boundary is the −3 dB point, so in a resonant band-pass circuit the passband runs from \(f_1\) to \(f_2\) and its width equals the bandwidth.

"Passes" does not mean "unchanged." At the edges of the passband the amplitude is already down to 70.7% and the phase has shifted by 45°. In the example, the output leads the source by 45° at \(f_1\), is in phase at \(f_0\), and lags by 45° at \(f_2\).

The passband is a region on the frequency axis, and bandwidth is its width. "1514 Hz to 1673 Hz" names a passband; "159 Hz" is its bandwidth. Two filters can share a bandwidth and pass completely different signals if their center frequencies differ.

#### Worked example: two signals in the passband

The 10 Ω circuit above has a passband from 1514 Hz to 1673 Hz. Apply 2 V peak at 1592 Hz: the output is essentially 2 V. Apply 2 V peak at 1500 Hz: \(\lvert\mathbf{H}\rvert = 0.645\), so the output is 1.29 V. That is just outside the passband. Other filter types place the passband differently: a low-pass circuit passes from DC up to its cutoff, and a high-pass circuit passes everything above its cutoff (in the ideal model).

### Stopband

!!! mascot-definition "Sparky’s Definition — Stopband"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The stopband is a range of frequencies that a circuit attenuates strongly, by at least an amount that the design specifies, such as 20 dB or 40 dB below the passband.

A real filter does not switch abruptly from passing to stopping. Between the two lies the **transition band**. A band-pass filter has two stopbands, one below the passband and one above it.

State the attenuation whenever you name a stopband. "The stopband starts at 2569 Hz" is true only for the 20 dB requirement. A stricter 40 dB requirement (\(\lvert\mathbf{H}\rvert \le 0.01\)) pushes the edges much farther out, to about 158 Hz and 16.1 kHz. A higher Q, or a circuit with more reactive elements, narrows the transition band.

#### Worked example: where does the stopband begin?

Require at least 20 dB of attenuation (\(\lvert\mathbf{H}\rvert \le 0.1\)) in the same circuit. The boundary satisfies \(Q\,\lvert f/f_0 - f_0/f\rvert = \sqrt{99}\), which gives 986 Hz and 2569 Hz.

| Frequency | \(\lvert\mathbf{H}\rvert\) | Level | Region |
|---|---|---|---|
| 500 Hz | 0.035 | −29.2 dB | Lower stopband |
| 986 Hz | 0.100 | −20 dB | Stopband edge |
| 1514 Hz | 0.707 | −3 dB | Passband edge |
| 1592 Hz | 1.000 | 0 dB | Passband center |
| 1673 Hz | 0.707 | −3 dB | Passband edge |
| 2569 Hz | 0.100 | −20 dB | Stopband edge |
| 5000 Hz | 0.035 | −29.0 dB | Upper stopband |

[Chapter 11](../11-frequency-response-bode/index.md) plots responses like this as Bode diagrams.

#### Diagram: Bandwidth and Selectivity

<div class="microsim-frame">
<iframe src="/circuits/sims/bandwidth-selectivity/main.html" width="100%" height="450px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Bandwidth and Selectivity</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: explain

Learning Objective: Students will explain how Q factor affects bandwidth and selectivity by observing frequency response curves at different Q values.

Visual elements:

- Frequency response plot showing |H(f)| vs frequency
- Multiple curves for different Q values displayed simultaneously
- -3dB line (0.707) marked horizontally
- Bandwidth markers showing f₁ and f₂ for selected curve
- Passband region shaded
- Stopband regions indicated

Interactive controls:

- Slider: Q factor (1 to 100)
- Slider: Resonant frequency f₀
- Toggle: Show multiple Q curves (5, 10, 20, 50) simultaneously
- Toggle: Linear vs dB scale
- Display: Calculated bandwidth BW = f₀/Q

Annotations:

- "Higher Q = narrower bandwidth"
- "Better selectivity = sharper peak"
- Passband and stopband labels

Default parameters:

- Q = 10
- f₀ = 1000 Hz
- BW = 100 Hz

Canvas layout:

- Plot area: 600 × 350 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="component-impedances-summary"></a>

## 9.10 Component Impedances Summary

<div class="equation-reference" markdown>

| Component | Time domain | Impedance | Admittance |
|-----------|-------------|-----------|------------|
| Resistor | \(v = iR\) | \(R\) | \(1/R\) |
| Capacitor | \(i = C\,dv/dt\) | \(1/(j\omega C)\) | \(j\omega C\) |
| Inductor | \(v = L\,di/dt\) | \(j\omega L\) | \(1/(j\omega L)\) |

</div>

For two impedances in parallel, and for the voltage and current dividers,

\[
\mathbf{Z}_{parallel} = \frac{\mathbf{Z}_1\mathbf{Z}_2}{\mathbf{Z}_1 + \mathbf{Z}_2}
\]

\[
\mathbf{V}_1 = \mathbf{V}_s\frac{\mathbf{Z}_1}{\mathbf{Z}_1 + \mathbf{Z}_2}, \qquad \mathbf{I}_1 = \mathbf{I}_s\frac{\mathbf{Z}_2}{\mathbf{Z}_1 + \mathbf{Z}_2}
\]

The voltage divider applies to two series elements carrying the same current. The current divider applies to two parallel branches, and uses the **other** branch impedance in the numerator.

<a id="summary"></a>

## 9.11 Recap

- A phasor records the magnitude and phase of a sinusoid; the frequency is tracked separately.
- Add same-frequency sinusoids as complex numbers, not as magnitudes.
- Impedance \(\mathbf{Z} = \mathbf{V}/\mathbf{I} = R + jX\) extends Ohm's law to AC.
- \(X_L = \omega L\) rises with frequency and \(X_C = 1/(\omega C)\) falls.
- Admittance \(\mathbf{Y} = 1/\mathbf{Z} = G + jB\) simplifies parallel circuits.
- DC analysis methods work in the phasor domain for linear circuits in sinusoidal steady state.
- Reactances cancel at \(f_0 = 1/(2\pi\sqrt{LC})\): series RLC has minimum impedance and parallel RLC maximum.
- Higher \(Q\) means a narrower bandwidth and greater selectivity.

<a id="self-check-questions"></a>

## 9.12 Self-Check Questions

??? question "1. v(t) = 20 cos(500t + 30°) V is applied to a series RL circuit with R = 40 Ω and L = 60 mH. Find the impedance, current phasor and time-domain current."
    The reactance is \(X_L = (500)(0.060) = 30\) Ω, so

    \[
    \mathbf{Z} = 40 + j30 = 50\angle 36.87^\circ\text{ Ω}
    \]

    \[
    \mathbf{I} = \frac{20\angle 30^\circ}{50\angle 36.87^\circ} = 0.4\angle -6.87^\circ\text{ A}
    \]

    \[
    i(t) = 0.4\cos(500t - 6.87^\circ)\text{ A}
    \]

    The current lags the voltage by 36.87° because the circuit is inductive.

??? question "2. At what frequency does a 100 mH inductor have the same reactance magnitude as a 10 µF capacitor?"
    Set \(X_L = X_C\):

    \[
    \omega^2 = \frac{1}{LC} = \frac{1}{(0.1)(10\times10^{-6})} = 10^6, \qquad \omega = 1000\text{ rad/s}
    \]

    \[
    f = \frac{1000}{2\pi} = 159.2\text{ Hz}
    \]

    Both reactances are then 100 Ω. This is the resonant frequency of the pair.

??? question "3. A series RLC circuit has R = 20 Ω and Q = 50 at a resonant frequency of 10 kHz. What are L and C?"
    From \(Q = X_L/R\), the reactance at resonance is \(X_L = (50)(20) = 1000\) Ω, and \(\omega_0 = 2\pi(10{,}000) = 62{,}832\) rad/s.

    \[
    L = \frac{1000}{62{,}832} = 15.92\text{ mH}
    \]

    \[
    C = \frac{1}{(62{,}832)(1000)} = 15.92\text{ nF}
    \]

??? question "4. What are the bandwidth and cutoff frequencies of the circuit in Question 3?"
    \[
    \text{BW} = \frac{10{,}000}{50} = 200\text{ Hz}
    \]

    Because Q is high, \(f_1 \approx 9900\) Hz and \(f_2 \approx 10{,}100\) Hz. Signals outside this narrow band are attenuated by more than 3 dB.

??? question "5. A series circuit has 6 V peak across a resistor and 8 V peak across an inductor. What is the source peak voltage, and by what angle does the current lag it?"
    The two voltages are 90° apart, so

    \[
    V_S = \sqrt{6^2 + 8^2} = 10\text{ V}, \qquad \theta = \tan^{-1}(8/6) = 53.13^\circ
    \]

    Adding 6 V and 8 V to get 14 V ignores the phase difference.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (21)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Phasor | 267 |
| Phasor Diagram | 2 |
| Phasor Addition | 1 |
| Impedance | 518 |
| Reactance | 1,059 |
| Capacitive Reactance | 1,087 |
| Inductive Reactance | 1,087 |
| Admittance | 2 |
| Susceptance | 1 |
| AC Resistance | 3 |
| Impedance Triangle | 1 |
| Complex Impedance | 519 |
| AC Circuit Analysis | 262 |
| Phasor Domain | 1 |
| Resonance | 10 |
| Series Resonance | 1 |
| Parallel Resonance | 1 |
| Selectivity | 1 |
| Bandwidth | 31 |
| Passband | 73 |
| Stopband | 73 |

</details>

</div>
