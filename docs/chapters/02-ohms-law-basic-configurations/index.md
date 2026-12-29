---
title: Chapter 2 — Ohm's Law and Basic Circuit Configurations
description: Master Ohm's Law and learn to analyze series, parallel, and combined circuits
generated_by: claude skill chapter-content-generator
date: 2026-01-30
version: 0.04
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 2 — Ohm's Law and Basic Circuit Configurations

<div data-tts-summary="true" markdown>

Why does a battery deliver four times as much current when you move two identical resistors from series to parallel? You can predict the difference with Ohm’s law and two rules for combining resistances.

**Learning goals**

- Use Ohm’s law and the power equations to find a resistor’s current, voltage and dissipation, and choose a safe power rating.
- Reduce series, parallel and combined resistor networks to an equivalent resistance, then find each voltage and current.
- Calculate voltage and current dividers, and read a resistor’s color code and tolerance.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md): charge, voltage, current, power, resistance, Ohm’s law, nodes, branches and SI units.

## 2.1 The Resistor: Your First Real Component

Before we can talk about Ohm's Law, we need to understand the humble **resistor** — the most common component in electronics. Every circuit you'll ever build will probably have at least one.

A resistor is a component that opposes the flow of electric current. Think of it like a narrow section in a water pipe: water (current) can still flow through, but the narrow section (resistance) limits how much can pass for a given pressure (voltage).

Resistors serve several critical functions:

- Limiting current to protect sensitive components
- Dividing voltage to create reference levels
- Converting electrical energy to heat (sometimes intentionally!)
- Setting operating points in amplifier circuits

| Parameter | Symbol | Unit | Typical Range |
|-----------|--------|------|---------------|
| Resistance | R | Ohms (Ω) | 0.1Ω to 10MΩ |
| Power Rating | P | Watts (W) | 0.125W to 2W (common) |
| Tolerance | — | Percent (%) | ±1% to ±10% |
| Temperature Coefficient | TC | ppm/°C | ±50 to ±200 |

### Physical Construction

Real resistors come in various forms, but the most common type you'll encounter in lab is the **carbon film** or **metal film** resistor. These cylindrical components have colored bands that encode their resistance value — a system we'll decode shortly.

#### Diagram: Resistor Physical Structure

<div class="microsim-frame">
<iframe src="/circuits/sims/resistor-physical-structure/main.html" width="100%" height="450px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:820px; height:auto; aspect-ratio:820/450;"></iframe>
</div>

---

## 2.2 Ohm's Law: The E = mc² of Circuits

If physics has \(E = mc^2\), then electrical engineering has Ohm's Law. It's equally fundamental, considerably more practical for everyday use, and thankfully much easier to derive.

Georg Simon Ohm discovered this relationship in 1827, and engineers have been grateful ever since.

!!! mascot-definition "Sparky’s Definition — Ohm's Law"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Ohm's Law states that the voltage \(V\) across a resistor is directly proportional to the current \(I\) through it, with the constant of proportionality being the resistance \(R\): \(V = IR\). This relationship holds for any **ohmic** (linear) component — one whose resistance remains constant regardless of the applied voltage or current.

<div class="chapter-equation" markdown>

**Ohm's Law**

$$V = I \cdot R$$

where \(V\) is the voltage across the resistor (volts), \(I\) is the current through the resistor (amperes), and \(R\) is the resistance (ohms).

</div>

This deceptively simple equation tells us that voltage and current are directly proportional when resistance is constant. Double the voltage? Double the current. It's beautifully linear.

!!! tip "The Three Forms of Ohm's Law"
    Ohm's Law can be rearranged to solve for any variable:

    - \(V = I \cdot R\) (find voltage)
    - \(I = V / R\) (find current)
    - \(R = V / I\) (find resistance)

    Memorize all three forms. You'll use them constantly.

### The Ohm's Law Triangle

Many students find the "Ohm's Law Triangle" helpful for remembering the three forms. Cover the variable you want to find, and the remaining two show you the formula.

#### Diagram: Ohm's Law Triangle

<div class="microsim-frame">
<iframe src="/circuits/sims/ohms-triangle/main.html" width="100%" height="565px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden; height:min(565px, calc(118vw - 70px));"></iframe>
</div>

### Applying Ohm's Law: A Simple Example

Suppose you have a 9V battery connected to a 1000Ω (1kΩ) resistor. How much current flows?

\[
\begin{aligned}
I &= \frac{V}{R} = \frac{9\text{ V}}{1000\,\Omega} \\
  &= 0.009\text{ A} = 9\text{ mA}
\end{aligned}
\]

Nine milliamps. That's enough current to light an LED, run a small sensor, or power a microcontroller's GPIO pin.

#### Diagram: Ohm's Law Calculator

<div class="microsim-frame">
<iframe src="/circuits/sims/ohms-law-calculator/main.html" width="100%" height="500px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:820px; height:auto; aspect-ratio:820/500;"></iframe>
</div>

---

## 2.3 Power in Resistive Circuits

Current flowing through a resistor converts electrical energy into heat. The rate of this energy conversion is **power**, measured in watts (W). This matters because resistors have power ratings — exceed them, and you'll get a dramatic (and smoky) demonstration of why specifications exist.

<div class="chapter-equation" markdown>

$$P = V \cdot I = I^2 \cdot R = \frac{V^2}{R}$$

Use whichever form is most convenient given the known quantities.

</div>

| Known Quantities | Formula to Use |
|------------------|----------------|
| V and I | \(P = V \cdot I\) |
| I and R | \(P = I^2 \cdot R\) |
| V and R | \(P = V^2 / R\) |

### Component Power Rating and Derating

Every resistor has a **power rating** — the maximum power it can safely dissipate without damage. Common values are 1/8W, 1/4W, 1/2W, and 1W for through-hole resistors. A resistor will happily try to dissipate whatever power you throw at it — exceed the rating and you'll see discoloration, smell burning, and eventually witness component failure.

Smart engineers practice **derating** — operating a component below its maximum specifications to improve reliability and lifespan. A common rule of thumb: derate to 50–70% of the rated maximum. If your calculation shows 0.4W dissipation, use a 1W resistor, not a 1/2W unit right at the edge.

!!! mascot-tip "Pro Tip: Always Derate Resistors"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Never select a resistor with a power rating that exactly matches your calculated dissipation. If your circuit dissipates 0.3 W, a 1/4 W (0.25 W) resistor will fail, and a 1/2 W unit running at 60% is borderline. Pick the next standard rating that gives you at least 2× headroom — in this case, a 1 W resistor. Your circuit will run cooler, the resistor will last longer, and you'll thank yourself when you revisit the design years later.

---

## 2.4 Resistor Color Codes and Tolerance

Those colored bands on resistors aren't decorative — they encode the resistance value. Learning to read them is like learning a secret language, except the secret is just "how many ohms."

| Color | Digit | Multiplier | Tolerance |
|-------|-------|------------|-----------|
| Black | 0 | ×1 | — |
| Brown | 1 | ×10 | ±1% |
| Red | 2 | ×100 | ±2% |
| Orange | 3 | ×1k | — |
| Yellow | 4 | ×10k | — |
| Green | 5 | ×100k | ±0.5% |
| Blue | 6 | ×1M | ±0.25% |
| Violet | 7 | ×10M | ±0.1% |
| Gray | 8 | — | ±0.05% |
| White | 9 | — | — |
| Gold | — | ×0.1 | ±5% |
| Silver | — | ×0.01 | ±10% |

**For a 4-band resistor:** Band 1 = first digit, Band 2 = second digit, Band 3 = multiplier, Band 4 = tolerance.

!!! note "Mnemonic Alert"
    Need to remember the color order? "**B**ad **B**eer **R**ots **O**ur **Y**oung **G**uts **B**ut **V**odka **G**oes **W**ell" gives you Black, Brown, Red, Orange, Yellow, Green, Blue, Violet, Gray, White.

#### Diagram: Resistor Color Code Reader

<div class="microsim-frame">
<iframe src="/circuits/sims/resistor-color-code/main.html" width="100%" height="480px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:820px; height:auto; aspect-ratio:820/480;"></iframe>
</div>

No resistor is perfect. A "1kΩ resistor" with ±5% tolerance (gold band) will actually be somewhere between 950Ω and 1050Ω. For precision circuits (measurement equipment, audio filters), specify ±1% (brown band) or better. For most applications, ±5% is fine — and often preferred because it's cheaper.

---

## 2.5 Voltage and Current Sources

Circuits need something to drive current flow. That's where **sources** come in. We have two ideal types: voltage sources and current sources.

### Voltage Sources

An ideal **voltage source** maintains a constant voltage across its terminals regardless of the current drawn. Real-world examples include batteries (approximately) and regulated power supplies.

Schematic symbols: Battery (long and short parallel lines — long line is positive), DC source (circle with + and − labels), AC source (circle with sine wave inside).

The ideal voltage source is a mathematical convenience — real batteries have internal resistance that causes their terminal voltage to drop under load. But for many calculations, treating a battery as ideal is close enough.

### Current Sources

An ideal **current source** maintains a constant current through itself regardless of the voltage across it. These are less intuitive than voltage sources but essential for understanding amplifier biasing. Certain transistor configurations behave as current sources.

### Dependent Sources

**Dependent sources** (also called controlled sources) have their output determined by a voltage or current elsewhere in the circuit. There are four types: VCVS, VCCS, CCVS, and CCCS. Dependent sources are drawn as diamond shapes to distinguish them from independent sources. We'll explore them deeply when we hit transistor chapters.

| Source Type | Symbol | Maintains Constant | Varies With Load |
|-------------|--------|-------------------|------------------|
| Ideal Voltage Source | Circle with +/− | Voltage | Current |
| Ideal Current Source | Circle with arrow | Current | Voltage |

---

## 2.6 Series Circuits: The Single-File Line

When components are connected end-to-end, forming a single path for current, we call it a **series circuit**. Think of it like a single-lane road: all the cars (charges) must pass through every toll booth (component) along the way.

Key properties of series circuits:

- **Same current** flows through every component
- **Voltages add up** to equal the source voltage
- **Resistances add directly**

<div class="chapter-equation" markdown>

$$R_{total} = R_1 + R_2 + R_3 + \cdots + R_n$$

The total resistance is always larger than any individual resistor.

</div>

#### Diagram: Series Circuit Analysis

<div class="microsim-frame">
<iframe src="/circuits/sims/series-circuit/main.html" width="100%" height="540px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:720px; height:auto; aspect-ratio:720/540;"></iframe>
</div>

---

## 2.7 Parallel Circuits: Multiple Paths

When components connect across the same two nodes, sharing the same voltage, they're in **parallel**. Think of parallel lanes on a highway: traffic (current) divides among them, but they all connect the same two points.

Key properties of parallel circuits:

- **Same voltage** appears across every component
- **Currents add up** to equal the total current from the source
- **Resistances combine reciprocally**

<div class="chapter-equation" markdown>

$$\frac{1}{R_{total}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_n}$$

For two resistors in parallel (the "product over sum" formula):

$$R_{total} = \frac{R_1 \cdot R_2}{R_1 + R_2}$$

</div>

A key insight: **the total resistance of a parallel combination is always less than the smallest individual resistor**. Adding more parallel paths makes it easier for current to flow.

!!! mascot-thinking "Key Formula: Parallel Resistance"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[\frac{1}{R_{total}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_n}\]

    For two resistors:

    \[R_{total} = \frac{R_1 R_2}{R_1 + R_2}\]

    The parallel combination is always **less** than the smallest resistor. For two equal resistors in parallel, the result is exactly half of one resistor.

#### Diagram: Parallel Circuit Analysis

<div class="microsim-frame">
<iframe src="/circuits/sims/parallel-circuit/main.html" width="100%" height="540px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:720px; height:auto; aspect-ratio:720/540;"></iframe>
</div>

---

## 2.8 Series-Parallel Circuits: The Real World

Most practical circuits aren't purely series or purely parallel — they're combinations. Analyzing these **series-parallel circuits** requires breaking them down systematically.

The strategy:

1. Identify groups of resistors that are purely in series or purely in parallel
2. Replace each group with its equivalent resistance
3. Repeat until you have a single equivalent resistance
4. Work backward to find individual voltages and currents

This is like simplifying a complex fraction: you work from the inside out, reducing the complexity step by step.

#### Diagram: Series-Parallel Analysis

<div class="microsim-frame">
<iframe src="/circuits/sims/series-parallel-circuit/main.html" width="100%" height="565px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:720px; height:auto; aspect-ratio:720/565;"></iframe>
</div>

---

## 2.9 The Voltage Divider: A Circuit You'll Build a Thousand Times

Take two resistors in series, connect them to a voltage source, and tap the middle point. Congratulations — you've built a **voltage divider**, one of the most useful circuits in electronics.

<div class="chapter-equation" markdown>

$$V_{out} = V_{in} \cdot \frac{R_2}{R_1 + R_2}$$

where \(V_{out}\) is the output voltage (at the junction of R1 and R2), \(V_{in}\) is the input voltage, \(R_1\) is the resistor connected to the positive input, and \(R_2\) is the resistor connected to ground.

</div>

!!! tip "Quick Check"
    If \(R_1 = R_2\), then \(V_{out} = V_{in}/2\). Equal resistors give you half the input voltage.

Voltage dividers are everywhere: creating reference voltages for comparators, scaling signals to fit ADC input ranges, biasing transistor circuits, and reading resistive sensors (thermistors, photoresistors).

### Voltage Divider Loading Effect

Here's a trap that catches beginners: voltage dividers work perfectly when nothing is connected to the output. Connect a load (which has its own resistance), and the output voltage drops. The load resistance appears in parallel with R2, reducing the effective lower resistance. For a voltage divider to work well, the load resistance must be much larger than R2 — typically 10× larger or more.

#### Diagram: Voltage Divider Calculator

<div class="microsim-frame">
<iframe src="/circuits/sims/voltage-divider/main.html" width="100%" height="620px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:720px; height:auto; aspect-ratio:720/620;"></iframe>
</div>

---

## 2.10 The Current Divider: Sharing the Flow

Just as voltage divides in series circuits, current divides in parallel circuits. A **current divider** lets you calculate how current splits between parallel branches.

<div class="chapter-equation" markdown>

For two parallel resistors:

$$I_1 = I_{total} \cdot \frac{R_2}{R_1 + R_2}$$

Notice: more current flows through the **smaller** resistance — the path of least resistance, literally.

</div>

!!! warning "Don't Mix Them Up"
    In a voltage divider, output voltage increases with R2 (the bottom resistor).
    In a current divider, current through a branch increases when the *other* branch has higher resistance.

    When in doubt, use Ohm's Law directly rather than memorizing formulas you might misapply.

!!! mascot-warning "Common Mistake: The Current Divider Formula Is “Backwards”"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Students memorize the voltage divider as \(V_{out} = V_{in} \cdot \frac{R_2}{R_1 + R_2}\) and then write the current divider as \(I_1 = I_{total} \cdot \frac{R_1}{R_1 + R_2}\) — which is wrong. The correct formula uses the **other** resistor in the numerator: \(I_1 = I_{total} \cdot \frac{R_2}{R_1 + R_2}\). More current flows through the path with **lower** resistance. If you forget, just use Ohm's Law directly: find the common voltage across both branches, then divide by each resistance.

---

## 2.11 Potentiometers: Variable Resistance

A **potentiometer** (or "pot") is a three-terminal resistor with an adjustable center tap. Turn the knob (or slide the lever), and you change the resistance ratio — and therefore the voltage at the wiper terminal.

Potentiometers are essentially adjustable voltage dividers. They're used for:

- Volume controls in audio equipment
- User-adjustable settings (brightness, contrast)
- Calibration adjustments
- Position sensing (linear or rotary)

The three terminals are: End terminal 1, Wiper (the moving contact), and End terminal 2.

#### Diagram: Potentiometer as Voltage Divider

<div class="microsim-frame">
<iframe src="/circuits/sims/potentiometer/main.html" width="100%" height="495px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:820px; height:auto; aspect-ratio:820/495;"></iframe>
</div>

---

## 2.12 Wire Resistance: The Overlooked Reality

In ideal circuit analysis, we assume wires have zero resistance. In reality, every wire has some resistance, determined by:

<div class="chapter-equation" markdown>

$$R_{wire} = \rho \cdot \frac{L}{A}$$

where \(\rho\) (rho) is the resistivity of the material (Ω·m), \(L\) is the wire length (m), and \(A\) is the cross-sectional area (m²).

</div>

For most bench circuits with short wires, this resistance is negligible. But it matters when wires are long, currents are high, or precision measurements are needed.

**American Wire Gauge (AWG)** specifies wire sizes. Smaller AWG numbers mean thicker wires with lower resistance.

| AWG | Diameter (mm) | Resistance (Ω/m) | Typical Use |
|-----|---------------|------------------|-------------|
| 10 | 2.59 | 0.0033 | Power distribution |
| 14 | 1.63 | 0.0083 | House wiring |
| 18 | 1.02 | 0.021 | Lamp cord |
| 22 | 0.64 | 0.053 | Hookup wire |
| 26 | 0.40 | 0.134 | Ribbon cable |

---

## 2.13 Linearity and the Foundation for Advanced Analysis

Ohm's Law describes a **linear** relationship. If you double the voltage, you double the current. If you halve the voltage, you halve the current. No surprises, no complications.

This **linearity** property enables powerful analysis techniques:

- **Superposition**: Analyze each source separately and add the results
- **Thévenin/Norton equivalents**: Reduce complex circuits to simple models
- **Linear algebra methods**: Solve circuit equations using matrices

Not all components are linear (diodes and transistors aren't), but resistive circuits are, and that makes them beautifully predictable.

#### Diagram: Linear vs Nonlinear I-V Characteristics

<div class="microsim-frame">
<iframe src="/circuits/sims/linear-vs-nonlinear/main.html" width="100%" height="520px" scrolling="no" style="display:block; margin:0 auto; border:none; border-radius:8px; overflow:hidden; max-width:820px; height:auto; aspect-ratio:820/520;"></iframe>
</div>

---

## 2.14 Putting It All Together: A Complete Analysis Example

Let's work through a complete circuit analysis using all the tools we've developed.

**Problem**: Find all currents and voltages in a circuit with:

- 12V voltage source
- R1 = 2kΩ in series with a parallel combination
- Parallel combination: R2 = 3kΩ and R3 = 6kΩ

**Step 1: Find equivalent resistance of parallel combination**

\[
\begin{aligned}
R_{23} &= \frac{R_2 \cdot R_3}{R_2 + R_3} \\
       &= \frac{(3\text{ kΩ})(6\text{ kΩ})}{3\text{ kΩ} + 6\text{ kΩ}} \\
       &= 2\text{ kΩ}
\end{aligned}
\]

**Step 2: Find total resistance**

\[R_{total} = R_1 + R_{23} = 2\text{kΩ} + 2\text{kΩ} = 4\text{kΩ}\]

**Step 3: Find total current** (from source, through R1)

\[I_{total} = \frac{V_s}{R_{total}} = \frac{12\text{V}}{4\text{kΩ}} = 3\text{mA}\]

**Step 4: Find voltage across R1**

\[V_1 = I_{total} \cdot R_1 = 3\text{mA} \cdot 2\text{kΩ} = 6\text{V}\]

**Step 5: Find voltage across parallel combination**

\[V_{23} = V_s - V_1 = 12\text{V} - 6\text{V} = 6\text{V}\]

**Step 6: Find branch currents**

\[
\begin{aligned}
I_2 &= \frac{V_{23}}{R_2} = \frac{6\text{ V}}{3\text{ kΩ}} = 2\text{ mA} \\
I_3 &= \frac{V_{23}}{R_3} = \frac{6\text{ V}}{6\text{ kΩ}} = 1\text{ mA}
\end{aligned}
\]

**Verification**: \(I_2 + I_3 = 2\text{mA} + 1\text{mA} = 3\text{mA} = I_{total}\) ✓

The current divides according to the inverse resistance ratio: twice as much current flows through R2 (half the resistance of R3).

---

## Chapter Summary

- **Ohm’s law**, \(V = IR\), links the voltage across a resistor to the current through it.
- **Series resistors** carry the same current. Their voltages and resistances add.
- **Parallel resistors** share the same voltage. Their currents add, and the reciprocals of their resistances add.
- **Voltage and current dividers** predict how a series or parallel pair splits voltage or current. A load on a voltage divider lowers its output.
- **Real resistors** have a tolerance and a power rating. Derate the rating to run them cool and reliably.
- **Linearity** and small wire resistance are useful approximations. Check wire resistance when currents are high or wires are long.

### Key Equations Reference

<div class="equation-reference" markdown>

| Formula | Application |
|---------|-------------|
| \(V = IR\) | Ohm's Law |
| \(P = VI = I^2R = V^2/R\) | Power |
| \(R_s = R_1 + R_2 + \cdots\) | Series resistance |
| \(1/R_p = 1/R_1 + 1/R_2 + \cdots\) | Parallel resistance |
| \(R_p = (R_1 \cdot R_2)/(R_1 + R_2)\) | Two parallel resistors |
| \(V_{out} = V_{in} \cdot R_2/(R_1 + R_2)\) | Voltage divider |
| \(I_1 = I_{total} \cdot R_2/(R_1 + R_2)\) | Current divider |

</div>

### What's Next

<p style="color: #555; line-height: 1.85; font-size: 1.02rem; margin-bottom: 1.5rem;">
Chapter 3 introduces Kirchhoff's Laws — the two fundamental conservation principles that make it possible to systematically analyze any electrical circuit, no matter how complex. The circuits will get more complex, but the fundamental tools you've learned here will carry you through.
</p>

---

??? question "Self-Check: Can You Answer These?"

    1. A 5V source connects to two 10kΩ resistors in series. What current flows? What is the voltage across each resistor?
    2. Those same resistors are now in parallel across the 5V source. What is the equivalent resistance? What is the total current? What current flows through each resistor?
    3. You need exactly 2.5V from a 9V battery using a voltage divider. If R1 = 2.6kΩ, what should R2 be? (Hint: \(V_{out}/V_{in} = R_2/(R_1 + R_2)\))
    4. A 470Ω resistor with 0.4V across it dissipates how much power? Would a 1/4W resistor be adequate?

    **Answers:**

    1. The series resistance is 20 kΩ, so \(I = 5\text{ V} / 20\text{ kΩ} = 0.25\text{ mA}\). Each resistor drops 2.5 V, because equal resistors carrying the same current drop equal voltages.
    2. The equivalent resistance is 5 kΩ and the total current is 1 mA. Each resistor has the full 5 V across it, so each carries 0.5 mA.
    3. \(R_2 = 1\text{ kΩ}\). The resistor voltages are in proportion to their resistances, so \(R_2 / R_1 = 2.5 / 6.5\). This assumes no load on the output.
    4. \(P = V^2/R = (0.4\text{ V})^2 / 470\,\Omega \approx 0.34\text{ mW}\). A 1/4 W resistor is more than adequate.


[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (18)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Ohm's Law | 946 |
| Voltage Source | 46 |
| Current Source | 9 |
| Dependent Sources | 1 |
| Series Circuits | 312 |
| Parallel Circuits | 309 |
| Series-Parallel Circuits | 1 |
| Voltage Divider | 1 |
| Current Divider | 1 |
| Energy Conservation | 1 |
| Linearity | 3 |
| Resistor | 395 |
| Resistor Color Code | 2 |
| Resistor Tolerance | 1 |
| Potentiometer | 1 |
| Wire Resistance | 1 |
| Component Power Rating | 2 |
| Component Derating | 1 |

</details>

</div>
