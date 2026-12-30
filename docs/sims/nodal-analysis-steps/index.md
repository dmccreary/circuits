---
title: Nodal Analysis Steps
description: Work through a circuit with two unknown node voltages in six steps, from choosing a reference node to finding branch currents.
---

# Nodal Analysis Steps

<iframe src="main.html" title="Nodal Analysis Steps" height="565px" width="100%" scrolling="no"></iframe>

[Run the Nodal Analysis Steps MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

A 10 V source feeds node 1 through \(R_1 = 1\) kΩ. From node 1, \(R_2 = 2\) kΩ goes to ground and \(R_3 = 2\) kΩ goes to node 2. From node 2, \(R_4 = 4\) kΩ goes to ground. The simulation writes KCL at each node, puts the equations in matrix form and solves them.

**Learning objective:** Write and solve the KCL equations for a circuit with two unknown node voltages, and check the result with branch currents.

## Try It

1. Before pressing **Next Step**, write the KCL equation at each node on paper. Compare them with steps 2 and 3.
2. **Predict.** Will \(V_2\) be higher or lower than \(V_1\)? Explain it using the direction of the current in \(R_3\).
3. Solve your two equations and compare the voltages with step 5.
4. Turn on **Show All Currents**. Check that the current entering each node equals the current leaving it.

## Limitations

The component values are fixed, so this is a worked example to follow and check. The source is ideal.

## Related Chapters

- [Chapter 4 — DC Circuit Analysis](../../chapters/04-dc-circuit-analysis/index.md)
