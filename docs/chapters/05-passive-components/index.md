---
title: 'Chapter 5 — Passive Components: Resistors, Capacitors, and Inductors'
description: Store energy in capacitors and inductors, account for real-component limits, and describe signals with amplitude, frequency, phase, RMS value and decibels
generated_by: claude skill chapter-content-generator
date: 2026-01-30
version: 0.05
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 5 — Passive Components: Resistors, Capacitors, and Inductors

<div data-tts-summary="true" markdown>

Why can a camera flash circuit deliver a huge burst of power from a small battery, and why can switching off a relay coil produce a spike of thousands of volts? Both answers come from components that store energy and release it later.

**Learning goals**

- Relate current and voltage in capacitors and inductors, calculate their stored energy, and combine them in series and parallel.
- Explain mutual inductance, coupling and the parasitic effects that make real components differ from ideal ones.
- Describe a signal by its amplitude, period, frequency, phase, peak, RMS and average values.
- Express voltage and power ratios in decibels and place audio signals within the range of human hearing.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md), [Chapter 2](../02-ohms-law-basic-configurations/index.md) and [Chapter 4](../04-dc-circuit-analysis/index.md): charge, voltage, current, power, Ohm’s law, series and parallel reduction, and basic derivatives.

## 5.1 The Capacitor

A resistor turns electrical energy into heat the moment current flows through it. A capacitor behaves differently: it holds energy and hands it back later. In its simplest form it consists of two conductive plates separated by an insulator called a **dielectric**. Connect a voltage source and electrons collect on one plate while they leave the other. The plates end up with equal and opposite charges, \(+Q\) and \(-Q\), and an electric field fills the gap. No charge crosses the dielectric in an ideal capacitor.

!!! mascot-definition "Sparky’s Definition — Capacitance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Capacitance \(C\) is the charge stored on either plate per volt across the capacitor: \(C = Q/V\). Its SI unit is the farad (F), equal to one coulomb per volt.

One farad is very large for everyday circuits. Most parts are rated in microfarads (μF, \(10^{-6}\) F), nanofarads (nF, \(10^{-9}\) F) or picofarads (pF, \(10^{-12}\) F). A 10 μF capacitor charged to 5 V holds \(Q = CV = 50\) μC on its positive plate.

### Parallel Plate Capacitor

!!! mascot-definition "Sparky’s Definition — Parallel Plate Capacitor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A parallel plate capacitor is two flat, facing conductors of overlap area \(A\), a distance \(d\) apart, with a dielectric between them.

When the plates are wide compared with their spacing, geometry and material set the capacitance:

<div class="chapter-equation" markdown>

\[C = \varepsilon_0 \varepsilon_r \frac{A}{d}\]

</div>

Here \(\varepsilon_0 = 8.854 \times 10^{-12}\) F/m is the permittivity of free space, \(\varepsilon_r\) is the relative permittivity of the dielectric (about 1 for air), \(A\) is in square meters and \(d\) in meters. A larger area holds more charge at the same voltage. A thinner gap lets the opposite charges attract each other more strongly, which also raises the charge held per volt.

**Example:** Plates of 0.01 m² separated by 0.1 mm of paper with \(\varepsilon_r = 3.0\) give

\[C = \frac{8.854 \times 10^{-12} \times 3.0 \times 0.01}{1 \times 10^{-4}} = 2.66\text{ nF}\]

In the model below, predict what happens when you double the plate separation at a fixed applied voltage, then check the capacitance and stored charge.

#### Diagram: Parallel Plate Capacitor

<div class="microsim-frame">
<iframe src="/circuits/sims/parallel-plate-capacitor/main.html" title="Parallel plate capacitor model" width="100%" height="420px" scrolling="no"></iframe>
</div>

### The Capacitor Current and Voltage Relationship

Differentiate \(q = Cv\) with respect to time. Charge per second is current, so

<div class="chapter-equation" markdown>

\[i_C = C \frac{dv_C}{dt}\]

</div>

The reference directions follow the passive sign convention: \(i_C\) enters the terminal marked positive for \(v_C\). Running the relationship backwards gives \(v_C(t) = v_C(0) + \frac{1}{C}\int_0^t i_C\,d\tau\), so the voltage remembers past current.

!!! mascot-thinking "Key Reasoning: Only a Changing Voltage Drives Current"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    At DC steady state \(dv/dt = 0\), so \(i_C = 0\) and an ideal capacitor behaves as an **open circuit**. An instantaneous voltage jump would need infinite current, so capacitor voltage cannot change instantaneously.

**Example:** The voltage across a 10 μF capacitor rises steadily from 0 to 5 V in 1 ms. The slope is 5000 V/s, so the current is \(10 \times 10^{-6} \times 5000 = 50\) mA while the ramp lasts, and zero once the voltage holds at 5 V.

Components with no memory follow a single current-voltage curve. The chart below shows two of them, a resistor and a diode. A capacitor has no such fixed curve, because its current depends on how fast the voltage is changing rather than on the voltage itself.

<a id="diagram-capacitor-i-v-characteristics"></a>

#### Diagram: Resistor and Diode I-V Characteristics

<div class="microsim-frame">
<iframe src="/circuits/sims/iv-characteristics/main.html" title="Current-voltage curves of a resistor and a diode" width="100%" height="420px" scrolling="no"></iframe>
</div>

## 5.2 Energy Stored in a Capacitor

Charging a capacitor takes work. The first bit of charge moves onto an uncharged plate easily, but each later bit must be pushed against the voltage already there.

!!! mascot-definition "Sparky’s Definition — Capacitor Energy Storage"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A charged capacitor stores energy \(E_C = \frac{1}{2}CV^2\) in the electric field of its dielectric, with \(E_C\) in joules, \(C\) in farads and \(V\) in volts.

The one-half appears because the voltage climbs from zero to \(V\) while charge arrives, so the average voltage during charging is \(V/2\). Multiply that average by the total charge \(Q = CV\) and you have the formula. It resembles kinetic energy \(\frac{1}{2}mv^2\), with capacitance in the role of mass and voltage in the role of velocity.

The square matters. Doubling the voltage on the same part stores four times the energy:

| Capacitor | Voltage | Charge \(Q\) | Stored energy \(E_C\) |
|-----------|---------|--------------|-----------------------|
| 100 μF | 12 V | 1.2 mC | 7.2 mJ |
| 100 μF | 24 V | 2.4 mC | 28.8 mJ |
| 1000 μF | 400 V | 0.4 C | 80 J |

**Example: a flash circuit.** A battery-powered converter slowly charges 1000 μF to 400 V. The stored energy is

\[E_C = \frac{1}{2}(1000 \times 10^{-6})(400)^2 = 80\text{ J}\]

If the flash tube takes that energy in about 1 ms, the average power is \(80\text{ J} / 0.001\text{ s} = 80\text{ kW}\). The battery supplies only a few watts, but it has several seconds to do its work.

Unlike resistor heat, this energy remains available. An ideal capacitor keeps it indefinitely once disconnected. A real one slowly leaks it away.

!!! danger "A capacitor can stay dangerous after power is off"
    Large or high-voltage capacitors in power supplies, flash units and motor drives can hold a lethal or burn-causing charge. Do not open mains-powered or flash equipment unless you are trained. Discharge through a suitably rated resistor, then confirm zero volts with a meter. Never short the terminals with a tool.

**Try it safely:** charge a 1000 μF capacitor (rated 16 V or more, correct polarity) from a 9 V battery, disconnect it, and watch the reading on a voltmeter fall. The meter itself draws a little current, so the fall is faster while it is connected. [Chapter 6](../06-transient-analysis-rc-rl/index.md) predicts the rate.

## 5.3 Capacitors in Series and Parallel

Capacitors combine with the resistor rules swapped. You can see why by asking what stays the same in each connection.

### Capacitors in Parallel

!!! mascot-definition "Sparky’s Definition — Capacitors in Parallel"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Parallel capacitors share one voltage, and their capacitances add: \(C_{eq} = C_1 + C_2 + C_3 + \cdots\).

Each capacitor stores its own charge \(q_k = C_k V\), and the source supplies the sum, so \(Q_{total} = (C_1 + C_2 + \cdots)V\). Physically, you have added plate area.

**Example:** 100 μF in parallel with 47 μF acts as 147 μF. At 10 V the pair holds 1.47 mC. The combination can only withstand the lowest voltage rating among its parts, because every part sees the full voltage.

Designers parallel capacitors for two reasons: to reach a value that is not sold as one part, and to share ripple current. A power supply often places a small ceramic capacitor beside a large electrolytic one, because the small part has less parasitic inductance and keeps working at higher frequencies.

### Capacitors in Series

!!! mascot-definition "Sparky’s Definition — Capacitors in Series"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Series capacitors (initially uncharged) carry the same charge, their voltages add, and \(\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots\).

For two capacitors this becomes \(C_{eq} = \frac{C_1 C_2}{C_1 + C_2}\). The result is always smaller than the smallest part, as if the plates had been moved farther apart.

**Example:** Place 10 μF and 22 μF in series across 12 V. Then \(C_{eq} = 6.875\) μF and each holds \(Q = C_{eq}V = 82.5\) μC. The voltages are \(82.5/10 = 8.25\) V and \(82.5/22 = 3.75\) V, which total 12 V. The **smaller** capacitor takes the larger voltage, so ratings do not simply add unless the sharing is equal. High-voltage designs add balancing resistors for this reason.

!!! mascot-warning "Common Mistake: Mixing Up Series and Parallel Rules"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    Parallel capacitors **add**, like series resistors. Series capacitors use the **reciprocal** formula, like parallel resistors. Check your answer: a series result must be smaller than every part, and a parallel result larger than every part.

In the model below, set \(C_1 = 10\) μF and \(C_2 = 20\) μF with \(C_3\) switched off. Predict 6.67 μF in series and 30 μF in parallel, then switch \(C_3\) on and see which value rises and which falls.

#### Diagram: Capacitor Combinations

<div class="microsim-frame">
<iframe src="/circuits/sims/capacitor-combinations/main.html" title="Capacitors in series and parallel" width="100%" height="480px" scrolling="no"></iframe>
</div>

## 5.4 The Inductor

An **inductor** stores energy in a **magnetic field**. It is usually a coil of wire, sometimes wound on an iron or ferrite core. Current in the coil creates a magnetic flux. When the current changes, the flux changes, and that induces a voltage that opposes the change. This is Lenz’s law at work.

!!! mascot-definition "Sparky’s Definition — Inductance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Inductance \(L\) is the flux linkage a coil produces per ampere of its own current. Its unit is the henry (H). It sets the voltage for a given rate of current change: \(v_L = L\,di_L/dt\).

<div class="chapter-equation" markdown>

\[v_L = L \frac{di_L}{dt}\]

</div>

Again \(i_L\) enters the terminal marked positive for \(v_L\). Two consequences mirror the capacitor:

1. At DC steady state \(di/dt = 0\), so an ideal inductor has no voltage across it and behaves as a **short circuit**.
2. Inductor current cannot change instantaneously, because that would require infinite voltage.

**Example:** The current in a 10 mH inductor ramps from 0 to 0.5 A in 100 μs. The slope is 5000 A/s, so \(v_L = 0.010 \times 5000 = 50\) V during the ramp. Stop the ramp and hold 0.5 A, and the ideal voltage drops to zero.

For a long solenoid, geometry sets the inductance:

<div class="chapter-equation" markdown>

\[L \approx \mu_0 \mu_r \frac{N^2 A}{\ell}\]

</div>

Here \(\mu_0 = 4\pi \times 10^{-7}\) H/m, \(\mu_r\) is the relative permeability of the core, \(N\) the number of turns, \(A\) the cross-sectional area (m²) and \(\ell\) the coil length (m). With 100 turns, \(A = 1\) cm², \(\ell = 5\) cm and an air core, \(L \approx 25\) μH. Doubling the turns in the same length gives four times the inductance.

The sketch below shows how the inductor schematic symbol is drawn at different orientations. Compare its row of humps with the two plates of a capacitor symbol.

#### Diagram: Inductor Explorer

<div class="microsim-frame">
<iframe src="/circuits/sims/inductor/main.html" title="Inductor schematic symbols" width="100%" height="420px" scrolling="no"></iframe>
</div>

## 5.5 Energy Stored in an Inductor

Building up current in a coil takes work, because the source must push against the induced voltage. That work is not lost in an ideal inductor. It sits in the magnetic field while current flows.

!!! mascot-definition "Sparky’s Definition — Inductor Energy Storage"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    An inductor carrying current \(I\) stores energy \(E_L = \frac{1}{2}LI^2\) in its magnetic field, with \(E_L\) in joules, \(L\) in henrys and \(I\) in amperes.

<div class="chapter-equation" markdown>

\[E_L = \frac{1}{2} L I^2\]

</div>

The difference from a capacitor is important. A charged capacitor keeps its energy when you disconnect it. An inductor keeps its energy only while current flows, so interrupting the path forces that energy to go somewhere.

**Example:** A 10 mH inductor carrying 3 A stores \(\frac{1}{2}(0.010)(3)^2 = 45\) mJ. At 6 A it stores 180 mJ, four times as much.

**Example: a relay coil.** A 100 mH coil carries 50 mA and holds only 0.125 mJ. If a switch tried to stop that current in 1 μs, the ideal equation predicts

\[|v_L| = L\frac{\Delta i}{\Delta t} = 0.100 \times \frac{0.050}{1 \times 10^{-6}} = 5000\text{ V}\]

In practice an arc or a failing transistor limits the voltage first. A **flyback diode** across the coil (reverse biased during normal operation) gives the current a safe path while the energy dissipates.

!!! mascot-tip "Pro Tip: DC Steady-State Shortcuts"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    After all transients have died away, replace every ideal capacitor with a break and every ideal inductor with a wire. Solve the remaining resistor circuit, then compute the stored energy from the capacitor voltages and inductor currents.

The two storage elements are **duals**: swap voltage with current and \(C\) with \(L\).

| Property | Capacitor | Inductor |
|----------|-----------|----------|
| Stores energy in | Electric field | Magnetic field |
| Energy stored | \(\frac{1}{2}CV^2\) | \(\frac{1}{2}LI^2\) |
| V-I relation | \(i = C\,dv/dt\) | \(v = L\,di/dt\) |
| Cannot change instantly | Voltage | Current |
| At DC steady state | Open circuit | Short circuit |
| As frequency rises | Passes current more easily | Opposes current more strongly |

## 5.6 Inductors in Series and Parallel

When inductors do not share magnetic flux, they combine exactly like resistors.

### Inductors in Series

!!! mascot-definition "Sparky’s Definition — Inductors in Series"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Uncoupled series inductors carry the same current, and their inductances add: \(L_{eq} = L_1 + L_2 + L_3 + \cdots\).

The same \(di/dt\) passes through each coil, so each develops \(v_k = L_k\,di/dt\) and the voltages add.

**Example:** 10 mH and 22 mH in series give 32 mH. With current rising at 100 A/s, the voltages are 1.0 V and 2.2 V, for a total of 3.2 V.

At 0.5 A, the pair stores \(\frac{1}{2}(0.032)(0.5)^2 = 4\) mJ, which is the sum of 1.25 mJ in the first coil and 2.75 mJ in the second. Unlike series capacitors, the larger inductor takes the larger voltage. To keep the simple sum valid, mount the coils apart or at right angles so their fields do not link.

### Inductors in Parallel

!!! mascot-definition "Sparky’s Definition — Inductors in Parallel"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Uncoupled parallel inductors share the same voltage, and \(\frac{1}{L_{eq}} = \frac{1}{L_1} + \frac{1}{L_2} + \cdots\).

For two inductors, \(L_{eq} = \frac{L_1 L_2}{L_1 + L_2}\). Each branch current changes at \(v/L_k\), and the total rate of change is their sum, so the smallest inductor takes the largest share of the change.

**Example:** 10 mH in parallel with 40 mH gives \(L_{eq} = 8\) mH, smaller than either coil. With 4 V applied, the branch currents rise at 400 A/s and 100 A/s, and \(4/0.008 = 500\) A/s for the total.

Real windings have resistance, and at DC that resistance, not the inductance, decides how a steady current divides between parallel coils. Use the inductance formula for changing currents and the winding resistances for the final DC values.

## 5.7 Mutual Inductance

Place two coils near each other and some of the flux from one passes through the other. A changing current in the first coil then produces a voltage in the second, with no wire between them. This is the operating principle of the **transformer**, and of wireless phone chargers.

!!! mascot-definition "Sparky’s Definition — Mutual Inductance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Mutual inductance \(M\), in henrys, relates the voltage induced in one coil to the rate of change of current in another: \(v_2 = M\,di_1/dt\).

<div class="chapter-equation" markdown>

\[v_2 = M \frac{di_1}{dt}\]

</div>

This gives the open-circuit voltage of coil 2. Its sign depends on the winding directions, marked on schematics with **dots**: current increasing into the dotted end of coil 1 makes the dotted end of coil 2 positive. A steady DC current induces nothing.

**Example:** With \(M = 5\) mH and \(i_1\) rising at 200 A/s, \(v_2 = 0.005 \times 200 = 1\) V.

### Coupling Coefficient

!!! mascot-definition "Sparky’s Definition — Coupling Coefficient"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The coupling coefficient \(k\) is mutual inductance as a fraction of the largest value the two coils could have: \(k = M/\sqrt{L_1 L_2}\), with \(0 \le k \le 1\).

The value \(k = 0\) means no shared flux, and \(k = 1\) means all flux from each coil links the other. Iron-core power transformers come close to 1, while loosely coupled air-core coils can be far lower. **Example:** \(L_1 = 100\) mH, \(L_2 = 400\) mH and \(M = 150\) mH give \(k = 150/200 = 0.75\).

Coupling also changes a series connection:

<div class="chapter-equation" markdown>

\[L_{eq} = L_1 + L_2 \pm 2M\]

</div>

Use \(+2M\) when the fields aid and \(-2M\) when they oppose. The coils in the example measure 800 mH aiding and 200 mH opposing. Reversing one coil’s leads and subtracting the readings finds \(M = (800 - 200)/4 = 150\) mH.

In the model below, predict what happens to \(M\) and the induced voltage as you move the coils apart, then test an iron core. Press Start to animate the current.

#### Diagram: Mutual Inductance and Transformers

<div class="microsim-frame">
<iframe src="/circuits/sims/mutual-inductance/main.html" title="Mutual inductance between two coils" width="100%" height="480px" scrolling="no"></iframe>
</div>

## 5.8 Real vs. Ideal Components

So far each symbol has stood for one pure effect. A physical part has leads, windings and imperfect materials that add other effects.

!!! mascot-definition "Sparky’s Definition — Real vs. Ideal Components"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    An ideal component has exactly one property, such as pure capacitance. A real component is modeled as that ideal element plus smaller elements that represent its losses, stray fields and ratings.

| Part | Added element | Effect you notice |
|------|---------------|-------------------|
| Capacitor | Equivalent series resistance (ESR) | Heating and extra ripple voltage |
| Capacitor | Equivalent series inductance (ESL) | Stops acting capacitive at high frequency |
| Capacitor | Leakage resistance in parallel | Slow self-discharge |
| Inductor | Winding resistance (DCR) | DC voltage drop and heating |
| Inductor | Winding capacitance in parallel | Self-resonance |
| Inductor | Core losses | Heating, mostly in AC use |

**Example:** A capacitor with 0.1 Ω of ESR carrying 1 A RMS of ripple current drops 0.1 V RMS across that resistance and turns 0.1 W into heat. An ideal capacitor would do neither. Also keep parts within their voltage, current and temperature ratings, with margin (for example, operating at no more than 80% of the rated value).

### Parasitic Capacitance

!!! mascot-definition "Sparky’s Definition — Parasitic Capacitance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Parasitic capacitance is unintended capacitance between any two conductors at different voltages, such as neighboring turns, traces or breadboard rows.

It is usually a few picofarads, which is harmless at DC but important when voltages change quickly.

A 5 pF stray capacitance with a voltage changing at 1 V per nanosecond draws \(5 \times 10^{-12} \times 10^9 = 5\) mA that the schematic does not show. Shorter parallel runs and wider spacing reduce it. In a coil, it eventually takes over: above the **self-resonant frequency** (SRF) the part behaves like a capacitor. **Example:** a 10 mH inductor with 20 pF of winding capacitance has

\[f_{SRF} = \frac{1}{2\pi\sqrt{LC}} = \frac{1}{2\pi\sqrt{(0.010)(20 \times 10^{-12})}} \approx 356\text{ kHz}\]

[Chapter 7](../07-second-order-rlc-circuits/index.md) explains where this resonance formula comes from.

### Parasitic Inductance

!!! mascot-definition "Sparky’s Definition — Parasitic Inductance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Parasitic inductance is the unintended inductance of any current path, including component leads, wires and circuit board traces.

A rough rule is about 1 nH per millimeter of thin wire. **Example:** if the current through 10 nH changes by 1 A in 10 ns, the path develops \(10 \times 10^{-9} \times 1/(10 \times 10^{-9}) = 1\) V that no schematic shows. The same 10 nH as the ESL of a 100 nF capacitor gives an SRF of about 5.0 MHz. Above that frequency the capacitor acts like an inductor. Short leads and surface-mount chip capacitors reduce the problem, which is why bypass capacitors sit right beside the chip pins.

In the model below, predict which way the SRF moves when you raise the ESL, then hover over the plot to compare the real and ideal impedance.

#### Diagram: Real Capacitor Model

<div class="microsim-frame">
<iframe src="/circuits/sims/real-capacitor-model/main.html" title="Impedance of real and ideal capacitors" width="100%" height="480px" scrolling="no"></iframe>
</div>

## 5.9 Signal Fundamentals

Capacitors and inductors respond to change, so you need a vocabulary for signals that change. The most important one is the sinusoid:

<div class="chapter-equation" markdown>

\[v(t) = V_m \sin(\omega t + \phi)\]

</div>

Here \(V_m\) is the peak value in volts, \(\omega\) the angular frequency in rad/s, \(t\) the time in seconds and \(\phi\) the phase angle. Every voltage is measured from a stated reference node, usually ground.

| Parameter | Symbol | Meaning | Unit |
|-----------|--------|---------|------|
| Period | \(T\) | Time for one complete cycle | s |
| Frequency | \(f\) | Cycles per second, \(1/T\) | Hz |
| Angular frequency | \(\omega\) | \(2\pi f\) | rad/s |
| Peak value | \(V_m\) | Largest excursion from zero for a centered wave | V |
| Peak-to-peak | \(V_{pp}\) | Maximum minus minimum | V |
| Phase angle | \(\phi\) | Position in the cycle at \(t = 0\) | degrees or rad |

### Amplitude

!!! mascot-definition "Sparky’s Definition — Amplitude"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The amplitude of a sinusoid is its maximum departure from its center value. It is never negative and has the units of the signal.

Amplitude tells you how large the oscillation is, separately from how fast it is or where it starts. A real signal often oscillates about a nonzero level called the **DC offset**:

\[v(t) = V_{DC} + V_m \sin(\omega t)\]

The amplitude is still \(V_m\). The offset moves the whole wave up or down without changing its size.

```text
 v (volts)
  4.0 |     .-''-.                         <- maximum = offset + amplitude
      |   /        \
  2.5 |--/----------\-------------/------  <- offset (center line)
      |              \           /
  1.0 |                '-..-''             <- minimum = offset - amplitude
  0.0 +--------------------------------- t
```

To read amplitude from a trace, find the maximum and minimum:

<div class="chapter-equation" markdown>

\[V_m = \frac{v_{max} - v_{min}}{2} \qquad V_{DC} = \frac{v_{max} + v_{min}}{2}\]

</div>

**Worked example:** An oscilloscope shows a sine wave swinging between 1.0 V and 4.0 V. The amplitude is \((4.0 - 1.0)/2 = 1.5\) V and the offset is \((4.0 + 1.0)/2 = 2.5\) V. It is tempting to call 4.0 V the amplitude, but that is the maximum voltage relative to ground.

| Signal | Amplitude | Maximum | Minimum |
|--------|-----------|---------|---------|
| \(5\sin\omega t\) V | 5 V | +5 V | −5 V |
| \(-5\sin\omega t\) V | 5 V | +5 V | −5 V |
| \(2.5 + 1.5\sin\omega t\) V | 1.5 V | 4.0 V | 1.0 V |
| \(9 + 0.1\sin\omega t\) V | 0.1 V | 9.1 V | 8.9 V |

A minus sign in front of a sine does not make the amplitude negative. It is a 180° change of phase. The last row resembles a power supply with a little ripple: a large voltage with a small amplitude.

Amplitude matters in practice because circuits have limits. An amplifier powered between 0 V and 5 V cannot reproduce a 4 V amplitude, since that needs an 8 V swing. It flattens the tops of the wave, which is called **clipping**. In an audio signal, a larger amplitude generally means a louder sound, and clipping is heard as harsh distortion.

For a resistor, amplitude follows Ohm’s law at every instant: a 5 V amplitude across 1 kΩ produces a 5 mA current amplitude. Amplitude can describe current, sound pressure or any other oscillating quantity, so always give its unit.

**Worked example: amplitude and power.** A sine of 2 V amplitude across 1 kΩ has a current amplitude of 2 mA and delivers an average of \(V_m^2/2R = 2\) mW. Raise the amplitude to 4 V and the current amplitude doubles to 4 mA, but the average power becomes 8 mW. Power grows with the square of amplitude, so a modest increase in signal size can matter a great deal for a component’s heating.

**Try it:** set a function generator to a 1 kHz sine and view it on an oscilloscope. Change only the amplitude and confirm that the trace grows taller while the spacing of the peaks stays the same. Then change only the offset and watch the whole trace slide.

### Period

!!! mascot-definition "Sparky’s Definition — Period"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The period \(T\) of a periodic signal is the shortest time after which it repeats exactly: \(v(t + T) = v(t)\).

Period is measured in seconds, and in electronics usually in milliseconds (ms), microseconds (μs) or nanoseconds (ns). Measure it between any two matching points, such as two rising zero crossings or two positive peaks. Matching means same value **and** same direction of travel. A sine wave passes through zero twice per cycle, so the time between one crossing and the very next is only \(T/2\).

```text
      |<------------- T ------------->|
      .-.                             .-.
     /   \                           /   \
----/-----\-------------------------/-----\----
           \                       /
            '---------------------'
```

The landmarks inside one cycle of \(V_m\sin\omega t\) are evenly spaced quarters:

| Time | \(0\) | \(T/4\) | \(T/2\) | \(3T/4\) | \(T\) |
|------|-------|---------|---------|----------|-------|
| Voltage | 0 | \(+V_m\) | 0 | \(-V_m\) | 0 |
| Heading | rising | peak | falling | trough | rising |

So a positive peak and the next negative peak are half a period apart.

On an oscilloscope, count horizontal divisions for one cycle and multiply by the time-per-division setting.

**Worked example:** One cycle spans 4 divisions at 50 μs per division. Then

\[T = 4 \times 50\ \mu\text{s} = 200\ \mu\text{s}\]

For better accuracy, measure several cycles and divide. If 10 cycles span 2.00 ms, then \(T = 200\) μs, and any error in placing the cursor is divided by ten.

**Worked example: finding the period from an equation.** For \(v(t) = 3\sin(500\pi t)\) V, the pattern repeats when the angle advances by \(2\pi\). Setting \(500\pi T = 2\pi\) gives \(T = 4\) ms. A phase angle or DC offset would not change this.

**Worked example: setting up a scope.** To view about two cycles of a 2.5 kHz signal across 10 horizontal divisions, first find \(T = 0.4\) ms. Two cycles last 0.8 ms, or 80 μs per division. Choose the nearest convenient setting, 100 μs per division, and expect each cycle to cover 4 divisions. If the trace shows a different count, either the signal or your setting is not what you thought.

| Signal | Typical period |
|--------|----------------|
| 60 Hz power line | 16.7 ms |
| 50 Hz power line | 20 ms |
| 440 Hz musical note A | 2.27 ms |
| 1 kHz test tone | 1 ms |
| 1 MHz clock | 1 μs |

The period is the yardstick for deciding what “fast” means in a circuit. A capacitor that takes 1 ms to charge looks sluggish next to a 1 μs cycle and nearly instantaneous next to a 1 s cycle. [Chapter 6](../06-transient-analysis-rc-rl/index.md) makes that comparison precise with a circuit’s time constant.

Period applies to any repeating waveform, including square, triangle and pulse trains. A single click or a switch-on transient never repeats, so it has a duration but no period. When two tones are added, the combined wave repeats only when both finish whole numbers of cycles together: periods of 2 ms and 3 ms give a combined period of 6 ms.

### Frequency

!!! mascot-definition "Sparky’s Definition — Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Frequency \(f\) is the number of complete cycles per second. Its unit is the hertz (Hz), where 1 Hz means one cycle per second.

<div class="chapter-equation" markdown>

\[f = \frac{1}{T} \qquad T = \frac{1}{f}\]

</div>

Period tells you how long one cycle takes, and frequency tells you how many fit into a second. They carry the same information. A factor of ten up in one is a factor of ten down in the other. Convert prefixes before dividing: a period in milliseconds gives a frequency in kilohertz, a period in microseconds gives megahertz, and a period in nanoseconds gives gigahertz.

**Worked example:** A trace shows 25 cycles in 5 ms. The frequency is

\[f = \frac{25}{0.005\text{ s}} = 5000\text{ Hz} = 5\text{ kHz}\]

and the period is \(1/5000 = 0.2\) ms.

Frequency matters because capacitors and inductors respond to rate of change. For the same amplitude, a faster sine has a steeper slope. With a sinusoidal voltage of amplitude \(V_m\) across a capacitor, the steepest slope is \(2\pi f V_m\), so the current amplitude is \(2\pi f C V_m\):

| Frequency | Period | Current amplitude in 1 μF with 1 V amplitude |
|-----------|--------|----------------------------------------------|
| 50 Hz | 20 ms | 0.314 mA |
| 1 kHz | 1 ms | 6.28 mA |
| 100 kHz | 10 μs | 628 mA |

The last row assumes an ideal capacitor and a source able to supply that current. A resistor, by contrast, draws the same current amplitude at all three frequencies in the ideal model. That difference is the basis of every filter you will design.

Frequency also sorts signals by their job:

| Signal family | Typical frequencies |
|---------------|---------------------|
| DC (no cycles) | 0 Hz |
| Power lines | 50 or 60 Hz |
| Audio | 20 Hz to 20 kHz |
| FM broadcast radio | about 88 to 108 MHz |
| Wi-Fi | gigahertz |

Where a signal sits decides which component imperfections matter.

Very low frequencies bring their own difficulty: at 0.1 Hz one cycle lasts 10 s, so measurements take patience and capacitors have time to leak. A breadboard that behaves well at audio frequencies may distort a signal at tens of megahertz, because the parasitic elements of Section 5.8 are no longer negligible.

**Worked example: cycles in a time window.** How many cycles of a 440 Hz tone occur in 50 ms? Multiply frequency by time: \(440 \times 0.050 = 22\) cycles.

**Try it:** drive a small speaker or headphone at a low level from a function generator. Raise the frequency while leaving the amplitude setting alone. The pitch rises as the period shown on an oscilloscope shrinks. Doubling the frequency raises the pitch by one octave.

A sine wave has exactly one frequency. A square wave repeats at a fundamental frequency but also contains higher ones, which [Chapter 14](../14-signals-audio-lab/index.md) explores.

### Angular Frequency

!!! mascot-definition "Sparky’s Definition — Angular Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Angular frequency \(\omega\) is the rate at which the sinusoid’s angle advances, in radians per second: \(\omega = 2\pi f = 2\pi/T\).

Picture a point moving steadily around a circle of radius \(V_m\). Its height above the center traces out a sine wave. One trip around the circle is one cycle, which is \(2\pi\) radians. A point making \(f\) trips each second therefore sweeps through \(2\pi f\) radians each second.

Doubling \(\omega\) makes the point circle twice as fast, halving the period without changing the radius, which is the amplitude.

```text
          . - .                     height of the point plotted against time
       .         .   P                 .-.
      .        /     .  - - - - - >   /   \
      .      O--------.              /     \           /
      .   angle = wt  .                     \         /
       .             .                       '-------'
          ' - '
```

The argument of the sine, \(\omega t\), is an angle: radians per second times seconds. Since a radian is a ratio of lengths, \(\omega\) is often written with the unit s⁻¹, but writing rad/s helps keep it distinct from hertz.

**Worked example:** For \(v(t) = 8\sin(377t)\) V, the angular frequency is 377 rad/s. So \(f = 377/2\pi = 60.0\) Hz and \(T = 16.7\) ms. At \(t = 2\) ms the angle is \(377 \times 0.002 = 0.754\) rad, and \(v = 8\sin(0.754) = 5.48\) V.

Engineers use \(\omega\) because calculus becomes clean. The derivative of \(V_m\sin\omega t\) is \(\omega V_m\cos\omega t\), with no extra constants. Therefore:

- A capacitor’s current amplitude is \(I_m = \omega C V_m\).
- An inductor’s voltage amplitude is \(V_m = \omega L I_m\).

**Worked example:** A 10 mH inductor carries a 1 kHz sinusoidal current of amplitude 10 mA. First, \(\omega = 2\pi(1000) = 6283\) rad/s. Then

\[V_m = \omega L I_m = 6283 \times 0.010 \times 0.010 = 0.628\text{ V}\]

At 10 kHz the same current needs 6.28 V.

The products \(\omega L\) and \(1/\omega C\) both have the unit ohm. They are the **reactances** that [Chapter 9](../09-phasors-complex-impedance/index.md) builds into impedance.

| \(f\) | \(\omega\) | \(\omega L\) for 10 mH | \(1/\omega C\) for 1 μF |
|-------|------------|------------------------|-------------------------|
| 60 Hz | 377 rad/s | 3.77 Ω | 2.65 kΩ |
| 159.2 Hz | 1000 rad/s | 10 Ω | 1 kΩ |
| 1 kHz | 6283 rad/s | 62.8 Ω | 159 Ω |
| 20 kHz | 125,664 rad/s | 1.26 kΩ | 7.96 Ω |

Read down the last two columns: the inductor opposes current more as \(\omega\) rises, and the capacitor less.

**Worked example: working backwards.** At what frequency does a 1 μF capacitor have a reactance of 100 Ω? Solve \(1/\omega C = 100\) to get \(\omega = 10{,}000\) rad/s, then divide by \(2\pi\): \(f \approx 1.59\) kHz.

!!! mascot-warning "Common Mistake: Using ω Where f Belongs"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    In \(\sin(377t)\), the number 377 is \(\omega\), not the frequency in hertz. Confusing them makes an answer wrong by a factor of 6.28. Set your calculator to radian mode when you evaluate \(\sin(\omega t)\).

### Peak Value

!!! mascot-definition "Sparky’s Definition — Peak Value"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The peak value \(V_p\) is the largest magnitude a signal reaches, measured from zero. For a sinusoid centered on zero, \(V_p = V_m\), its amplitude.

When a DC offset is present, peak and amplitude differ. The signal \(2.5 + 1.5\sin\omega t\) V has an amplitude of 1.5 V but reaches 4.0 V. Insulation, capacitor voltage ratings and input limits care about that 4.0 V.

**Worked example:** A sine source \(v(t) = 12\sin\omega t\) V drives 100 Ω. The peak current is \(12/100 = 0.12\) A. The peak instantaneous power is

\[p_{peak} = \frac{V_p^2}{R} = \frac{12^2}{100} = 1.44\text{ W}\]

The average power is half of that, 0.72 W, because the voltage is below its peak for almost the whole cycle. A 1 W resistor covers the average here, though 2 W gives a more comfortable margin.

**Worked example: an input limit.** A sensor signal is \(1 + 3\sin\omega t\) V relative to ground, and it feeds an input that tolerates 0 V to 3.3 V. The amplitude of 3 V sounds as if it might fit, but the signal runs from −2 V to +4 V. It breaks both limits. Always add the offset to the amplitude, then subtract it too, before connecting a signal to a chip.

**Worked example: rating a capacitor.** A supply is labelled 12 V AC. That is an RMS figure, so the peak is \(12\sqrt{2} \approx 17.0\) V. A capacitor rated 16 V would be overstressed, while a 25 V part leaves margin. Lightly loaded transformers can read higher than their label, which adds to the case for margin.

The same peak value means different things for different waveforms. All of these are centered on zero:

| Waveform | Peak | RMS | Average of the magnitude |
|----------|------|-----|--------------------------|
| Sine | \(V_p\) | \(0.707V_p\) | \(0.637V_p\) |
| Square | \(V_p\) | \(V_p\) | \(V_p\) |
| Triangle | \(V_p\) | \(0.577V_p\) | \(0.500V_p\) |

The ratio of peak to RMS is called the **crest factor**: 1.41 for a sine, 1 for a square wave and 1.73 for a triangle. Short, tall pulses have a high crest factor, so a modest meter reading can hide a large peak. For example, a signal at 10 V for 1% of the time and zero otherwise has an RMS value of only 1 V, yet every part must survive 10 V.

An oscilloscope shows peaks directly, while most multimeter AC ranges report RMS. Peak values can be negative in direction too: an unsymmetrical signal may reach +3 V and −8 V, and then the peak magnitude is 8 V. Check both extremes against a component’s limits, especially for polarized capacitors, which must not be driven backwards.

**Try it:** feed a low-voltage sine wave to an oscilloscope and a multimeter at the same time. Predict the meter reading as 0.707 times the peak seen on the screen. Then switch the generator to a square wave with the same peak and compare both readings again. Use a frequency within the meter’s rated AC range.

### Peak-to-Peak Value

!!! mascot-definition "Sparky’s Definition — Peak-to-Peak Value"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The peak-to-peak value \(V_{pp}\) is the difference between a signal’s maximum and minimum. For any sinusoid, \(V_{pp} = 2V_m\).

It is the easiest amplitude measure to read from an oscilloscope, because you only need the vertical distance from the bottom of the trace to the top. A DC offset does not change it.

**Example:** A trace covers 6 divisions at 0.5 V per division, so \(V_{pp} = 3.0\) V and \(V_m = 1.5\) V. If it is a sine wave, the RMS value of its changing part is \(1.5/\sqrt{2} = 1.06\) V.

Signal generators often ask for \(V_{pp}\), and textbooks often state \(V_m\). Confusing the two produces a factor-of-two error.

### Phase Angle

!!! mascot-definition "Sparky’s Definition — Phase Angle"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The phase angle \(\phi\) in \(V_m\sin(\omega t + \phi)\) states where in its cycle the sinusoid is at \(t = 0\), relative to the reference \(\sin\omega t\).

A positive \(\phi\) shifts the wave earlier in time, so the signal **leads** the reference. A negative \(\phi\) shifts it later, so it **lags**. You can see this from the starting value \(v(0) = V_m\sin\phi\):

| \(\phi\) | \(v(0)\) for \(V_m = 10\) V | Compared with the reference |
|----------|-----------------------------|-----------------------------|
| 0° | 0 V, rising | In phase |
| +30° | +5 V, rising | Leads by 30° |
| +90° | +10 V, at a peak | Leads by a quarter cycle (a cosine) |
| −30° | −5 V, rising | Lags by 30° |
| 180° | 0 V, falling | Inverted |

A phase angle converts to a time offset through the period, since 360° corresponds to \(T\):

<div class="chapter-equation" markdown>

\[\Delta t = \frac{\phi}{360^\circ}\,T = \frac{\phi}{360^\circ f}\]

</div>

**Worked example:** For \(v(t) = 10\sin(2\pi \cdot 1000t + 30^\circ)\) V, the value at \(t = 0\) is \(10\sin 30^\circ = 5\) V. The time offset is \(30/(360 \times 1000) = 83.3\) μs. The signal reaches its rising zero crossing 83.3 μs before the reference does.

Notice that \(\omega t\) is in radians while \(\phi\) is often written in degrees. Convert before adding in a calculator: \(30^\circ = \pi/6\) rad.

Because a cosine is a sine advanced by 90°, \(V_m\cos\omega t = V_m\sin(\omega t + 90^\circ)\). Phase angles that differ by 360° describe the same signal, so \(270^\circ\) and \(-90^\circ\) are identical. A phase angle has meaning only once you have chosen the reference: moving the instant you call \(t = 0\) changes every phase angle by a corresponding amount, but leaves the differences between signals alone.

**Worked example: comparing two signals.** Let \(v_1 = 4\sin(\omega t + 70^\circ)\) V and \(v_2 = 2\sin(\omega t - 20^\circ)\) V at the same frequency. The difference is \(70 - (-20) = 90^\circ\), so \(v_1\) leads \(v_2\) by a quarter cycle. When \(v_1\) is at its peak, \(v_2\) is crossing zero. The different amplitudes do not affect the phase relationship.

Phase is where energy storage shows itself. In sinusoidal steady state, ideal components behave as follows:

| Component | Current compared with its voltage |
|-----------|-----------------------------------|
| Resistor | In phase |
| Capacitor | Current leads by 90° |
| Inductor | Current lags by 90° |

These follow from differentiating a sine, which gives a cosine. For a capacitor, current is greatest while the voltage is crossing zero, because that is when the voltage changes fastest. At the voltage peak the slope is zero, so the current is zero. The memory aid “ELI the ICE man” says voltage (E) comes before current in an inductor (L), and current comes before voltage in a capacitor (C). [Chapter 9](../09-phasors-complex-impedance/index.md) turns these angles into complex numbers.

### Phase Shift

!!! mascot-definition "Sparky’s Definition — Phase Shift"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Phase shift is the difference in phase between two sinusoids of the same frequency, such as a circuit’s output and input: \(\Delta\phi = \phi_{out} - \phi_{in}\).

On a two-channel oscilloscope, measure the time between matching zero crossings and convert with \(|\Delta\phi| = 360^\circ \times \Delta t / T\). The sign is negative if the output crosses later than the input.

**Example:** At 500 Hz (\(T = 2\) ms), the output rises through zero 0.25 ms after the input. The phase shift is \(-360 \times 0.25/2 = -45^\circ\), so the output lags.

A single phase shift cannot be defined between signals of different frequencies, because their alignment keeps changing.

### RMS Value

!!! mascot-definition "Sparky’s Definition — RMS Value"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The root mean square (RMS) value of a periodic voltage is the DC voltage that would deliver the same average power to the same resistor. Square the signal, take the mean over one period, then take the square root.

For a sinusoid centered on zero, the mean of \(\sin^2\) is one half, so

<div class="chapter-equation" markdown>

\[V_{rms} = \frac{V_m}{\sqrt{2}} \approx 0.707 V_m\]

</div>

This shortcut is for sine waves only. RMS values let you reuse the DC power formulas: \(P_{avg} = V_{rms}^2/R = I_{rms}^2 R\).

**Worked example:** A 10 V peak sine drives 100 Ω. Then \(V_{rms} = 7.07\) V and \(P_{avg} = 7.07^2/100 = 0.500\) W. A 7.07 V DC source would heat the resistor just as much.

**Worked example:** US household voltage is nominally 120 V RMS, so its peak is \(120\sqrt{2} \approx 170\) V.

For a sine riding on a DC level, the two parts combine as squares:

\[V_{rms} = \sqrt{V_{DC}^2 + \frac{V_m^2}{2}}\]

For \(2.5 + 1.5\sin\omega t\) V this gives 2.72 V, not \(2.5 + 1.06\) V.

A **true-RMS** meter computes the value properly for distorted waves, within its bandwidth. Many basic meters measure an average and scale it, which is correct only for sine waves. Check whether your AC range also includes any DC component; many exclude it.

!!! danger "Mains voltage can kill"
    Do not probe or build circuits connected directly to household power. Use low-voltage, isolated sources for every experiment in this chapter.

### Average Value

!!! mascot-definition "Sparky’s Definition — Average Value"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The average value of a periodic signal is its area over one period divided by the period: \(V_{avg} = \frac{1}{T}\int_0^T v(t)\,dt\). It is the DC component of the signal.

A sine centered on zero averages to zero, because the negative half cancels the positive half. It still delivers power, which is why average value and RMS value answer different questions. Average tells you the net DC level. RMS tells you the heating effect.

Rectifying a signal changes its average. **Half-wave** rectification removes the negative halves, and **full-wave** rectification flips them positive.

| Waveform (10 V peak, ideal diodes) | Average | RMS |
|-------------------------------------|---------|-----|
| Pure sine | 0 V | 7.07 V |
| Half-wave rectified sine, \(V_p/\pi\) | 3.18 V | 5.00 V |
| Full-wave rectified sine, \(2V_p/\pi\) | 6.37 V | 7.07 V |

**Worked example:** A digital output switches between 0 V and 5 V and is high 30% of each period. This is pulse-width modulation. The average is \(0.30 \times 5 = 1.5\) V, while the RMS value is \(\sqrt{0.30 \times 5^2} = 2.74\) V. A DC voltmeter reads near 1.5 V if the switching is much faster than the meter responds. An LED or motor driver uses this to adjust the average current without a variable supply.

Real diodes drop some voltage, so measured rectifier averages are a little lower than the ideal values in the table.

## 5.10 The Decibel Scale

Audio and radio signals span enormous ranges, and amplifier stages multiply their gains one after another. A logarithmic scale turns those huge ratios into small numbers and turns multiplication into addition.

!!! mascot-definition "Sparky’s Definition — Decibel"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The decibel (dB) expresses the ratio of two powers on a logarithmic scale: \(\text{dB} = 10\log_{10}(P_2/P_1)\). It has no physical unit and always compares a value with a reference.

<div class="chapter-equation" markdown>

\[\text{dB} = 10 \log_{10}\left(\frac{P_2}{P_1}\right)\]

</div>

Because \(P = V^2/R\), squaring moves in front of the logarithm as a factor of two:

<div class="chapter-equation" markdown>

\[\text{dB} = 20 \log_{10}\left(\frac{V_2}{V_1}\right)\]

</div>

The voltage form equals the power ratio only when both voltages appear across **equal resistances**. It is widely used to describe voltage gain even when impedances differ, but then it is not the power gain. Use RMS for both voltages, or peak for both, and never one of each. The same factor of 20 applies to current ratios.

| dB | Power ratio | Voltage ratio |
|----|-------------|---------------|
| +20 | ×100 | ×10 |
| +10 | ×10 | ×3.16 |
| +6 | ×3.98 (about 4) | ×1.995 (about 2) |
| +3 | ×1.995 (about 2) | ×1.41 |
| 0 | ×1 | ×1 |
| −3 | ×0.501 (about ½) | ×0.708 |
| −20 | ×0.01 | ×0.1 |

Negative values mean loss or attenuation, not a negative voltage.

**Worked example:** An amplifier turns a 25 mV RMS input into 2.0 V RMS. The voltage gain is \(2.0/0.025 = 80\), or

\[20\log_{10}(80) = 38.1\text{ dB}\]

**Worked example:** Three stages have gains of +26 dB, −10 dB and +14 dB. The total is \(26 - 10 + 14 = 30\) dB. As a voltage ratio that is \(10^{30/20} = 31.6\). Multiplying the three separate ratios gives the same answer with more work. This assumes each gain was measured with the next stage connected.

To go from decibels back to a ratio, undo the logarithm: \(P_2/P_1 = 10^{\text{dB}/10}\) and \(V_2/V_1 = 10^{\text{dB}/20}\).

Adding a named reference turns a ratio into a level:

| Unit | Reference (0 dB point) |
|------|------------------------|
| dBm | 1 mW |
| dBV | 1 V RMS |
| dBu | 0.775 V RMS |
| dB SPL | 20 μPa sound pressure RMS |

For example, 1 W is \(10\log_{10}(1000) = 30\) dBm.

**Worked example: levels in dBm.** A source delivers 20 dBm. That is \(1\text{ mW} \times 10^{20/10} = 100\) mW. After a cable that loses 3 dB, the level is 17 dBm, or about 50 mW. Notice that you subtract a loss in dB from a level in dBm and get another level in dBm. You should not add two absolute levels together, because that would multiply two powers.

You will meet −3 dB constantly. It is the **half-power point**, where the voltage has fallen to \(1/\sqrt{2}\) of its midband value. [Chapter 11](../11-frequency-response-bode/index.md) uses it to define the edges of a filter’s passband.

In the model below, predict the voltage ratio for +6 dB, then switch between voltage and power mode and explain why the results differ.

#### Diagram: Decibel Scale Explorer

<div class="microsim-frame">
<iframe src="/circuits/sims/decibel-scale/main.html" title="Decibel and ratio calculator" width="100%" height="480px" scrolling="no"></iframe>
</div>

### Human Hearing Range

!!! mascot-definition "Sparky’s Definition — Human Hearing Range"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The human hearing range is the span of sound frequencies and levels people can detect, conventionally about 20 Hz to 20 kHz for a healthy young listener.

That frequency span is a ratio of 1000: three decades, or about ten **octaves**, where an octave is a doubling of frequency. In air at about 343 m/s, the wavelengths run from about 17 m at 20 Hz to 1.7 cm at 20 kHz.

The limits are not sharp. They differ between people, and the upper limit usually falls with age. Sensitivity also varies across the range. The ear is most sensitive at roughly 2 to 5 kHz, so a low bass tone needs much more sound pressure than a mid-frequency tone to seem equally loud.

Level spans an even wider range. From the threshold of hearing to the threshold of pain is roughly 120 dB, an intensity ratio of \(10^{12}\).

**Worked example:** The threshold reference is 20 μPa. A sound of 60 dB SPL has a pressure of

\[p = 20\ \mu\text{Pa} \times 10^{60/20} = 20\text{ mPa}\]

This is 1000 times the reference pressure and one million times its intensity. A logarithmic scale also matches the way loudness is perceived better than a linear one, although loudness and decibels are not the same thing.

!!! mascot-warning "Protect Your Hearing"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }

    Long exposure to loud sound, commonly taken as about 85 dBA and above for a working day, can damage hearing permanently. Turn the volume down before putting on headphones to test a circuit.

### Audio Frequency Range

!!! mascot-definition "Sparky’s Definition — Audio Frequency Range"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The audio frequency range is the band of electrical signal frequencies that correspond to audible sound, nominally 20 Hz to 20 kHz.

Hearing describes a listener. The audio range is the design target for microphones, amplifiers and speakers. Circuits are often designed to stay flat somewhat beyond its edges, so that the gain has not already dropped at 20 Hz or 20 kHz.

The boundaries between the sub-bands below are conventions, not strict standards:

| Band | Approximate range | What it carries |
|------|-------------------|-----------------|
| Sub-bass | 20–60 Hz | Deep rumble |
| Bass | 60–250 Hz | Kick drum, bass guitar |
| Midrange | 250 Hz–4 kHz | Most speech information and melody |
| Treble | 4–20 kHz | Cymbals, sibilance, brightness |

Traditional telephone channels pass only about 300 Hz to 3.4 kHz, which keeps speech understandable while sounding thin.

**Worked example:** A 1 V amplitude sine appears across an ideal 1 μF capacitor. Using \(I_m = 2\pi fCV_m\), the current amplitude is 0.126 mA at 20 Hz and 126 mA at 20 kHz. The same part behaves very differently at the two ends of the audio range, a ratio of 1000. That is why a capacitor can steer treble to a tweeter while holding back bass.

The periods run from 50 ms down to 50 μs. [Chapter 14](../14-signals-audio-lab/index.md) puts these numbers to work in the lab.

## 5.11 Chapter Summary

- Capacitors: \(i = C\,dv/dt\) and \(E = \frac{1}{2}CV^2\). Open at DC steady state. Voltage cannot jump. Parallel values add; series values combine by reciprocals.
- Inductors: \(v = L\,di/dt\) and \(E = \frac{1}{2}LI^2\). Short at DC steady state. Current cannot jump. Series values add; parallel values combine by reciprocals (without coupling).
- Coupled coils: \(v_2 = M\,di_1/dt\), \(k = M/\sqrt{L_1L_2}\), and \(L_{eq} = L_1 + L_2 \pm 2M\) in series.
- Real parts have ESR, ESL, leakage, winding resistance, parasitic capacitance and core losses.
- Signals: \(v(t) = V_m\sin(\omega t + \phi)\), \(\omega = 2\pi f = 2\pi/T\), \(V_{pp} = 2V_m\), and for a centered sine \(V_{rms} = V_m/\sqrt{2}\) with zero average.
- Decibels: 10 log for power ratios and 20 log for voltage ratios across equal resistances.

## 5.12 Self-Check

??? question "1. A 47 μF and a 100 μF capacitor are in series. Is the result above or below 47 μF, and what is it?"
    Below, because a series combination is smaller than every part: \(47 \times 100/147 = 32.0\) μF.

??? question "2. Why does opening a switch in an inductive circuit cause a spike, while opening one in a capacitor circuit leaves a steady voltage?"
    Inductor current cannot jump, so the coil raises its voltage to keep current flowing. Capacitor voltage cannot jump, and with no current path it simply stays charged.

??? question "3. A signal is 2 + 3 sin(2000πt) V. Find the frequency, amplitude, peak-to-peak and average values."
    \(f = 2000\pi/2\pi = 1\) kHz, amplitude 3 V, \(V_{pp} = 6\) V, and average 2 V. It swings from −1 V to +5 V.

??? question "4. What is the RMS value of the signal in question 3?"
    \(\sqrt{2^2 + 3^2/2} = \sqrt{8.5} = 2.92\) V.

??? question "5. A filter output is 0.5 V when its input is 2 V. What is the gain in decibels?"
    \(20\log_{10}(0.25) = -12.0\) dB. The negative sign means the voltage was attenuated.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (25)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Parallel Plate Capacitor | 1 |
| Capacitor Energy Storage | 13 |
| Capacitors in Series | 1 |
| Capacitors in Parallel | 2 |
| Inductor Energy Storage | 13 |
| Inductors in Series | 1 |
| Inductors in Parallel | 1 |
| Mutual Inductance | 2 |
| Coupling Coefficient | 1 |
| Parasitic Capacitance | 1 |
| Parasitic Inductance | 1 |
| Real vs Ideal Components | 3 |
| Amplitude | 637 |
| Period | 3,683 |
| Frequency | 3,610 |
| Angular Frequency | 2,857 |
| Phase Angle | 414 |
| Phase Shift | 1 |
| Peak Value | 227 |
| Peak-to-Peak Value | 1 |
| RMS Value | 110 |
| Average Value | 114 |
| Human Hearing Range | 20 |
| Audio Frequency Range | 19 |
| Decibel | 221 |

</details>

</div>
