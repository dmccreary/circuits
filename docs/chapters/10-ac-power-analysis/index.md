---
title: Chapter 10 — AC Power Analysis
description: Real, reactive, and apparent power, power factor and its correction, maximum power transfer, efficiency, and power gain in AC circuits
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 10 — AC Power Analysis

<div data-tts-summary="true" markdown>

Why can a motor that draws 10 A from a 120 V outlet do only 960 W of work when the wiring must carry 1,200 volt-amperes? You can predict the gap from the phase angle between voltage and current, and often shrink the line current with one capacitor.

**Learning goals**

- Sketch and interpret instantaneous power, then calculate average, reactive, apparent, and complex power.
- Find the power factor of a load, state whether it is leading or lagging, and size a parallel correction capacitor.
- Choose a load for maximum power transfer, and distinguish that goal from high efficiency.
- Express power gain and efficiency as ratios, with gain also in decibels.

</div>

**Prerequisites** — voltage, current, power, and resistance ([Chapter 1](../01-electric-charge-basic-quantities/index.md)); capacitors, inductors, RMS values, and decibels ([Chapter 5](../05-passive-components/index.md)); phasors and impedance ([Chapter 9](../09-phasors-complex-impedance/index.md)).

Throughout this chapter, voltage and current follow the passive sign convention: current enters the terminal marked positive for voltage, and positive power flows into the load. Phasor magnitudes such as \(\mathbf{V}\) and \(\mathbf{I}\) are RMS values. Peak values are written \(V_m\) and \(I_m\).

## 10.1 Instantaneous Power

In a DC circuit, one number describes the power. In an AC circuit, voltage and current both change, so their product changes from moment to moment.

!!! mascot-definition "Sparky’s Definition — Instantaneous Power"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Instantaneous power \(p(t)\), in watts (W), is the rate at which energy enters a load at a specific instant: \(p(t) = v(t)\,i(t)\).

For \(v(t) = V_m\cos(\omega t + \theta_v)\) and \(i(t) = I_m\cos(\omega t + \theta_i)\), a trigonometric product identity gives

\[
p(t) = \frac{V_m I_m}{2}\cos(\theta_v - \theta_i) + \frac{V_m I_m}{2}\cos(2\omega t + \theta_v + \theta_i)
\]

Here \(\omega = 2\pi f\) is the angular frequency in rad/s. The first term is constant and is the average power. The second term oscillates at twice the signal frequency, so a 60 Hz source delivers power that pulses 120 times per second.

The sign of \(p(t)\) tells you which way energy is moving. When \(p > 0\), the load is taking energy in. When \(p < 0\), an inductor or capacitor is returning stored energy to the source. A resistor never returns energy.

### Worked example: a current that lags by 60°

A load has \(v(t) = 10\cos\omega t\) V and \(i(t) = 2\cos(\omega t - 60^\circ)\) A. Find the power at several instants.

The constant term is \((10)(2)/2 \times \cos 60^\circ = 5\) W, and the oscillating term has an amplitude of \((10)(2)/2 = 10\) W:

\[
p(t) = 5 + 10\cos(2\omega t - 60^\circ)\text{ W}
\]

| \(\omega t\) | \(v\) (V) | \(i\) (A) | \(p = vi\) (W) | Energy direction |
|---|---|---|---|---|
| 0° | 10 | 1 | 10 | Into the load |
| 30° | 8.66 | 1.73 | 15 | Into the load (peak) |
| 90° | 0 | 1.73 | 0 | None |
| 120° | −5 | 1 | −5 | Back to the source (most negative) |
| 180° | −10 | −1 | 10 | Into the load |

The power swings between +15 W and −5 W and averages 5 W. It is negative whenever voltage and current have opposite signs, which here is one third of the time. Set the phase difference to 90° in your head: the average term vanishes, and energy goes in and comes out in equal amounts.

---

## 10.2 Real Power (Average Power)

A heating element does not warm and cool noticeably 120 times a second. Its temperature responds to the average of \(p(t)\), and so does your energy meter.

!!! mascot-definition "Sparky’s Definition — Average Power"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Average power \(P\), measured in watts (W), is the mean of the instantaneous power over one full period \(T\):

    \[P = \frac{1}{T}\int_0^T p(t)\,dt = V_{rms} I_{rms}\cos\theta\]

    The angle \(\theta = \theta_v - \theta_i\) is the phase of the voltage relative to the current.

The oscillating term of \(p(t)\) averages to zero over a period, so only the constant term survives. Because \(V_{rms} = V_m/\sqrt{2}\) and \(I_{rms} = I_m/\sqrt{2}\) for sine waves, \(V_m I_m/2\) is the same quantity as \(V_{rms} I_{rms}\).

| Phase angle θ | cos θ | Interpretation |
|---------------|-------|----------------|
| 0° | 1.00 | Pure resistance: all of \(V_{rms} I_{rms}\) is average power |
| 30° | 0.866 | Moderate reactive component |
| 60° | 0.50 | Mostly reactive |
| 90° | 0.00 | Pure reactance: zero average power |

**Worked example.** A load draws 5 A RMS from a 120 V RMS source, with the current lagging by 40°. The average power is

\[
P = (120)(5)\cos 40^\circ = 600 \times 0.766 = 460\text{ W}
\]

Energy is average power multiplied by time. Over 3 hours the load uses about \(460\text{ W} \times 3\text{ h} = 1.38\text{ kWh}\). The product of the meter readings, 600, overstates the power by 140 W because it ignores the phase angle.

### Real power

**Real power**, also called active power, is the name power engineers give to average power \(P\): the rate at which energy leaves the electrical circuit for good, as heat, light, sound, or mechanical work. The name contrasts it with reactive power, which only moves energy back and forth.

In a passive circuit, real power is absorbed only by resistance, including hidden resistance such as motor windings, and by the effective resistance that represents useful work. You can therefore add the losses element by element:

\[
P = \sum_k I_{k,rms}^2 R_k
\]

For a series load with \(R = 30\ \Omega\) carrying 2.4 A RMS, \(P = (2.4)^2(30) = 172.8\) W, whatever reactance is in series with it. Residential electric bills are based on real energy in kilowatt-hours.

### RMS power calculation

The **RMS power calculation** uses root-mean-square values so that the DC power formulas work for a resistor on AC:

\[
P = I_{rms}^2 R = \frac{V_{rms}^2}{R}
\]

The RMS value of a voltage is the DC voltage that would heat the same resistor at the same average rate. For a sine wave only, \(V_{rms} = V_m/\sqrt{2} \approx 0.707\,V_m\).

A sine wave with a 170 V peak across a 24 Ω heater has \(V_{rms} = 120.2\) V, so \(P = (120.2)^2/24 = 602\) W. Putting the 170 V peak into \(V^2/R\) would give 1,204 W, exactly twice the correct value. Note that \(V_{rms}^2/R\) applies when \(V_{rms}\) is the voltage across the resistor itself, not across a series combination.

Try it below: predict what happens to the average power when you double the peak voltage, then start the animation and compare the AC circuit with its DC equivalent.

#### Diagram: RMS Value Calculator

<div class="microsim-frame">
<iframe src="/circuits/sims/rms-calculation/main.html" title="RMS value calculator comparing AC and DC power in a resistor" width="100%" height="504px" scrolling="no"></iframe>
</div>

---

## 10.3 Reactive Power

An ideal inductor or capacitor on AC carries current and has a voltage across it, yet it uses no energy on average. It borrows energy during part of each cycle and pays it back during another part. Reactive power measures the size of that exchange.

!!! mascot-definition "Sparky’s Definition — Reactive Power"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Reactive power \(Q\) is the peak rate of the back-and-forth energy exchange between a source and the energy stored in a load. It is measured in volt-amperes reactive (VAR):

    \[Q = V_{rms} I_{rms}\sin\theta\]

For a series load with net reactance \(X\), this is also \(Q = I_{rms}^2 X\). The sign carries information. Inductive loads have \(Q > 0\) and are said to absorb VARs. Capacitive loads have \(Q < 0\) and are said to supply VARs. Because an inductor stores energy while a capacitor in parallel with it releases energy, the two can trade with each other instead of with the source.

**Worked example.** Place an ideal 100 mH inductor across 120 V RMS at 60 Hz.

\[
\begin{aligned}
X_L &= 2\pi f L = 2\pi(60)(0.100) = 37.70\ \Omega \\
I_{rms} &= \frac{120}{37.70} = 3.18\text{ A} \\
Q &= V_{rms} I_{rms}\sin 90^\circ = (120)(3.18) = +382\text{ VAR}
\end{aligned}
\]

The average power is zero, but 3.18 A still flows through the wires. The inductor's stored energy rises to \(\tfrac{1}{2}LI_m^2 = 1.01\) J and falls back to zero twice in each cycle of the source.

### The VAR

The **VAR (volt-ampere reactive)** is the unit of reactive power \(Q\). Dimensionally it equals a volt times an ampere, just like a watt. The separate name is a warning label: these volt-amperes are not being converted into heat or work in the load. Larger amounts are written in kilovars (kVAR) or megavars (MVAR).

Always keep the sign and the direction with the number. "\(Q = +382\) VAR" means the load absorbs 382 VAR, as an inductor does. A capacitor bank rated 5 kVAR contributes \(Q = -5{,}000\) VAR in this chapter's sign convention. Reactive powers of separate branches add algebraically, so \(+800\) VAR of motor load in parallel with 500 VAR of capacitors leaves the source supplying \(+300\) VAR.

!!! mascot-warning "Common Mistake: Thinking Reactive Power Is Simply Wasted"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Reactive energy is returned, not consumed. The cost is the extra current needed to carry it: that current causes real \(I^2R\) losses in every wire and winding between the source and the load.

---

## 10.4 Apparent Power

A source, cable, or transformer does not get to choose the phase angle. It must withstand the full voltage and carry the full current, whether or not that current does useful work.

!!! mascot-definition "Sparky’s Definition — Apparent Power"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Apparent power \(S\), measured in volt-amperes (VA), is the product of the RMS voltage and the RMS current at a pair of terminals:

    \[S = V_{rms} I_{rms}\]

Apparent power is what you get by multiplying a voltmeter reading by an ammeter reading. It is never smaller than the magnitude of the real or reactive power, and for sinusoidal signals the three are linked by \(S^2 = P^2 + Q^2\). It sets the rating of generators, transformers, and uninterruptible power supplies, and the current it implies sets wire and circuit breaker sizes.

**Worked example.** A motor draws 10 A RMS from a 120 V RMS source with a power factor of 0.8 lagging (\(\sin\theta = 0.6\)).

\[
\begin{aligned}
S &= (120)(10) = 1{,}200\text{ VA} \\
P &= (1{,}200)(0.8) = 960\text{ W} \\
Q &= (1{,}200)(0.6) = 720\text{ VAR}
\end{aligned}
\]

The check \(\sqrt{960^2 + 720^2} = 1{,}200\) VA confirms the result. The supply must have capacity for 1,200 VA even though only 960 W is used.

Now turn the calculation around. A 1 kVA, 120 V transformer can supply at most \(1000/120 = 8.33\) A. It could run a 1,000 W heater, but only 600 W of a load whose power factor is 0.6.

### The volt-ampere

The **volt-ampere (VA)** is the unit of apparent power, and kVA and MVA are its usual multiples. Like the VAR, it is a volt multiplied by an ampere, given its own name so that nobody mistakes a capacity figure for a power consumption figure.

A label reading "600 VA" tells you what a source can carry, not what it will deliver as real power. Equipment such as a backup supply often lists two limits, for example 600 VA and 360 W. Your load must satisfy both. A 350 W load with a power factor of 0.5 is under the watt limit, but it needs \(350/0.5 = 700\) VA and overloads the unit. Convert between the two only when you know the power factor: \(P = S \times PF\).

---

## 10.5 Complex Power

**Complex power** \(\mathbf{S}\), in volt-amperes, packs real and reactive power into one complex number:

\[
\mathbf{S} = P + jQ = \mathbf{V}\,\mathbf{I}^* = I_{rms}^2\,\mathbf{Z}
\]

Here \(\mathbf{V}\) and \(\mathbf{I}\) are RMS phasors, \(\mathbf{I}^*\) is the complex conjugate of the current, and \(\mathbf{Z}\) is the load impedance. The magnitude \(|\mathbf{S}|\) is the apparent power.

!!! mascot-thinking "Key Idea: Conjugate the Current"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    The product \(\mathbf{V}\mathbf{I}^*\) has angle \(\theta_v - \theta_i\), which is the phase difference you need. The plain product \(\mathbf{V}\mathbf{I}\) has angle \(\theta_v + \theta_i\), which depends on where you put time zero and has no physical meaning here.

Complex powers of all loads add, whether they are in series or parallel. Suppose one load takes \(600 + j800\) VA and another takes \(900 - j300\) VA. Together they take \(1500 + j500\) VA, so \(S = 1{,}581\) VA. The apparent powers 1,000 VA and 949 VA do **not** add to give that figure.

| Quantity | Symbol | Units | Formula |
|----------|--------|-------|---------|
| Real power | \(P\) | W | \(V_{rms} I_{rms}\cos\theta\) |
| Reactive power | \(Q\) | VAR | \(V_{rms} I_{rms}\sin\theta\) |
| Apparent power | \(S\) | VA | \(V_{rms} I_{rms}\) |
| Complex power | \(\mathbf{S}\) | VA | \(P + jQ\) |

---

## 10.6 The Power Triangle

The **power triangle** is a right triangle that draws complex power in the complex plane. Real power is the horizontal leg, reactive power is the vertical leg, apparent power is the hypotenuse, and \(\theta\) is the angle between \(P\) and \(S\).

```text
  Lagging (inductive), Q > 0            Leading (capacitive), Q < 0

                     /|                  P = 600 W
     S = 1000 VA   /  |                  +------------+
                 /    | Q = 800 VAR        \ θ        |
               /      |                      \        | Q = -800 VAR
             /  θ     |                        \      |
            +---------+              S = 1000 VA \    |
              P = 600 W                            \  |
                                                     \|
```

The relationships are ordinary right-triangle trigonometry:

\[
S = \sqrt{P^2 + Q^2} \qquad \cos\theta = \frac{P}{S} \qquad \tan\theta = \frac{Q}{P}
\]

For the 600 W, 800 VAR load shown, \(S = 1{,}000\) VA and \(\theta = 53.1^\circ\). The triangle is similar to the impedance triangle with sides \(R\), \(X\), and \(|Z|\), because multiplying each side by \(I_{rms}^2\) turns one into the other.

---

## 10.7 Power Factor: Leading and Lagging

Two loads can use the same real power from the same voltage and still draw very different currents. One number tells you which is which.

!!! mascot-definition "Sparky’s Definition — Power Factor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Power factor (PF) is the ratio of real power to apparent power. It has no units:

    \[PF = \frac{P}{S} = \cos\theta\]

    The form \(\cos\theta\) applies to sinusoidal voltage and current.

For a passive load, power factor runs from 0 (purely reactive) to 1 (purely resistive, called unity). Since \(\cos\theta = \cos(-\theta)\), the number alone does not say whether the load is inductive or capacitive. You must add the word *lagging* or *leading*.

**Worked example.** A 960 W load runs from 120 V RMS through wiring with a total resistance of 0.2 Ω. Compare the line current \(I = P/(V \cdot PF)\) and the wire loss \(I^2 R_{wire}\), treating the load voltage as fixed at 120 V.

| Power factor | Line current | Loss in the wiring |
|--------------|--------------|--------------------|
| 1.0 | 8.00 A | 12.8 W |
| 0.8 | 10.0 A | 20.0 W |
| 0.6 | 13.3 A | 35.6 W |

Dropping from unity to 0.6 raises the current by 67% and nearly triples the wire loss, because loss varies as \(1/PF^2\).

| Power factor | Description | Typical load |
|--------------|-------------|--------------|
| 1.0 | Unity | Resistive heaters, incandescent bulbs |
| 0.95 lagging | Excellent | Well-corrected industrial installations |
| 0.85 lagging | Good | Typical industrial mix |
| 0.70 lagging | Poor | Uncorrected motors |
| 0.50 lagging | Very poor | Lightly loaded motors |

### Lagging power factor

A load has a **lagging power factor** when its current lags its voltage, so \(\theta > 0\) and \(Q > 0\). This is the signature of an inductive load such as a motor, a transformer at light load, or a magnetic lamp ballast. "Lagging" always describes the current relative to the voltage.

For example, a motor draws 6 A RMS from 120 V at PF 0.8 lagging. Its current peaks \(\arccos 0.8 = 36.9^\circ\) after the voltage peaks, which at 60 Hz is about 1.7 ms later. It takes \(P = 576\) W and \(Q = +432\) VAR.

On an oscilloscope, compare the zero crossings of the two waveforms in the same direction. If the current crosses upward after the voltage does, the power factor is lagging. A small series shunt resistor gives you a voltage proportional to the current.

### Leading power factor

A load has a **leading power factor** when its current leads its voltage, so \(\theta < 0\) and \(Q < 0\). This is capacitive behavior, seen in correction capacitors, some filter circuits, and long, lightly loaded cables.

Compare a series RC load with \(R = 30\ \Omega\) and \(X_C = 40\ \Omega\) on 120 V RMS. Its impedance is \(30 - j40 = 50\angle{-53.1^\circ}\ \Omega\), so it draws 2.4 A that leads the voltage by 53.1°. It takes \(P = 172.8\) W and \(Q = -230.4\) VAR, giving PF 0.6 leading.

Replace the capacitor with an inductor of the same reactance and the meter readings do not change: 120 V, 2.4 A, 172.8 W. Only the sign of \(Q\) and the direction of the phase shift differ. That sign matters because a capacitor improves a lagging load and makes a leading one worse.

---

## 10.8 Power Factor Correction

**Power factor correction** raises the power factor of a load toward unity by connecting a reactive element in parallel with it. For the common inductive load, that element is a capacitor. It supplies VARs locally, so the source supplies fewer of them. The load still gets the same voltage and behaves exactly as before; only the current in the line upstream of the capacitor falls.

```text
   line current I_line          I_load
   o----->----------------+------->--------+
  source                  |                |
  V_rms                  === C           [ motor: R + jX_L ]
                          |                |
   o----------------------+----------------+
```

To move from angle \(\theta_1\) to angle \(\theta_2\), both lagging, at unchanged real power \(P\), the capacitor must supply

\[
Q_C = P(\tan\theta_1 - \tan\theta_2) \qquad C = \frac{Q_C}{\omega V_{rms}^2}
\]

Here \(Q_C\) is the positive size of the capacitor's VAR rating. Its contribution to the load total is \(-Q_C\).

**Worked example.** A 10 kW load at PF 0.70 lagging is fed from 240 V RMS, 60 Hz. Correct it to 0.95 lagging.

\[
\begin{aligned}
Q_C &= 10{,}000(\tan 45.57^\circ - \tan 18.19^\circ) \\
    &= 10{,}000(1.020 - 0.329) = 6{,}915\text{ VAR} \\
C &= \frac{6{,}915}{2\pi(60)(240)^2} = 318\ \mu\text{F}
\end{aligned}
\]

| | Real power | Reactive power from source | Apparent power | Line current |
|---|---|---|---|---|
| Before | 10 kW | 10.2 kVAR | 14.3 kVA | 59.5 A |
| After | 10 kW | 3.29 kVAR | 10.5 kVA | 43.9 A |

Line current falls by 26%. Too much capacitance overshoots into a leading power factor and raises the current again.

!!! mascot-tip "Practical Tip: Connect the Correction Capacitor in Parallel"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    A parallel capacitor leaves the load voltage unchanged. A series capacitor would change the load's current and voltage, and near resonance it could raise the voltages to damaging levels.

!!! danger "Safety: Mains Voltage and Stored Charge"
    A correction capacitor can hold a lethal charge after power is removed. Only qualified electricians should install or service correction equipment, which needs capacitors rated for continuous AC line voltage, discharge resistors, and proper protection. Practice these ideas in a simulator or with a low-voltage source.

---

## 10.9 Power in Resistors, Capacitors, and Inductors

Each ideal passive element has its own power signature. A real component mixes these behaviors.

| Ideal element | Phase of current | Real power \(P\) | Reactive power \(Q\) | PF |
|---------------|------------------|------------------|----------------------|----|
| Resistor | In phase with voltage | \(V_{rms}^2/R\) | 0 | 1 |
| Capacitor | Leads by 90° | 0 | \(-V_{rms}^2/X_C\) | 0 leading |
| Inductor | Lags by 90° | 0 | \(+V_{rms}^2/X_L\) | 0 lagging |

In each formula, \(V_{rms}\) is the voltage across that element.

### Power in resistors

**Power in a resistor** is entirely real. Voltage and current are in phase (\(\theta = 0\)), so they are positive together and negative together, and their product is never negative:

\[
p(t) = P(1 + \cos 2\omega t)
\]

This expression takes \(v = V_m\cos\omega t\). The power pulses between zero and \(2P\) and averages \(P = V_{rms}^2/R = I_{rms}^2 R\), with \(Q = 0\).

For example, 120 V RMS across 60 Ω gives \(P = 240\) W, with instantaneous peaks of 480 W. The frequency does not appear in the average, so an ideal resistor dissipates the same power at 60 Hz, 1 kHz, or on 120 V DC. A real resistor must have a power rating above the average it dissipates, with a margin for heat.

### Power in capacitors

**Power in a capacitor** is, for the ideal part, entirely reactive. Current leads voltage by 90°, the capacitor charges and discharges, and the average power is zero while \(Q = -V_{rms}^2/X_C\), where \(X_C = 1/(\omega C)\).

For example, a 10 µF capacitor on 120 V RMS at 60 Hz has \(X_C = 265\ \Omega\) and draws 0.452 A, so \(Q = -54.3\) VAR. Double the frequency and the reactance halves, which doubles both the current and the size of \(Q\).

A real capacitor has a small equivalent series resistance (ESR). It turns \(I_{rms}^2 \times ESR\) into heat, which matters in power supplies where ripple current is large. That is why capacitor data sheets give a ripple current limit as well as a voltage rating.

### Power in inductors

**Power in an inductor** is, for the ideal part, entirely reactive. Current lags voltage by 90°, energy moves into the magnetic field and back, and the average power is zero while \(Q = +V_{rms}^2/X_L\), where \(X_L = \omega L\).

A real inductor has winding resistance. Give the 100 mH inductor of Section 10.3 a series resistance of 2 Ω. On 120 V RMS at 60 Hz, \(|Z| = \sqrt{2^2 + 37.70^2} = 37.75\ \Omega\) and \(I_{rms} = 3.18\) A. Then

\[
P = (3.18)^2(2) = 20.2\text{ W} \qquad Q = (3.18)^2(37.70) = 381\text{ VAR}
\]

The power factor is only \(2/37.75 = 0.053\), yet those 20 W still heat the coil. Core materials add further real losses that rise with frequency.

---

## 10.10 Maximum Power Transfer in AC

Suppose a source is modeled by its Thévenin voltage \(\mathbf{V}_s\) (RMS) in series with \(Z_s = R_s + jX_s\), where \(R_s > 0\). Which load \(Z_L\) receives the most average power?

The **maximum power transfer** theorem for AC says that the load must be the **complex conjugate** of the source impedance, provided you are free to choose both its resistance and reactance:

\[
Z_L = Z_s^* = R_s - jX_s \qquad P_{max} = \frac{|\mathbf{V}_s|^2}{4R_s}
\]

This choice is called **conjugate impedance matching**. The load reactance \(-X_s\) cancels the source reactance, and \(R_L = R_s\) then gives the same best split as in DC. If \(\mathbf{V}_s\) is given as a peak value, the formula becomes \(V_m^2/(8R_s)\).

For \(V_s = 10\) V RMS and \(Z_s = 50 + j20\ \Omega\):

| Load | Load impedance | Power in the load |
|------|----------------|-------------------|
| Conjugate match | \(50 - j20\ \Omega\) | 500 mW |
| Best pure resistance, \(R_L = \lvert Z_s\rvert\) | 53.9 Ω | 481.5 mW |
| Equal resistance only | 50 Ω | 480.8 mW |

At the conjugate match, \(R_s\) dissipates as much as the load, so only 50% of the source's real power reaches it. Radio and measurement circuits often accept that in order to capture the most signal. Power delivery systems instead keep the source resistance far below the load resistance to get high efficiency. A reactance match also holds at only one frequency.

---

## 10.11 Efficiency and Power Gain

### Efficiency

**Efficiency** \(\eta\) is the ratio of useful output power to total input power, both as real powers:

\[
\eta = \frac{P_{out}}{P_{in}} \times 100\%
\]

For a passive converter it cannot exceed 100%, and the difference \(P_{in} - P_{out}\) usually appears as heat. For example, a motor draws 5.5 A RMS from 120 V at PF 0.9 and delivers 500 W of mechanical power. Its input is \((120)(5.5)(0.9) = 594\) W, so \(\eta = 84\%\) and 94 W is lost.

Do not confuse efficiency with power factor. Efficiency compares watts out with watts in. Power factor compares watts in with volt-amperes in.

| Device | Typical efficiency |
|--------|--------------------|
| Power transformer | 95–99% |
| AC induction motor | 80–95% |
| LED bulb | 35–50% |
| Incandescent bulb | 2–5% |
| Switching power supply | 85–95% |

The bulb figures count visible light as the useful output. All values vary with design and load.

### Power gain

!!! mascot-definition "Sparky’s Definition — Power Gain"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Power gain \(A_P\) is the ratio of the signal power a circuit delivers to its load to the signal power entering its input. In decibels (dB):

    \[A_P = \frac{P_{out}}{P_{in}} \qquad A_{P(dB)} = 10\log_{10}\!\left(\frac{P_{out}}{P_{in}}\right)\]

A gain above 1 (positive dB) means amplification, and a gain below 1 (negative dB) means loss. An amplifier does not create energy: the extra signal power comes from its DC supply.

| Power ratio | Decibels |
|-------------|----------|
| 0.5 | −3 dB |
| 1 | 0 dB |
| 2 | +3 dB |
| 10 | +10 dB |
| 100 | +20 dB |

**Worked example.** An amplifier takes 10 mW of signal and delivers 2 W to a speaker while drawing 5 W from its supply.

\[
A_P = \frac{2}{0.010} = 200 \qquad A_{P(dB)} = 10\log_{10}(200) = 23\text{ dB}
\]

Its power gain is large, but its efficiency as a converter of supply power is only about \(2/5 = 40\%\).

Decibel gains of cascaded stages add, provided each gain is measured with the next stage connected. Stages of +20 dB, −3 dB, and +13 dB give +30 dB, a power ratio of 1,000.

Voltage gain is not the same thing. The formula \(20\log_{10}(V_{out}/V_{in})\) equals the power gain in dB only when the input and load resistances are equal. A buffer with a voltage gain of 1 can still have a large power gain if it takes very little input current.

---

## 10.12 Worked Example: Complete Power Analysis

A series RL load with \(R = 30\ \Omega\) and \(X_L = 40\ \Omega\) is connected to a 120 V RMS, 60 Hz source. Find all power quantities and the parallel capacitor that gives unity power factor.

**Step 1 — Impedance and current.** Take the source voltage as the 0° reference.

\[
\mathbf{Z} = 30 + j40 = 50\angle 53.13^\circ\ \Omega \qquad \mathbf{I} = \frac{120\angle 0^\circ}{50\angle 53.13^\circ} = 2.4\angle{-53.13^\circ}\text{ A}
\]

The negative angle confirms a lagging current.

**Step 2 — Powers.**

\[
\begin{aligned}
P &= I_{rms}^2 R = (2.4)^2(30) = 172.8\text{ W} \\
Q &= I_{rms}^2 X_L = (2.4)^2(40) = 230.4\text{ VAR} \\
S &= I_{rms}^2 |Z| = (2.4)^2(50) = 288\text{ VA} \\
PF &= P/S = 0.6\text{ lagging}
\end{aligned}
\]

**Step 3 — Correction to unity.** The capacitor must contribute \(-230.4\) VAR.

\[
C = \frac{230.4}{2\pi(60)(120)^2} = 42.4\ \mu\text{F}
\]

**Step 4 — Check.** The source now supplies only real power, so the line current is \(172.8/120 = 1.44\) A, a 40% reduction from 2.4 A. The RL branch itself still carries 2.4 A.

---

## 10.13 Chapter Summary

- Instantaneous power \(p = vi\) pulses at twice the signal frequency and can be negative.
- Real power \(P = V_{rms} I_{rms}\cos\theta\) (W) is the average; reactive power \(Q = V_{rms} I_{rms}\sin\theta\) (VAR) is the energy exchange; apparent power \(S = V_{rms} I_{rms}\) (VA) sets equipment size.
- \(\mathbf{S} = \mathbf{V}\mathbf{I}^* = P + jQ\), and the power triangle gives \(S^2 = P^2 + Q^2\).
- \(PF = P/S\); lagging means inductive (\(Q > 0\)), leading means capacitive (\(Q < 0\)).
- Correct a lagging load with a parallel capacitor, \(C = Q_C/(\omega V_{rms}^2)\).
- Resistors take only \(P\); ideal capacitors and inductors exchange only \(Q\).
- \(Z_L = Z_s^*\) gives maximum power transfer at 50% efficiency.
- Efficiency is \(P_{out}/P_{in}\) as a percentage; power gain in dB is \(10\log_{10}(P_{out}/P_{in})\).

??? question "Self-Check: Can You Answer These?"

    1. A load has \(P = 300\) W and \(Q = -400\) VAR. What are \(S\) and the power factor?
    2. Why can a circuit breaker trip on a load whose real power is well within the circuit's watt capacity?
    3. A source has \(Z_s = 8 + j6\ \Omega\). What load receives the most average power?
    4. A stage has a power gain of 17 dB. Its input is 2 mW. What is its output power?

    **Answers:**

    1. \(S = 500\) VA and PF = 0.6 leading, because \(Q\) is negative.
    2. The breaker responds to current, which is set by apparent power. A low power factor makes the current larger than \(P/V\).
    3. \(Z_L = 8 - j6\ \Omega\). The reactances cancel and the resistances are equal.
    4. The ratio is \(10^{17/10} = 50.1\), so the output is about 100 mW.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (21)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Instantaneous Power | 107 |
| Average Power | 106 |
| Real Power | 5 |
| Reactive Power | 20 |
| Apparent Power | 14 |
| Complex Power | 1 |
| Power Triangle | 1 |
| Power Factor | 11 |
| Leading Power Factor | 2 |
| Lagging Power Factor | 2 |
| Power Factor Correction | 1 |
| VAR (Volt-Ampere Reactive) | 1 |
| Volt-Ampere (VA) | 1 |
| Maximum Power Transfer (AC) | 1 |
| Conjugate Impedance Matching | — |
| RMS Power Calculation | 1 |
| Power in Resistors | 1 |
| Power in Capacitors | 1 |
| Power in Inductors | 1 |
| Efficiency | 1 |
| Power Gain | 51 |

</details>

</div>
