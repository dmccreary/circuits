---
title: Chapter 4 — DC Circuit Analysis Methods
description: Simplify DC circuits with source transformation, Thévenin and Norton equivalents, nodal and mesh analysis, two-port models and loading calculations
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.05
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 4 — DC Circuit Analysis Methods

<div data-tts-summary="true" markdown>

Why can a source that reads 10 V on your meter deliver only 5 V once you connect something to it? By reducing the source circuit to one voltage and one resistance, you can predict what any load will receive before you build it.

**Learning goals**

- Reduce a linear DC circuit to a Thévenin or Norton equivalent, using source transformation, nodal analysis or mesh analysis where they help.
- Find input resistance, output resistance, loading and the load that receives maximum power.
- Describe two-port parameter models and the roles of capacitors and inductors in a DC circuit.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md) (voltage, current, power, resistance), [Chapter 2](../02-ohms-law-basic-configurations/index.md) (Ohm's law, series and parallel circuits, dividers) and [Chapter 3](../03-kirchhoffs-laws-topology/index.md) (KCL, KVL, node voltages and mesh currents).

## 4.1 Source Transformation

A **voltage source** forces a specified voltage across its terminals, whatever the current. A **current source** forces a specified current through itself, whatever the voltage. A voltage source with a series resistance and a current source with a parallel resistance can be swapped without changing anything an outside circuit can measure. This swap is **source transformation**.

```text
   R_S                               +------+------o A
  +-/\/\-----o A                     |      |
  |                  <=====>        (I_N ↑) R_S
 (V_S) + up                          |      |
  |                                  +------+------o B
  +----------o B
```

To go from the voltage form to the current form, keep the same resistance and move it from series to parallel:

<div class="chapter-equation" markdown>

\[I_N = \frac{V_S}{R_S}\]

</div>

To go back, multiply the source current by the parallel resistance:

<div class="chapter-equation" markdown>

\[V_{Th} = I_N R_P \qquad R_S = R_P\]

</div>

!!! mascot-warning "Common Mistake: Getting the Current Direction Backwards"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    The current source arrow must point toward the terminal that was connected to the + side of the voltage source. Check yourself by shorting the output terminals of both forms. The short-circuit current must match in size and direction.

**Worked example.** A 12 V source in series with 4 Ω becomes a 3 A source in parallel with 4 Ω. Connect a 2 Ω load to each. The original gives \(I_L = 12/(4+2) = 2\) A. The transformed circuit divides 3 A between 4 Ω and 2 Ω, so \(I_L = 3 \times 4/(4+2) = 2\) A.

The two forms match only at the terminals. Inside they differ: with no load, the voltage form dissipates nothing in \(R_S\), while the current form dissipates \(3^2 \times 4 = 36\) W in its parallel resistor. Transformations are useful when you chain them. Two branches in parallel, 12 V with 4 Ω and 6 V with 12 Ω (both + up), become 3 A and 0.5 A sources. Together they are 3.5 A in parallel with 3 Ω, or 10.5 V in series with 3 Ω.

## 4.2 Thévenin's Theorem

A circuit may contain dozens of resistors and several sources, yet a load connected to two of its terminals cannot tell it apart from one source and one resistor. Léon Charles Thévenin published this result in 1883.

!!! mascot-definition "Sparky’s Definition — Thévenin's Theorem"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Any linear two-terminal circuit of sources and resistances can be replaced by a single voltage source \(V_{Th}\) in series with a single resistance \(R_{Th}\). The voltage and current at the terminals are the same as in the original circuit for any load.

The word **linear** is the condition to check. Resistors, independent sources and linear dependent sources qualify. A diode or a saturated transistor in the network does not, although you can still attach a nonlinear load to the terminals of a linear network. The theorem also says nothing about what happens inside the box. The power wasted in the equivalent \(R_{Th}\) is generally not the power wasted in the original resistors.

The theorem works because linear circuits have a straight-line relation between terminal voltage \(V\) and the current \(I\) flowing out to the load:

<div class="chapter-equation" markdown>

\[V = V_{Th} - I R_{Th}\]

</div>

Two points fix a straight line, so two calculations or measurements fix the equivalent. With the terminals open, \(I = 0\) and \(V = V_{Th}\). With the terminals shorted, \(V = 0\) and \(I = I_{sc} = V_{Th}/R_{Th}\).

**Three ways to find \(R_{Th}\):**

| Method | What you do | When to use it |
|--------|-------------|----------------|
| Deactivate sources | Replace independent voltage sources with shorts and independent current sources with opens, then combine resistances | No dependent sources |
| Test source | Deactivate independent sources, keep dependent sources, apply \(V_T\) and find \(I_T\); \(R_{Th} = V_T / I_T\) | Always valid; needed when dependent sources block series and parallel reduction |
| Open and short circuit | \(R_{Th} = V_{oc} / I_{sc}\) with all sources active | When \(V_{oc}\) and \(I_{sc}\) are not zero |

**Worked example with a dependent source.** A 12 V source feeds node A through 1 kΩ. A voltage-controlled current source draws \(g_m V_A\) from node A to ground, with \(g_m = 2\) mS. With the terminals open, KCL at node A gives the open-circuit voltage:

\[
\begin{aligned}
\frac{12 - V_A}{1\,\text{k}\Omega} &= (2\,\text{mS}) V_A \\
V_A &= V_{Th} = 4\text{ V}
\end{aligned}
\]

Now short the 12 V source and apply \(V_T = 1\) V at node A. The resistor draws 1 mA and the dependent source draws 2 mA, so \(I_T = 3\) mA and \(R_{Th} = 333\,\Omega\). Removing the dependent source would have given 1 kΩ, three times too large.

When a network has several independent sources, [superposition](../03-kirchhoffs-laws-topology/index.md#36-the-superposition-principle) is another way to find \(V_{Th}\): add the open-circuit voltage produced by each source acting alone.

### The Thévenin Equivalent

!!! mascot-definition "Sparky’s Definition — Thévenin Equivalent"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The Thévenin equivalent is the two-element circuit \(V_{Th}\) in series with \(R_{Th}\), where \(V_{Th} = V_{oc}\), the open-circuit terminal voltage, and \(R_{Th}\) is the resistance seen at the terminals with independent sources deactivated.

```text
        R_Th
   +----/\/\----o A ----+
   |                    |
  (V_Th) + up          R_L
   |                    |
   +------------o B ----+
```

**Procedure:**

1. Label the two terminals A and B and remove the load.
2. Calculate \(V_{oc}\), keeping note of which terminal is positive.
3. Find \(R_{Th}\) with one of the three methods above.
4. Draw \(V_{Th}\) in series with \(R_{Th}\) and reconnect the load.

**Worked example.** A 12 V source is in series with \(R_1 = 4\,\Omega\), and \(R_2 = 8\,\Omega\) is connected across terminals A and B. The load connects in parallel with \(R_2\).

\[
\begin{aligned}
V_{Th} &= 12\text{ V} \times \frac{8}{4+8} = 8\text{ V} \\
R_{Th} &= \frac{4 \times 8}{4+8} = 2.67\,\Omega
\end{aligned}
\]

Check with a short from A to B. The short bypasses \(R_2\), so \(I_{sc} = 12/4 = 3\) A, and \(8/3 = 2.67\,\Omega\) agrees. A 20 Ω load now needs one line:

\[I_L = \frac{8\text{ V}}{2.67\,\Omega + 20\,\Omega} = 0.353\text{ A} \qquad V_L = I_L R_L = 7.06\text{ V}\]

Changing the load repeats only that line. The next table shows what the same equivalent predicts.

| \(R_L\) | \(I_L\) | \(V_L\) |
|---------|---------|---------|
| 2 Ω | 1.71 A | 3.43 V |
| 8 Ω | 0.750 A | 6.00 V |
| 20 Ω | 0.353 A | 7.06 V |
| 100 Ω | 0.0779 A | 7.79 V |

**Try it on the bench.** Build the circuit with resistors a thousand times larger (4 kΩ and 8 kΩ) so the currents stay small. Measure the open-circuit voltage, then connect a load and compare your reading with the table. Do not short a source that has no series resistance to measure \(I_{sc}\).

#### Diagram: Thévenin's Theorem Explorer

This explorer uses the same 12 V, 4 Ω and 8 Ω circuit. Predict \(V_{Th}\) and \(R_{Th}\) before you step through it, then move the load slider.

<div class="microsim-frame">
<iframe src="/circuits/sims/thevenin-concept/main.html" title="Thévenin's Theorem Explorer" width="100%" height="532px" scrolling="no"></iframe>
</div>

## 4.3 Norton's Theorem

!!! mascot-definition "Sparky’s Definition — Norton's Theorem"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Any linear two-terminal circuit of sources and resistances is equivalent, at its terminals, to a current source \(I_N\) in parallel with a resistance \(R_N\).

Norton's theorem is the current-source partner of Thévenin's theorem. Applying source transformation to a Thévenin equivalent produces it, so the same linearity condition applies.

<div class="chapter-equation" markdown>

\[I_N = I_{sc} = \frac{V_{Th}}{R_{Th}}\qquad R_N = R_{Th}\]

</div>

### The Norton Equivalent

The **Norton equivalent** is the circuit itself: \(I_N\) in parallel with \(R_N\), with the load across the same two nodes.

```text
   +--------+--------o A ----+
   |        |                |
 (I_N ↑)   R_N              R_L
   |        |                |
   +--------+--------o B ----+
```

To build it, short terminals A and B and find the current in the short, which is \(I_N\). Then deactivate the independent sources and find \(R_N\) as you would find \(R_{Th}\).

**Worked example.** For the 12 V, 4 Ω, 8 Ω circuit of Section 4.2, \(I_N = 3\) A and \(R_N = 2.67\,\Omega\). A 20 Ω load receives its share of the source current through the current divider:

\[I_L = 3\text{ A} \times \frac{2.67}{2.67 + 20} = 0.353\text{ A}\]

This matches the Thévenin result.

!!! mascot-tip "Pro Tip: Thévenin or Norton?"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Use Thévenin when you want a load voltage or the load is in series with other elements. Use Norton when you want a load current or several sources and resistances sit in parallel. They give identical external behavior, so you can convert partway through a problem.

## 4.4 Maximum Power Transfer

How do you deliver the most power to a load? This matters when a sensor, antenna or other signal source can supply only a little. Replace the source network with its Thévenin equivalent. The load power is then:

<div class="chapter-equation" markdown>

\[P_L = I^2 R_L = \left(\frac{V_{Th}}{R_{Th} + R_L}\right)^2 R_L\]

</div>

Setting the derivative with respect to \(R_L\) to zero gives the **maximum power transfer theorem**.

!!! mascot-thinking "Key Formula: Maximum Power Transfer"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[R_L = R_{Th} \qquad P_{max} = \frac{V_{Th}^2}{4R_{Th}}\]

    This applies when \(R_{Th}\) is fixed and you may choose \(R_L\). If you can choose the source resistance instead, make it as small as possible.

**Worked example.** A source with \(V_{Th} = 10\) V and \(R_{Th} = 50\,\Omega\) delivers \(P_{max} = 100/(4 \times 50) = 0.5\) W to a 50 Ω load. Other loads receive less. Efficiency here is \(R_L/(R_{Th}+R_L)\).

| \(R_L\) | \(P_L\) | Efficiency |
|---------|---------|------------|
| 10 Ω | 0.278 W | 17% |
| 25 Ω | 0.444 W | 33% |
| 50 Ω | 0.500 W | 50% |
| 100 Ω | 0.444 W | 67% |
| 200 Ω | 0.320 W | 80% |

At maximum power, half the power is lost in \(R_{Th}\). That can be acceptable for weak signals but not for power distribution. Check that both resistances are rated for the 0.5 W each one dissipates.

## 4.5 Advanced Nodal and Mesh Analysis

[Chapter 3](../03-kirchhoffs-laws-topology/index.md#34-the-node-voltage-method) introduced node voltages and mesh currents. Both are systematic ways to find \(V_{oc}\) or \(I_{sc}\) when series and parallel reduction fails, and both extend to **dependent sources**, whose output is set by a voltage or current elsewhere in the circuit. Transistor and op-amp models depend on them.

| Type | Symbol | Output |
|------|--------|--------|
| Voltage-controlled voltage source (VCVS) | diamond with +/− | \(V_{out} = \mu V_x\) |
| Current-controlled voltage source (CCVS) | diamond with +/− | \(V_{out} = r I_x\) |
| Voltage-controlled current source (VCCS) | diamond with arrow | \(I_{out} = g_m V_x\) |
| Current-controlled current source (CCCS) | diamond with arrow | \(I_{out} = \beta I_x\) |

### Nodal Analysis

**Nodal analysis** applies KCL to find each node voltage measured from a chosen reference (ground) node.

1. Choose ground and name the other node voltages.
2. Write KCL at each node whose voltage is unknown.
3. Express each dependent source's controlling variable in node voltages.
4. Solve, then find branch currents with Ohm's law.

**Worked example.** A 10 V source feeds node 1 through 1 kΩ. Node 1 has 2 kΩ to ground and 2 kΩ to node 2. Node 2 has 4 kΩ to ground. Working in volts, kilohms and milliamps:

\[
\begin{aligned}
\frac{10 - V_1}{1} &= \frac{V_1}{2} + \frac{V_1 - V_2}{2} \\
\frac{V_1 - V_2}{2} &= \frac{V_2}{4}
\end{aligned}
\]

The solution is \(V_1 = 6\) V and \(V_2 = 4\) V. The source current of 4 mA splits into 3 mA and 1 mA, as KCL requires.

#### Diagram: Nodal Analysis Steps

<div class="microsim-frame">
<iframe src="/circuits/sims/nodal-analysis-steps/main.html" title="Nodal analysis steps" width="100%" height="509px" scrolling="no"></iframe>
</div>

### Mesh Analysis

**Mesh analysis** assigns a circulating current to each mesh of a planar circuit and writes KVL around it. A shared resistor carries the difference of two mesh currents when both are taken clockwise. Express any controlling variable in mesh currents before solving.

**Worked example.** Two meshes share a 2 kΩ resistor. Each also has a 1 kΩ resistor and a source, 10 V on the left and 5 V on the right, each driving its own mesh current clockwise. In milliamps:

\[
\begin{aligned}
3I_1 - 2I_2 &= 10 \\
-2I_1 + 3I_2 &= 5
\end{aligned}
\]

This gives \(I_1 = 8\) mA and \(I_2 = 7\) mA, so the shared resistor carries 1 mA downward. Predict the currents with the right source at 0 V, then check with the slider.

#### Diagram: Mesh Analysis

<div class="microsim-frame">
<iframe src="/circuits/sims/mesh-analysis/main.html" title="Mesh analysis" width="100%" height="532px" scrolling="no"></iframe>
</div>

!!! mascot-tip "Pro Tip: Count Equations First"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    A circuit with \(n\) nodes and \(b\) branches needs at most \(n-1\) node equations, or \(b-n+1\) mesh equations if it is planar. Known source voltages or currents reduce the unknowns. Choose the method with fewer.

## 4.6 Two-Port Networks

A **two-port network** is a circuit seen through two pairs of terminals, an input port and an output port. It is a standard model for amplifiers and filters. At port 1 define voltage \(V_1\) and current \(I_1\), and at port 2 define \(V_2\) and \(I_2\). Both currents are taken as flowing **into** the + terminal, and four parameters relate the four quantities.

**Z-parameters (impedance parameters)** give the port voltages from the currents:

<div class="chapter-equation" markdown>

\[\begin{bmatrix} V_1 \\ V_2 \end{bmatrix} = \begin{bmatrix} Z_{11} & Z_{12} \\ Z_{21} & Z_{22} \end{bmatrix} \begin{bmatrix} I_1 \\ I_2 \end{bmatrix}\]

</div>

**h-parameters (hybrid parameters)**, common in transistor models, mix the variables:

<div class="chapter-equation" markdown>

\[\begin{bmatrix} V_1 \\ I_2 \end{bmatrix} = \begin{bmatrix} h_{11} & h_{12} \\ h_{21} & h_{22} \end{bmatrix} \begin{bmatrix} I_1 \\ V_2 \end{bmatrix}\]

</div>

**Worked example.** A T network has 10 Ω from input to the middle node, 20 Ω from the middle node to output, and 30 Ω from the middle node to common. Open one port at a time to read off \(Z_{11} = 40\,\Omega\), \(Z_{12} = Z_{21} = 30\,\Omega\) and \(Z_{22} = 50\,\Omega\). With a 50 Ω load on port 2, where \(V_2 = -I_2 R_L\), the input resistance is:

\[R_{in} = Z_{11} - \frac{Z_{12}Z_{21}}{Z_{22} + R_L} = 40 - \frac{900}{100} = 31\,\Omega\]

## 4.7 Input Resistance, Output Resistance, and the Loading Effect

When you connect one stage to another, each affects the other. Two numbers describe most of that interaction at DC.

### Input Resistance

!!! mascot-definition "Sparky’s Definition — Input Resistance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Input resistance \(R_{in}\) is the resistance seen looking into a circuit's input port, \(R_{in} = V_{in}/I_{in}\), where \(I_{in}\) flows into the positive input terminal.

\(R_{in}\) tells the previous stage how much current it must supply. It can depend on what is connected to the output, so state that condition.

```text
  V_in o---[R1 10k]---+---o V_out
                      |
                   [R2 10k]     (R_L, if connected, goes across R2)
                      |
   GND o--------------+---o GND
```

**Worked example.** With the output open, the divider above presents \(R_{in} = 10 + 10 = 20\,\text{k}\Omega\). Connect \(R_L = 10\,\text{k}\Omega\). Now \(R_2 \parallel R_L = 5\,\text{k}\Omega\) and \(R_{in} = 15\,\text{k}\Omega\). A 9 V input supplies 0.45 mA unloaded and 0.60 mA loaded.

For a resistive network you can find \(R_{in}\) by combining resistances. With dependent sources, apply a test voltage and compute the current drawn. High \(R_{in}\) is desirable for a voltage input, such as a voltmeter or voltage amplifier, because it draws little current. A current input, such as an ammeter, needs a low \(R_{in}\).

On the bench, measure the input voltage and the input current while the circuit operates within its limits. Do not put an ohmmeter on a powered circuit: the reading is meaningless and the meter can be damaged.

### Output Resistance

!!! mascot-definition "Sparky’s Definition — Output Resistance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Output resistance \(R_{out}\) is the Thévenin resistance seen looking back into a circuit's output port, with independent sources deactivated and dependent sources left active.

\(R_{out}\) tells you how far the output voltage sags when a load draws current. For the divider above, short the input source. \(R_1\) and \(R_2\) are then in parallel, so \(R_{out} = 5\,\text{k}\Omega\), even though \(R_{in}\) is 20 kΩ. The two are properties of different ports.

You can also measure it without opening the box. Read the open-circuit voltage, then the voltage with a known load:

<div class="chapter-equation" markdown>

\[R_{out} = R_L\left(\frac{V_{oc}}{V_L} - 1\right)\]

</div>

**Worked example.** An output reads 5.00 V open and 4.00 V with a 1 kΩ load. Then \(R_{out} = 1000 \times (5.00/4.00 - 1) = 250\,\Omega\). The load current is 4 mA, and the missing 1 V divided by 4 mA gives the same 250 Ω.

Pick a test load that changes the voltage enough to measure but stays within the source's current rating. This method assumes the output behaves linearly over that range; an output in current limit does not. A low \(R_{out}\) is desirable for a voltage source. A good current source instead has a very high \(R_{out}\). A battery's internal resistance is its output resistance, and it usually rises as the battery discharges.

### Loading Effect

The **loading effect** is the change in a circuit's voltage or current caused by connecting a load or measuring instrument to it. A source with \(V_S = 10\) V and \(R_{out} = 1\,\text{k}\Omega\) driving \(R_{in} = 1\,\text{k}\Omega\) delivers only half its voltage, because the two form a divider:

<div class="chapter-equation" markdown>

\[V_{load} = V_S \times \frac{R_{in,load}}{R_{out,source} + R_{in,load}}\]

</div>

| \(R_{in,load}\) with \(R_{out} = 1\) kΩ | \(V_{load}\) | Loss |
|------------------------------|------------|------|
| 1 kΩ | 5.00 V | 50% |
| 10 kΩ | 9.09 V | 9.1% |
| 100 kΩ | 9.90 V | 1.0% |
| 10 MΩ (typical DMM) | 9.999 V | 0.01% |

To keep voltage loading small, make \(R_{out,source} \ll R_{in,load}\). This is why an ideal voltage amplifier has \(R_{in} \to \infty\) and \(R_{out} \to 0\).

## 4.8 Energy Storage: Capacitors and Inductors

Resistors turn electrical energy into heat. Capacitors and inductors store it and give it back. Their combinations, construction and real-world limits are covered in [Chapter 5](../05-passive-components/index.md). This section asks a narrower question: what happens when you connect one to the terminals of a DC network you have just reduced?

### Capacitor

!!! mascot-definition "Sparky’s Definition — Capacitor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A capacitor is a component made of two conductors separated by an insulator. It stores energy in the electric field between them.

The schematic symbol is two parallel lines with a gap, which matches the construction. No charge crosses the gap of an ideal capacitor. Instead, the source moves electrons off one plate and onto the other, so current flows in the wires while the plates are charging. The plates end up with equal and opposite charges, and a voltage appears between them.

That charging current follows \(i = C\,dv/dt\), with \(i\) entering the + terminal. Once the voltage stops changing, \(dv/dt = 0\) and the current is zero. In DC steady state an ideal capacitor is therefore an **open circuit**. A capacitor voltage also cannot jump instantly, because that would need an infinite current.

**Worked example.** Connect a 100 µF capacitor across terminals A and B of the 12 V, 4 Ω, 8 Ω circuit in Section 4.2. After a long time the capacitor draws no current, so it sits at the open-circuit voltage, \(V_C = V_{Th} = 8\) V. The divider still carries \(12/12 = 1\) A. The stored energy is:

\[W_C = \tfrac{1}{2}CV_C^2 = \tfrac{1}{2}(100 \times 10^{-6})(8)^2 = 3.2\text{ mJ}\]

How long is "a long time"? The capacitor charges through \(R_{Th}\), with time constant \(\tau = R_{Th}C = 267\,\mu\text{s}\). It is within 1% of 8 V after about \(5\tau = 1.3\) ms. [Chapter 6](../06-transient-analysis-rc-rl/index.md) develops this transient.

### Capacitance

!!! mascot-definition "Sparky’s Definition — Capacitance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Capacitance \(C\) is the charge stored on each plate per volt across the capacitor, \(C = Q/V\), measured in farads (F).

One farad is one coulomb per volt. That is large for circuit work, so you will usually see microfarads (µF, \(10^{-6}\) F), nanofarads (nF, \(10^{-9}\) F) and picofarads (pF, \(10^{-12}\) F). Capacitance is set by the plates and the insulator. For an ideal capacitor, doubling the voltage doubles the stored charge and leaves \(C\) unchanged, while the stored energy grows four times.

| Voltage on 100 µF | Charge \(Q = CV\) | Energy \(\tfrac{1}{2}CV^2\) |
|-------------------|-------------------|----------------------------|
| 4 V | 0.4 mC | 0.8 mJ |
| 8 V | 0.8 mC | 3.2 mJ |
| 16 V | 1.6 mC | 12.8 mJ |

**Worked example.** A constant 1 mA source charges an initially empty 100 µF capacitor. The voltage rises at a steady rate:

\[\frac{dv}{dt} = \frac{I}{C} = \frac{1 \times 10^{-3}}{100 \times 10^{-6}} = 10\text{ V/s}\]

After 0.5 s it reads 5 V and holds \(Q = It = 0.5\) mC, which agrees with \(Q = CV\). A capacitor ten times larger would rise ten times more slowly. A resistor fed from a voltage source does not give a constant charging current, so in that circuit the voltage rise slows as the capacitor fills.

### Dielectric Material

A **dielectric material** is the insulator between the plates. Its molecules polarize in the electric field, which raises the capacitance by the relative permittivity \(\varepsilon_r\) compared with vacuum. For parallel plates of area \(A\) and spacing \(d\):

\[C = \frac{\varepsilon_0 \varepsilon_r A}{d} \qquad \varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}\]

With \(A = 0.01\text{ m}^2\) and \(d = 1\) mm, air (\(\varepsilon_r \approx 1\)) gives 88.5 pF. Paper with \(\varepsilon_r \approx 3.5\) gives about 310 pF. Each dielectric also has a maximum electric field before it breaks down and conducts, which sets the capacitor's voltage rating.

!!! mascot-warning "Safety: Capacitors Can Stay Charged"
    ![Sparky warning about a safety hazard](../../img/mascots/warning.png){ .mascot-admonition-img }
    Removing power does not necessarily discharge a capacitor. Discharge large or high-voltage capacitors through a suitably rated resistor and verify with a meter before touching them. Never exceed the voltage rating, and observe the polarity of electrolytic capacitors.

### Magnetic Field

!!! mascot-definition "Sparky’s Definition — Magnetic Field"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A magnetic field is the field, produced by moving charges and magnets, that exerts force on other moving charges and magnets. Its flux density \(B\) is measured in teslas (T).

Current in a straight wire makes field lines that circle it. Point your right thumb along the conventional current and your fingers curl in the field direction. Reverse the current and the field reverses. Winding the wire into a coil adds the fields of the turns, giving a strong, nearly uniform field inside a long coil.

Magnetic **flux** \(\Phi\), in webers (Wb), is the amount of field passing through an area. When \(B\) is uniform and perpendicular to the area \(A\), \(\Phi = BA\). A changing flux through a coil induces a voltage in it, which links magnetic fields back to circuits.

**Worked example.** A long air-core coil has \(N = 200\) turns over a length \(\ell = 0.1\) m, a cross-section of \(1\text{ cm}^2\) and a current of 0.5 A. With \(\mu_0 = 4\pi \times 10^{-7}\) H/m:

\[
\begin{aligned}
B &= \frac{\mu_0 N I}{\ell} = 1.26\text{ mT} \\
\Phi &= BA = (1.26\text{ mT})(10^{-4}\text{ m}^2) = 0.126\,\mu\text{Wb}
\end{aligned}
\]

Doubling either the current or the number of turns over the same length doubles \(B\). To see the effect, bring a compass near a coil carrying a small, current-limited DC current, then swap the leads and watch the needle respond.

### Inductor

!!! mascot-definition "Sparky’s Definition — Inductor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An inductor is a component, usually a coil of wire, that stores energy in the magnetic field created by its current.

The schematic symbol is a row of loops. An inductor opposes a **change** in its current: \(v = L\,di/dt\), with the + reference at the terminal the current enters. A steady current needs no voltage across an ideal inductor, so in DC steady state it is a **short circuit**. Its current cannot jump instantly, because that would need an infinite voltage.

**Worked example.** Replace the capacitor in the earlier example with an ideal 10 mH inductor across A and B. After a long time it shorts out the 8 Ω resistor, so it carries the short-circuit current \(I_L = I_N = 3\) A and stores:

\[W_L = \tfrac{1}{2}LI_L^2 = \tfrac{1}{2}(0.010)(3)^2 = 45\text{ mJ}\]

The 4 Ω resistor now has the full 12 V across it and dissipates 36 W, so it must be rated well above that. The current approaches 3 A with time constant \(\tau = L/R_{Th} = 3.75\) ms. A real winding has resistance, so its voltage is small but not zero and its current is a little lower.

### Inductance

!!! mascot-definition "Sparky’s Definition — Inductance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Inductance \(L\) is the ratio of a coil's magnetic flux linkage to the current producing it, \(L = N\Phi/I\), measured in henries (H).

Flux linkage counts the flux once for every turn it passes through. One henry means that a current changing at 1 A/s induces 1 V. Practical values range from microhenries to henries. A long coil has \(L = \mu_0 N^2 A/\ell\), so doubling the turns over the same length gives four times the inductance. A magnetic core can raise it greatly, although the core saturates if the current is too high.

**Worked example.** For the 200-turn coil above:

\[L = \frac{N\Phi}{I} = \frac{200 \times 0.126\,\mu\text{Wb}}{0.5\text{ A}} = 50\,\mu\text{H}\]

The voltage an inductance produces depends on how fast you change the current. For a 10 mH inductor with a 0.5 A change:

| Time for the change | \(di/dt\) | \(v = L\,di/dt\) |
|---------------------|-----------|------------------|
| 10 ms | 50 A/s | 0.5 V |
| 1 ms | 500 A/s | 5 V |
| 10 µs | 50,000 A/s | 500 V |

!!! mascot-warning "Safety: Inductive Kick"
    ![Sparky warning about a safety hazard](../../img/mascots/warning.png){ .mascot-admonition-img }
    Opening a switch in series with an inductor forces the current to change very quickly and can produce a large voltage spike. Relay coils and motors need a protection path, such as a flyback diode.

## 4.9 Chapter Summary

<a id="48-chapter-summary"></a>

- **Source transformation:** \(V_S\) in series with \(R\) matches \(I_N = V_S/R\) in parallel with \(R\), at the terminals.
- **Thévenin and Norton:** a linear two-terminal network reduces to \(V_{Th}\) with series \(R_{Th}\), or \(I_N = V_{Th}/R_{Th}\) with parallel \(R_N = R_{Th}\).
- **Dependent sources** stay active when you find \(R_{Th}\).
- **Maximum power:** \(R_L = R_{Th}\) gives \(P_{max} = V_{Th}^2/(4R_{Th})\) at 50% efficiency.
- **Nodal and mesh analysis** turn KCL and KVL into equations for node voltages and mesh currents.
- **Loading** is small when \(R_{out,source} \ll R_{in,load}\).
- **At DC steady state** an ideal capacitor is open and an ideal inductor is a short.

??? question "Self-Check: Can You Answer These?"

    1. A 30 V source is in series with 6 Ω, and 4 Ω is connected across terminals A and B. What are the Thévenin and Norton equivalents?
    2. Which load resistance takes the most power from that network, and how much?
    3. Why can you not delete a dependent source when finding \(R_{Th}\)?
    4. A sensor has \(R_{out} = 2\,\text{k}\Omega\). What minimum \(R_{in}\) keeps the voltage loss at or below 1%?
    5. What does a capacitor across a DC Thévenin source look like after a long time?

    **Answers:**

    1. \(V_{Th} = 30 \times 4/10 = 12\) V. \(R_{Th} = 6 \parallel 4 = 2.4\,\Omega\). \(I_N = 12/2.4 = 5\) A, which equals \(30/6\) with A and B shorted.
    2. \(R_L = 2.4\,\Omega\), receiving \(12^2/(4 \times 2.4) = 15\) W.
    3. Its output depends on circuit voltages or currents, so it changes the current that a test voltage produces.
    4. \(R_{in}/(R_{in} + 2\,\text{k}\Omega) \ge 0.99\) requires \(R_{in} \ge 198\,\text{k}\Omega\).
    5. An open circuit with voltage \(V_{Th}\) across it, because no current flows once the voltage stops changing.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (18)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Source Transformation | 1 |
| Thevenin's Theorem | 28 |
| Thevenin Equivalent | 26 |
| Norton's Theorem | 2 |
| Norton Equivalent | 1 |
| Maximum Power Transfer | 2 |
| Nodal Analysis | 1 |
| Mesh Analysis | 1 |
| Two-Port Networks | 1 |
| Input Resistance | 8 |
| Output Resistance | 8 |
| Loading Effect | 4 |
| Capacitor | 1,337 |
| Capacitance | 1,108 |
| Dielectric Material | 2 |
| Inductor | 1,329 |
| Inductance | 1,106 |
| Magnetic Field | 1,332 |

</details>

</div>
