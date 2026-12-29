---
title: Chapter 13 — Operational Amplifiers
description: Ideal op-amp model, negative feedback, and fundamental op-amp circuit configurations
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.05
---

<div class="unit1-styled" markdown>

# Chapter 13 — Operational Amplifiers

<details class="video-overview">
<summary><strong>Chapter Overview</strong> (click to expand)</summary>

The operational amplifier — "op-amp" for short — is the most versatile and widely used analog IC ever designed. Originally developed for analog computers to perform mathematical operations like integration and summation, the modern op-amp costs pennies, fits in a package smaller than your thumbnail, and can amplify, filter, buffer, compare, and process signals with extraordinary precision. Understanding op-amps unlocks the entire world of analog circuit design.

This chapter begins with the ideal op-amp model, whose three defining characteristics — infinite open-loop gain, infinite input impedance, and zero output impedance — make analysis beautifully simple. From there, the chapter introduces negative feedback: the mechanism that transforms a wildly over-powered amplifier into a precise, stable, and predictable circuit element. Two golden rules emerge from this analysis (virtual short and no input current) and become the toolkit for solving every op-amp circuit that follows.

The chapter then systematically develops the fundamental configurations: the inverting amplifier, the non-inverting amplifier, and the unity-gain voltage follower. It extends these to arithmetic circuits (summing, difference, and instrumentation amplifiers), then explores integrators and differentiators — circuits that perform calculus on electrical signals. The chapter closes with practical limitations: gain-bandwidth product, slew rate, input offset voltage, bias current, and common-mode rejection, equipping students to select real op-amps and design around their constraints.

**Key Takeaways**

1. The ideal op-amp model (A→∞, Z_in→∞, Z_out→0) combined with negative feedback produces two golden rules — virtual short (V+ = V−) and no input current (I+ = I− = 0) — that solve virtually every linear op-amp circuit without complicated algebra.
2. Closed-loop gain depends entirely on the external feedback network, not on the op-amp's open-loop gain, which is why op-amp circuits are stable and repeatable despite large gain variations between individual chips.
3. Real op-amps are bounded by gain-bandwidth product (higher gain means narrower bandwidth), slew rate (maximum output rate of change), and small DC imperfections (offset voltage, bias current) that must be accounted for in precision designs.

</details>

## Summary

<div class="chapter-block">
<p style="color: #333; line-height: 1.85; font-size: 1.02rem; margin: 0;">
This chapter provides comprehensive coverage of operational amplifiers, the foundational building blocks of analog electronics. Students will master the ideal op-amp model and discover how negative feedback transforms enormous open-loop gain into precise, predictable closed-loop behavior governed by just two golden rules. The chapter develops all fundamental op-amp configurations — inverting, non-inverting, voltage follower, summing, difference, instrumentation, integrator, and differentiator — through systematic analysis and worked design examples. Practical limitations including gain-bandwidth product, slew rate, input offset voltage, bias current, CMRR, and saturation are addressed to prepare students for real-world op-amp selection and design.
</p>
</div>

## Concepts Covered

<div style="background: #F8F6FF; border: 2px solid #D4C8FF; border-radius: 12px; padding: 20px 24px; margin: 1rem 0;" markdown>

<details markdown>
<summary>Concepts and impact scores (30)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Operational Amplifier | 261 |
| Ideal Op-Amp | 39 |
| Op-Amp Symbol | 58 |
| Inverting Input | 3 |
| Non-Inverting Input | 3 |
| Op-Amp Output | 51 |
| Open-Loop Gain | 45 |
| Closed-Loop Gain | 5 |
| Negative Feedback | 44 |
| Positive Feedback | 1 |
| Virtual Short | 20 |
| Virtual Ground | 10 |
| Inverting Amplifier | 9 |
| Non-Inverting Amplifier | 9 |
| Voltage Follower | 3 |
| Buffer Amplifier | 2 |
| Summing Amplifier | 1 |
| Difference Amplifier | 5 |
| Instrumentation Amplifier | 1 |
| Integrator Circuit | 1 |
| Differentiator Circuit | 1 |
| Op-Amp Bandwidth | 2 |
| Gain-Bandwidth Product | 1 |
| Slew Rate | 1 |
| Input Offset Voltage | 1 |
| Input Bias Current | 1 |
| Common Mode Rejection | 1 |
| CMRR | 2 |
| Op-Amp Saturation | 4 |
| Rail-to-Rail Op-Amp | 1 |

</details>


</div>

---

## Prerequisites

<div markdown style="background: #F8F6FF; border: 2px solid #D4C8FF; border-radius: 12px; padding: 20px 24px; margin: 1rem 0; box-shadow: 0 2px 8px rgba(90,61,237,0.07);">

Before beginning this chapter, students should have:

- Understanding of Ohm's Law and series/parallel circuit analysis ([Chapter 2](../02-ohms-law-basic-configurations/index.md))
- DC circuit analysis methods including node voltage and superposition ([Chapter 4](../04-dc-circuit-analysis/index.md))
- Frequency response concepts and Bode plots ([Chapter 11](../11-frequency-response-bode/index.md))

</div>

<div style="background: #E8F5E9; border: 2px solid #A5D6A7; border-radius: 12px; padding: 18px 24px; margin: 2rem 0; box-shadow: 0 2px 8px rgba(76,175,80,0.08);">
<p style="margin:0;color:#2E7D32;font-weight:600;font-size:1.02rem;">
&#128214; Ready to start?
<a href="content/" style="color:#1565C0;font-weight:700;margin-left:0.5rem;">Continue to Chapter Content &rarr;</a>
</p>
</div>

</div>

[See Annotated References](./references.md)
