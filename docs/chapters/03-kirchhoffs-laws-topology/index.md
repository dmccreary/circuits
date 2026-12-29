---
title: Chapter 3 — Kirchhoff's Laws and Circuit Topology
description: Conservation laws and systematic methods for analyzing any electrical circuit including KCL, KVL, node voltage, mesh current, and delta-wye transformation
generated_by: claude skill chapter-content-generator
date: 2026-01-30
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 3 — Kirchhoff's Laws and Circuit Topology

<div data-tts-summary="true" markdown>

A 12 V source feeds four resistors wired as two connected windows, so no single series or parallel rule gives you every current at once. How do you write exactly enough equations to find them all, and how do you check that the answer is right?

**Learning goals**

- Apply Kirchhoff’s current and voltage laws with consistent reference directions and polarities.
- Identify nodes, branches, loops and meshes, and count the independent equations a circuit needs.
- Solve circuits with the node voltage and mesh current methods, including supernodes, supermeshes and superposition.
- Reduce resistor networks, including a bridge, using series, parallel and delta-wye transformations.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md) (charge, voltage, current, power and resistance) and [Chapter 2](../02-ohms-law-basic-configurations/index.md) (Ohm’s law, series and parallel circuits, dividers).

## 3.1 Kirchhoff's Current Law (KCL)

Ohm’s law describes one component. Kirchhoff’s laws describe how components behave once they are connected, and the first of them concerns the junctions. Charge is never created or destroyed, and an ideal junction of wires has nowhere to store it. Every coulomb that arrives must therefore leave at the same instant.

!!! mascot-definition "Sparky’s Definition — Kirchhoff's Current Law (KCL)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Kirchhoff’s Current Law states that the algebraic sum of the currents at any node is zero:

    \[\sum_{k=1}^{n} i_k = 0\]

    Equivalently, the total current flowing **into** a node equals the total current flowing **out** of it.

The word *algebraic* means each current carries a sign. Before writing an equation, draw an arrow on every branch. These arrows are **reference directions**: your choice of which way counts as positive, not a claim about which way current really flows. In this section, a current whose arrow points into the node is added and one whose arrow points out is subtracted. The opposite convention works just as well, as long as you use one convention for the whole equation. If a solved value comes out negative, the real current flows against your arrow. Keep the negative sign and carry on; there is no need to redraw.

#### Diagram: KCL Node Visualization

<div class="microsim-frame">
<iframe src="/circuits/sims/kcl-node-viz/main.html" title="KCL node visualization" width="100%" height="500px" scrolling="no"></iframe>
</div>

### Applying KCL

**Example — a three-wire node.** Three wires meet at a node. \(I_1 = 5\) A and \(I_2 = 3\) A flow in. Find the current in the third wire.

Give \(I_3\) a reference direction into the node, like the other two, and apply KCL:

\[
\begin{aligned}
I_1 + I_2 + I_3 &= 0 \\
5 + 3 + I_3 &= 0 \\
I_3 &= -8\text{ A}
\end{aligned}
\]

The negative sign says that 8 A flows **out** through the third wire.

<div class="chapter-block" markdown>

| Current | Actual direction | Value with inward reference |
|---------|------------------|----------------------------:|
| \(I_1\) | Into node | +5 A |
| \(I_2\) | Into node | +3 A |
| \(I_3\) | Out of node | −8 A |
| **Sum** | — | **0 A** |

</div>

**Example — three parallel resistors.** A 12 V DC source drives 4 kΩ, 6 kΩ and 12 kΩ resistors in parallel. All three share the same two nodes, so each has 12 V across it, and Ohm’s law gives the branch currents:

\[
\begin{aligned}
I_{4k} &= \frac{12\text{ V}}{4\text{ k}\Omega} = 3\text{ mA} \\
I_{6k} &= \frac{12\text{ V}}{6\text{ k}\Omega} = 2\text{ mA} \\
I_{12k} &= \frac{12\text{ V}}{12\text{ k}\Omega} = 1\text{ mA}
\end{aligned}
\]

KCL at the top node says the source must supply \(3 + 2 + 1 = 6\) mA. As a cross-check, the three resistors in parallel make 2 kΩ, and \(12\text{ V} / 2\text{ k}\Omega = 6\) mA.

### Where Else KCL Works

You can draw a closed boundary around a whole group of components, and the currents crossing that boundary still sum to zero. Each component inside passes on as much charge as it takes in, so nothing piles up. This idea returns in Section 3.4 as the supernode, and again when you study transistors, whose three terminal currents must add to zero. A two-terminal element is the simplest case: the current entering one lead of a resistor equals the current leaving the other. Current is not “used up” in a resistor. Energy is.

KCL assumes that wires and junctions are ideal and that the circuit is small compared with the wavelength of its signals, so that no charge accumulates on a node. That is an excellent model for the circuits in this course.

**Try it.** On a low-voltage bench supply, build the three parallel resistors and measure each branch current and then the total. Break the circuit and insert the meter **in series** with the branch you are measuring. Never connect a meter set to measure current directly across a source, because it acts almost as a short circuit. Expect the sum of your branch readings to match the total within the meter and resistor tolerances.

## 3.2 Kirchhoff's Voltage Law (KVL)

Kirchhoff’s second law comes from conservation of energy. Voltage is energy per unit charge. If you carry a charge all the way around a closed path and return to the starting point, it has the same potential it began with. Every volt gained along the way must have been given up somewhere else.

!!! mascot-definition "Sparky’s Definition — Kirchhoff's Voltage Law (KVL)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Kirchhoff’s Voltage Law states that the algebraic sum of the voltages around any closed loop is zero:

    \[\sum_{k=1}^{n} v_k = 0\]

    The voltage rises around the loop equal the voltage drops.

### Sign Convention for KVL

Apply KVL with the same sign rule from start to finish. Here a rise is positive and a drop is negative.

- **Choose a traversal direction** for the loop. Clockwise is conventional, but either way works.
- **Voltage sources:** going from the negative terminal to the positive terminal is a rise (\(+V\)). Going from positive to negative is a drop (\(-V\)).
- **Resistors:** traversing in the direction of the reference current is a drop (\(-IR\)). Traversing against it is a rise (\(+IR\)). The end where the reference current enters is marked positive.

The traversal direction and the current reference direction are separate choices. Reversing the traversal multiplies the whole equation by −1 and leaves the solution unchanged. Reversing a current arrow only changes the sign of the answer for that current.

#### Diagram: KVL Loop Walkthrough

<div class="microsim-frame">
<iframe src="/circuits/sims/kvl-loop-walkthrough/main.html" title="KVL loop walkthrough" width="100%" height="520px" scrolling="no"></iframe>
</div>

### KVL Example: Single Loop Circuit

A 12 V DC battery drives three series resistors: \(R_1 = 2\,\Omega\), \(R_2 = 3\,\Omega\) and \(R_3 = 1\,\Omega\). One loop means one current, and Ohm’s law gives it:

\[I = \frac{V_{source}}{R_{total}} = \frac{12\text{ V}}{6\,\Omega} = 2\text{ A}\]

Apply KVL starting at the battery’s negative terminal and going clockwise:

\[
\begin{aligned}
+12\text{ V} - (2\text{ A})(2\,\Omega) - (2\text{ A})(3\,\Omega) - (2\text{ A})(1\,\Omega) &= 0 \\
12\text{ V} - 4\text{ V} - 6\text{ V} - 2\text{ V} &= 0
\end{aligned}
\]

The 12 V supplied by the battery is shared entirely among the three resistors.

**Example — two sources in one loop.** A 12 V source and a 3 V source are in the same loop, connected so that they oppose each other, with 1 kΩ and 2 kΩ resistors. Take the clockwise current as \(I\), with the 12 V source a rise and the 3 V source a drop:

\[
\begin{aligned}
12 - I(1\text{ k}\Omega) - 3 - I(2\text{ k}\Omega) &= 0 \\
I &= \frac{9\text{ V}}{3\text{ k}\Omega} = 3\text{ mA}
\end{aligned}
\]

The resistors drop 3 V and 6 V. The current enters the positive terminal of the 3 V source, so that source is absorbing power, as a battery does while being charged.

### Voltage Between Any Two Points

KVL also finds a voltage that is not across a single component. Pick any path between the two points and add the changes along it. In the first example, let point P lie between \(R_1\) and \(R_2\), with the battery’s negative terminal at 0 V. Going through the battery and \(R_1\) gives \(12 - 4 = 8\) V. Going the other way, up through \(R_3\) and \(R_2\), gives \(2 + 6 = 8\) V. Both paths must agree, which makes this a quick check on any solution.

**Try it.** Measure each resistor voltage in a series circuit with the red probe on the end nearer the positive terminal, then add them. The sum should match the measured source voltage. Swap the probes on one resistor and the reading changes sign, which is the polarity convention at work.

## 3.3 Circuit Topology

!!! mascot-definition "Sparky’s Definition — Circuit Topology"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Circuit topology is the pattern of how components are interconnected, independent of their types and values.

Topology decides how many independent equations you need before you know a single resistance. Two schematics that look very different on paper have the same topology if the same components connect to the same junctions. Stretching wires, rotating a resistor or redrawing a bridge as a diamond changes nothing electrically. Changing even one connection does.

This section uses one circuit, which the rest of the chapter solves in two ways. The bottom rail is one continuous wire.

```text
 A ----[R1 = 2 kΩ]---- B ----[R3 = 1 kΩ]---- C
 |                     |                     |
 (+)                   |                     |
 Vs = 12 V        [R2 = 6 kΩ]           [R4 = 2 kΩ]
 (-)                   |                     |
 |                     |                     |
 D --------------------+---------------------+
```

### Nodes and Branches

<div class="chapter-block" markdown>

| Term | Definition |
|------|------------|
| **Node** | A connection point shared by two or more components, including all the ideal wire joined to it |
| **Branch** | A single two-terminal component connected between two nodes |
| **Loop** | Any closed path through a circuit that visits no node twice |
| **Mesh** | A loop that encloses no other loop (a window of the drawing) |

</div>

Our circuit has four nodes: A, B, C and D. The three points drawn along the bottom are all node D, because ideal wire joins them. Counting dots on a drawing instead of electrically distinct points is the most common topology error. There are five branches: the source, \(R_1\), \(R_2\), \(R_3\) and \(R_4\). Some texts combine series elements such as \(R_3\) and \(R_4\) into one branch. That removes one branch and one node together, so the number of meshes does not change.

### Loops

!!! mascot-definition "Sparky’s Definition — Loop"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A loop is any closed path through a circuit that starts and ends at the same node without passing through any other node more than once.

A loop is a route you can trace with your finger. KVL holds for every one of them, however long or indirect. Our circuit has exactly three.

<div class="chapter-block" markdown>

| Loop | Path | Elements | KVL with the solved voltages |
|------|------|----------|------------------------------|
| Left | A → B → D → A | \(R_1\), \(R_2\), source | \(12 - 6 - 6 = 0\) |
| Right | B → C → D → B | \(R_3\), \(R_4\), \(R_2\) | \(6 - 2 - 4 = 0\) |
| Outer | A → B → C → D → A | \(R_1\), \(R_3\), \(R_4\), source | \(12 - 6 - 2 - 4 = 0\) |

</div>

The solved values come from Sections 3.4 and 3.5: \(R_1\) drops 6 V, \(R_2\) drops 6 V, \(R_3\) drops 2 V and \(R_4\) drops 4 V. In the right loop the walk goes **up** through \(R_2\), from D to B, so that 6 V appears as a rise while \(R_3\) and \(R_4\) are drops.

**Worked example — which loops are independent?** Add the left and right loop equations term by term. The voltage across \(R_2\) appears as a drop in the left loop and a rise in the right loop, so it cancels:

\[
\begin{aligned}
(12 - V_{R1} - V_{R2}) + (V_{R2} - V_{R3} - V_{R4}) &= 0 \\
12 - V_{R1} - V_{R3} - V_{R4} &= 0
\end{aligned}
\]

The result is the outer loop equation. It carries no new information, so only two of the three loop equations are **independent**. Writing all three and trying to solve them leaves you one equation short of what you think you have, and the algebra collapses to \(0 = 0\).

A practical rule for choosing loops is that each new loop should include at least one branch that no earlier loop used. In a flat drawing, choosing the windows always satisfies this rule.

A closed path for KVL does not even need a component on every side. It can jump across an open gap between two terminals, provided you include the voltage across the gap. For example, the path through terminals A and C sees \(V_A - V_C = 12 - 4 = 8\) V even though no single element connects them.

**Try it.** Before using the explorer below, predict how many new loops appear when you connect a resistor directly from node A to node C. Then trace them and check your count.

### Meshes

A **mesh** is a loop with no other loop inside it, like one pane of a window. Every mesh is a loop, but not every loop is a mesh. In our circuit the left and right loops are meshes, while the outer loop is not, because it surrounds both. Meshes are defined for **planar** circuits, those that can be drawn flat with no wires crossing without connecting. Counting the windows of a planar drawing gives the number of independent KVL equations at a glance, and that is why the mesh current method in Section 3.5 uses one unknown per window. If a drawing has crossing wires, first try to redraw it without them. If you cannot, use node voltages instead.

### The Topology Formula

For a connected planar circuit, the branches, nodes and meshes are related by:

\[b = n - 1 + m\]

Here \(b\) is the number of branches, \(n\) the number of nodes and \(m\) the number of meshes. KCL supplies \(n - 1\) independent equations and KVL supplies \(m\), for a total of \(b\), exactly one for each unknown branch current.

For our circuit, \(b = 5\) and \(n = 4\), so \(m = 5 - 4 + 1 = 2\), matching the two windows. KCL gives three independent equations and KVL gives two.

#### Diagram: Circuit Topology Explorer

<div class="microsim-frame">
<iframe src="/circuits/sims/circuit-topology-explorer/main.html" title="Circuit topology explorer" width="100%" height="550px" scrolling="no"></iframe>
</div>

## 3.4 The Node Voltage Method

The **node voltage method** is a systematic procedure that takes the voltages of the nodes, measured from one chosen node, as the unknowns. It needs at most \(n - 1\) equations, far fewer than one per branch.

1. Select a reference node.
2. Name the voltage of every other node with respect to the reference.
3. Write KCL at each node whose voltage is unknown.
4. Solve, then find branch currents with Ohm’s law.

### The Reference Node

The **reference node** is the node assigned a potential of 0 V, against which all other node voltages are measured. It is often called ground, but the choice is arbitrary and it need not connect to the earth. A voltage is always a difference between two points, so moving the reference shifts every node voltage by the same amount while leaving every component voltage and current unchanged. In our circuit, choosing D gives \(V_A = 12\) V. If you chose B instead, A would read +6 V and D would read −6 V, and \(R_1\) would still have 6 V across it.

!!! mascot-tip "Pro Tip: Choose the Reference Node Strategically"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    Use the ground symbol if the schematic has one. Otherwise pick a node with many branches, preferably the negative terminal of a voltage source. That fixes the other terminal at the source voltage, leaving one unknown fewer.

### Node Voltage Example

Take D as the reference. The source fixes \(V_A = 12\) V, leaving \(V_B\) and \(V_C\) unknown. At each node, add the currents **leaving** through resistors and set the sum to zero. With resistances in kilohms the currents are in milliamps.

\[
\begin{aligned}
\text{Node B:}\quad \frac{V_B - 12}{2} + \frac{V_B}{6} + \frac{V_B - V_C}{1} &= 0 \\
\text{Node C:}\quad \frac{V_C - V_B}{1} + \frac{V_C}{2} &= 0
\end{aligned}
\]

The second equation gives \(V_C = \tfrac{2}{3}V_B\). Substituting into the first gives \(V_B = 6\) V, so \(V_C = 4\) V. The branch currents follow: \(R_1\) carries \((12 - 6)/2 = 3\) mA, \(R_2\) carries \(6/6 = 1\) mA and \(R_3\) carries \((6 - 4)/1 = 2\) mA. KCL checks at B, since 3 mA = 1 mA + 2 mA.

### The Supernode Technique

A **supernode** is a boundary drawn around two non-reference nodes and the voltage source connected between them. It is needed because Ohm’s law cannot give the current through an ideal voltage source, so KCL cannot be written for either node alone. Write one KCL equation for the whole boundary, then add the **constraint** that the source imposes on the two node voltages.

For example, a 6 mA current source feeds node 1. A 2 kΩ resistor runs from node 1 to ground and a 4 kΩ resistor from node 2 to ground. A 3 V source connects the nodes, positive at node 2. The supernode gives \(6 = V_1/2 + V_2/4\) and the constraint gives \(V_2 - V_1 = 3\). Solving, \(V_1 = 7\) V and \(V_2 = 10\) V. The resistor currents, 3.5 mA and 2.5 mA, add to 6 mA.

#### Diagram: Supernode Analysis

<div class="microsim-frame">
<iframe src="/circuits/sims/supernode-analysis/main.html" title="Supernode analysis" width="100%" height="480px" scrolling="no"></iframe>
</div>

## 3.5 The Mesh Current Method

The **mesh current method** assigns one circulating current to each mesh and writes KVL around it, so a planar circuit with \(m\) meshes needs \(m\) equations. KCL is satisfied automatically, because a circulating current that enters a node also leaves it. The method is efficient when a circuit has many nodes but few meshes.

1. Assign a mesh current to every mesh, conventionally all clockwise.
2. Write KVL around each mesh.
3. Solve for the mesh currents.
4. Find branch currents and voltages as needed.

### Mesh Current Sign Convention

A branch on the edge of the circuit carries just one mesh current. A branch shared by two meshes carries a combination of both.

!!! mascot-warning "Common Mistake: Forgetting Shared-Branch Currents in Mesh Analysis"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    With both mesh currents clockwise, they pass through the shared branch in **opposite** directions, so the branch current is the **difference**, \(I_1 - I_2\), not the sum. Draw every mesh arrow before writing equations.

<div class="chapter-block" markdown>

| Situation, measured in the direction of \(I_1\) | Branch current |
|-----------|---------------|
| Only mesh 1 passes through the branch | \(I_1\) |
| Both mesh arrows point the same way in the shared branch | \(I_1 + I_2\) |
| The mesh arrows point opposite ways in the shared branch | \(I_1 - I_2\) |

</div>

### Mesh Analysis Example

In our circuit, let \(I_1\) be the clockwise current in the left mesh and \(I_2\) the clockwise current in the right mesh. With kilohms and milliamps:

\[
\begin{aligned}
\text{Mesh 1:}\quad 12 - 2I_1 - 6(I_1 - I_2) &= 0 \\
\text{Mesh 2:}\quad -6(I_2 - I_1) - 1I_2 - 2I_2 &= 0
\end{aligned}
\]

Collecting terms gives this matrix form:

\[
\begin{bmatrix} 8 & -6 \\ -6 & 9 \end{bmatrix}
\begin{bmatrix} I_1 \\ I_2 \end{bmatrix}
=
\begin{bmatrix} 12 \\ 0 \end{bmatrix}
\]

The solution is \(I_1 = 3\) mA and \(I_2 = 2\) mA, so \(R_2\) carries \(3 - 2 = 1\) mA downward. These match the node voltage results. In general, the diagonal entries are the total resistance around each mesh, and the off-diagonal entries are the negatives of the shared resistances.

### The Supermesh Technique

A **supermesh** is the outer loop formed by two meshes that share a current source. It is needed because the voltage across an ideal current source is unknown, so KVL cannot be written for either mesh alone. Write KVL around the outer loop, skipping the source branch, and add the constraint that the source places on the two mesh currents.

For example, the left mesh has a 20 V source and 2 kΩ, the right mesh has 3 kΩ, and the shared branch is a 5 mA source pointing up. The outer loop gives \(20 - 2I_1 - 3I_2 = 0\) and the constraint is \(I_2 - I_1 = 5\). Therefore \(I_1 = 1\) mA and \(I_2 = 6\) mA.

#### Diagram: Mesh vs. Supermesh Comparison

<div class="microsim-frame">
<iframe src="/circuits/sims/mesh-supermesh-compare/main.html" title="Mesh and supermesh comparison" width="100%" height="520px" scrolling="no"></iframe>
</div>

## 3.6 The Superposition Principle

The **superposition principle** states that in a linear circuit, any voltage or current equals the algebraic sum of the values produced by each independent source acting alone. The other independent sources are deactivated:

- **Voltage sources** are replaced by a short circuit (0 V).
- **Current sources** are replaced by an open circuit (0 A).

Dependent sources stay active. These replacements are done on paper; never short the terminals of a real supply.

For example, a 12 V source connects through 3 kΩ to node A, a 6 kΩ resistor runs from A to ground, and a 1 mA source pushes current into A. The voltage source alone gives a divider, \(12 \times 6/9 = 8\) V. The current source alone sees 3 kΩ in parallel with 6 kΩ, giving \(1\text{ mA} \times 2\text{ k}\Omega = 2\) V. So \(V_A = 8 + 2 = 10\) V.

!!! mascot-warning "Common Mistake: Superposing Power"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    Power depends on the square of voltage, so it does not add. Find the total voltage first. In the 6 kΩ resistor above, \(10^2/6 = 16.7\) mW, but adding the separate powers gives only 11.3 mW.

Superposition relies on linearity, so it does not apply to circuits containing nonlinear elements such as diodes.

#### Diagram: Superposition Principle Demonstrator

<div class="microsim-frame">
<iframe src="/circuits/sims/superposition-demo/main.html" title="Superposition principle demonstrator" width="100%" height="550px" scrolling="no"></iframe>
</div>

## 3.7 Load Resistance and Equivalent Resistance

!!! mascot-definition "Sparky’s Definition — Load Resistance"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    Load resistance, \(R_L\), is the resistance presented by the component or subsystem that a circuit delivers power to.

The load might be a lamp, a heater, a speaker or the input of another circuit. It is usually the part you care about, and the rest of the circuit exists to serve it. Because the load draws current, connecting it changes the voltages around it. A **smaller** load resistance draws more current and is called a heavier load. An open circuit (\(R_L\) infinite) is no load at all, and a short circuit (\(R_L = 0\)) is the most extreme one.

**Worked example — a loaded divider.** A 12 V source feeds two 1 kΩ resistors in series, and the output is taken across the lower one, \(R_2\). With nothing connected the output is 6 V. Now connect a 1 kΩ load across \(R_2\). The two are in parallel, making 500 Ω, so

\[V_{out} = 12\text{ V} \times \frac{500}{1000 + 500} = 4\text{ V}\]

The load has pulled the output down by a third. Repeating the calculation for other loads shows the pattern.

<div class="chapter-block" markdown>

| \(R_L\) | \(R_2 \parallel R_L\) | \(V_{out}\) | Load current |
|---------|----------------------:|------------:|-------------:|
| Open | 1000 Ω | 6.00 V | 0 mA |
| 100 kΩ | 990 Ω | 5.97 V | 0.060 mA |
| 10 kΩ | 909 Ω | 5.71 V | 0.571 mA |
| 1 kΩ | 500 Ω | 4.00 V | 4.00 mA |

</div>

When the load is at least ten times \(R_2\), the output stays within about 5 % of its unloaded value in this circuit. Predict the voltage for a 2 kΩ load before calculating it: it should fall between 4.00 V and 5.71 V.

### Equivalent Resistance

The **equivalent resistance**, \(R_{eq}\), of a resistor network between two terminals is the single resistance that draws the same current as the network when the same voltage is applied. It depends on which two terminals you choose.

<div class="chapter-block" markdown>

| Configuration | Formula |
|---------------|---------|
| Series | \(R_{eq} = R_1 + R_2 + \cdots + R_n\) |
| Parallel | \(\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \cdots + \dfrac{1}{R_n}\) |
| Mixed | Combine step by step using the series and parallel rules |

</div>

For example, 100 Ω in series with the parallel pair 300 Ω and 600 Ω gives \(100 + 200 = 300\,\Omega\), so a 12 V source supplies 40 mA. Some networks, notably bridge circuits, contain no series or parallel pair at all. They need the transformation in the next section.

## 3.8 Delta and Wye Configurations

Three resistors can join three terminals, here called a, b and c, in two ways.

```text
        Delta (Δ)                     Wye (Y)

     a ----[R_ab]---- b          a ----[R_a]----+----[R_b]---- b
      \              /                          |
     [R_ca]      [R_bc]                       [R_c]
         \        /                             |
          \      /                              c
             c
```

A **delta configuration** (Δ, also drawn as a pi, π) is three resistors connected in a triangle, each one directly joining two of the three terminals. It has three nodes, all of them terminals.

A **wye configuration** (Y, also drawn as a T) is three resistors that share one central node, each running from that node to one terminal. It adds a fourth, internal node.

The **delta-wye transformation** replaces one of these three-terminal networks with the other so that the resistance seen between every pair of terminals is unchanged. The rest of the circuit cannot tell them apart.

### Delta-to-Wye Transformation

Each wye resistor equals the product of the two delta resistors touching its terminal, divided by the sum of all three:

\[
\begin{aligned}
R_a &= \frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}} \\
R_b &= \frac{R_{ab}R_{bc}}{R_{ab}+R_{bc}+R_{ca}} \\
R_c &= \frac{R_{bc}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}
\end{aligned}
\]

For \(R_{ab} = 30\,\Omega\), \(R_{bc} = 20\,\Omega\) and \(R_{ca} = 50\,\Omega\), the sum is 100 Ω and the wye values are \(R_a = 15\,\Omega\), \(R_b = 6\,\Omega\) and \(R_c = 10\,\Omega\). Check terminals a and b: the delta gives 30 Ω in parallel with 70 Ω, which is 21 Ω, and the wye gives \(15 + 6 = 21\,\Omega\).

### Wye-to-Delta Transformation

Each delta resistor equals the sum of the three pairwise products of the wye resistors, divided by the wye resistor at the **opposite** terminal. Call that sum \(P = R_aR_b + R_bR_c + R_cR_a\):

\[R_{ab} = \frac{P}{R_c} \qquad R_{bc} = \frac{P}{R_a} \qquad R_{ca} = \frac{P}{R_b}\]

With the wye values above, \(P = 300\,\Omega^2\), which returns 30 Ω, 20 Ω and 50 Ω. In the balanced case, where all three are equal, the rules reduce to \(R_Y = R_\Delta / 3\).

#### Diagram: Delta-Wye Transformation Calculator

<div class="microsim-frame">
<iframe src="/circuits/sims/delta-wye-transform/main.html" title="Delta-wye transformation calculator" width="100%" height="520px" scrolling="no"></iframe>
</div>

## 3.9 Circuit Simplification

**Circuit simplification** is the step-by-step replacement of parts of a circuit with simpler equivalents until the quantity you want is easy to calculate.

1. Identify resistors that are truly in series or truly in parallel.
2. Combine them and redraw the circuit.
3. If no pair remains, apply a delta-wye transformation.
4. Repeat until one equivalent resistance remains, then work backward.

!!! mascot-tip "Pro Tip: Simplify in the Easy Order"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    Exhaust series and parallel reductions before reaching for delta-wye. They are quicker and give fewer chances for arithmetic errors.

For example, this bridge has no series or parallel pair:

```text
               T
             /   \
        30 Ω       50 Ω
           /       \
          L --20 Ω-- R
           \       /
        14 Ω       30 Ω
             \   /
               G
```

The upper triangle T, L, R is the delta just converted, giving 15 Ω to T, 6 Ω to L and 10 Ω to R. The two lower paths are now series pairs, \(6 + 14 = 20\,\Omega\) and \(10 + 30 = 40\,\Omega\), in parallel with each other. So \(R_{eq} = 15 + (20 \parallel 40) = 28.3\,\Omega\).

#### Diagram: Circuit Simplification Step-by-Step

<div class="microsim-frame">
<iframe src="/circuits/sims/circuit-simplification/main.html" title="Step-by-step circuit simplification" width="100%" height="580px" scrolling="no"></iframe>
</div>

## 3.10 Choosing an Analysis Method

The best method depends on the circuit and on what you need to know.

<div class="chapter-block" markdown>

| Circuit characteristic | Recommended method |
|-----------------------|-------------------|
| Fewer unknown node voltages than meshes | Node voltage method |
| Fewer meshes than unknown node voltages | Mesh current method |
| Multiple independent sources | Superposition (then either method) |
| Need only one current or voltage | Simplification and Ohm’s law |
| Bridge topology, equivalent resistance wanted | Delta-wye transformation first |
| Voltage source between non-reference nodes | Supernode technique |
| Current source shared between meshes | Supermesh technique |
| Non-planar circuit | Node voltage method |

</div>

Both systematic methods solve any planar linear circuit, so choose the one with fewer simultaneous equations. Then verify the answer with the law you did not build it from: check KCL after a mesh solution, or KVL after a node solution.

## 3.11 Systematic Analysis: The Matrix Approach

For larger circuits, writing the equations as a matrix lets a calculator or computer solve them.

- **Node voltage form:** \(\mathbf{G}\mathbf{V} = \mathbf{I}\), where \(\mathbf{G}\) holds conductances, \(\mathbf{V}\) the unknown node voltages and \(\mathbf{I}\) the source currents injected into each node.
- **Mesh current form:** \(\mathbf{R}\mathbf{I} = \mathbf{V}\), where \(\mathbf{R}\) holds resistances, \(\mathbf{I}\) the mesh currents and \(\mathbf{V}\) the source voltage rises around each mesh.

For our circuit’s nodes B and C, using millisiemens, volts and milliamps:

\[
\begin{bmatrix} \tfrac{5}{3} & -1 \\ -1 & \tfrac{3}{2} \end{bmatrix}
\begin{bmatrix} V_B \\ V_C \end{bmatrix}
=
\begin{bmatrix} 6 \\ 0 \end{bmatrix}
\]

The 6 on the right is \(12\text{ V} / 2\text{ k}\Omega\), the source term moved across from the node B equation. Solving returns \(V_B = 6\) V and \(V_C = 4\) V.

For resistive circuits with independent sources of the matching kind (current sources for node equations, voltage sources for mesh equations), the matrix is **symmetric**. Each diagonal entry is the total conductance or resistance belonging to that node or mesh, and each off-diagonal entry is the negative of the shared value. An asymmetric matrix in such a circuit signals a sign or bookkeeping error. Dependent sources can break the symmetry legitimately.

#### Diagram: Matrix Equation Builder

<div class="microsim-frame">
<iframe src="/circuits/sims/matrix-equation-builder/main.html" title="Matrix equation builder" width="100%" height="550px" scrolling="no"></iframe>
</div>

## Chapter Summary

- **KCL** conserves charge: the currents at a node, or crossing any closed boundary, sum to zero.
- **KVL** conserves energy: the voltages around any loop sum to zero.
- **Topology** sets the equation count: \(n - 1\) from KCL and \(m\) from KVL.
- **Node voltage and mesh current methods** solve linear circuits systematically, with supernodes and supermeshes for awkward sources.
- **Superposition** adds the effects of separate sources in linear circuits, but not their powers.
- **Loads** change the voltages they draw from.
- **Delta-wye transformation** unlocks networks that series and parallel rules cannot reduce.

### Key Equations Reference

<div class="equation-reference" markdown>

| Concept | Equation |
|---------|----------|
| KCL | \(\sum i_k = 0\) |
| KVL | \(\sum v_k = 0\) |
| Topology (planar) | \(b = n - 1 + m\) |
| Delta to wye | \(R_a = R_{ab}R_{ca}/(R_{ab}+R_{bc}+R_{ca})\) |
| Wye to delta | \(R_{ab} = (R_aR_b + R_bR_c + R_cR_a)/R_c\) |

</div>

### What's Next

[Chapter 4](../04-dc-circuit-analysis/index.md) adds Thévenin and Norton equivalent circuits, source transformations and the maximum power transfer theorem, which answer how to deliver the most power to a load.

??? question "Chapter 3 Review: Test Your Understanding"

    1. At a node with four wires, currents of 3 A, −5 A and 4 A flow in three of them (positive means into the node). What current flows in the fourth?
    2. A loop holds a 9 V battery and two resistors, 3 Ω and 6 Ω. What is the current?
    3. When should you use a supernode?
    4. What is the difference between a loop and a mesh?
    5. A planar circuit has 4 nodes and 6 branches. How many meshes does it have?

    **Answers:**

    1. KCL gives \(3 + (-5) + 4 + I_4 = 0\), so \(I_4 = -2\) A: 2 A flows out of the node.
    2. KVL gives \(9 - 3I - 6I = 0\), so \(I = 1\) A.
    3. When a voltage source connects two non-reference nodes, because its current cannot be found from Ohm’s law.
    4. A mesh is a loop that contains no other loop inside it.
    5. From \(b = n - 1 + m\), \(6 = 4 - 1 + m\), so \(m = 3\).

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (17)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Kirchhoff's Voltage Law | 301 |
| Kirchhoff's Current Law | 297 |
| Loop | 307 |
| Mesh | 5 |
| Circuit Topology | 314 |
| Node Voltage Method | 4 |
| Reference Node | 5 |
| Supernode | 2 |
| Mesh Current Method | 4 |
| Supermesh | 2 |
| Superposition Principle | 2 |
| Load Resistance | 7 |
| Equivalent Resistance | 2 |
| Delta Configuration | 3 |
| Wye Configuration | 3 |
| Delta-Wye Transformation | 2 |
| Circuit Simplification | 1 |

</details>

</div>
