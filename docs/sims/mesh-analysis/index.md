---
title: Mesh Analysis Step-Through
description: Work through a two-mesh circuit in six steps, from assigning mesh currents to finding the current in each resistor.
---

# Mesh Analysis Step-Through

<iframe src="main.html" title="Mesh Analysis Step-Through" height="595px" width="100%" scrolling="no"></iframe>

[Run the Mesh Analysis Step-Through MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

Two meshes share the resistor \(R_2\). Both mesh currents are taken clockwise, so \(R_2\) carries \(I_1 - I_2\), counted as positive downward. Each source drives its own mesh current clockwise. With resistances in kilohms and currents in milliamps, KVL gives

\[\begin{aligned} 3I_1 - 2I_2 &= V_{s1} \\ -2I_1 + 3I_2 &= V_{s2} \end{aligned}\]

**Learning objective:** Write and solve the KVL equations for a two-mesh circuit, and find the current in a shared resistor.

## Try It

1. With \(V_{s1} = 10\) V and \(V_{s2} = 5\) V, write both KVL equations on paper. Then use **Next Step** to compare them with steps 2 and 3.
2. **Predict.** Set \(V_{s2} = 0\) and solve for both mesh currents before you open step 5. Why is \(I_2\) not zero when its source is off?
3. Find source values that make the current in \(R_2\) zero. What must be true of the two mesh currents?
4. Set \(V_{s1} = 10\) V and \(V_{s2} = 15\) V. Which way does the current in \(R_2\) flow now? Check step 6.

## Limitations

The resistor values are fixed, and the sources are ideal. The displayed currents are rounded to 0.1 mA.

## Related Chapters

- [Chapter 4 — DC Circuit Analysis](../../chapters/04-dc-circuit-analysis/index.md)
