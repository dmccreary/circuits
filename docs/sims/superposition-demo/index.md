---
title: Superposition Principle Demonstrator
description: Interactive demonstration of the superposition principle showing how each independent source contributes separately to branch currents and node voltages, with the total equal to the sum of individual contributions.
---

# Superposition Principle Demonstrator

<iframe src="main.html" width="100%" height="655px" scrolling="no"></iframe>

[Run in fullscreen](main.html){ .md-button .md-button--primary }

## Description

This MicroSim decomposes a circuit with two independent sources into two sub-circuits, each with one source active and the other replaced by its internal resistance (voltage source → short, current source → open). The contribution of each source to the current through \(R_1\) is shown separately, along with their sum.

Current through \(R_1\) counts as positive when it flows left to right, from \(V_s\) toward node A. The current source pushes current into node A, so its share flows through \(R_1\) the other way and is negative. With the starting values, \(V_s\) alone gives 2.40 mA and \(I_s\) alone gives −1.20 mA, so the total is 1.20 mA.

**Try it:** find a value of \(I_s\) that makes the total current through \(R_1\) zero. Then check it with \(I_s R_3 = V_s\).

## Key Concepts

- **Superposition** states that in a linear circuit, any response (voltage or current) equals the sum of responses caused by each independent source acting alone.
- To isolate one source: replace all other **voltage sources with short circuits** and **current sources with open circuits**.
- Superposition applies only to **linear circuits** — it cannot be used directly for power (which is quadratic in V or I).
- The principle is powerful for circuits with multiple sources and for analyzing sensitivity to individual sources.
- Superposition is the basis for transfer functions, convolution, and Fourier analysis in AC and signal theory.

[Chapter 3 — Kirchhoff's Laws and Topology](../../chapters/03-kirchhoffs-laws-topology/index.md)
