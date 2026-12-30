---
title: Chapter 13 — Operational Amplifiers
description: Predict and design op-amp circuits with the ideal model and negative feedback, then check real limits such as bandwidth, slew rate, offset and saturation
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 13 — Operational Amplifiers

<div data-tts-summary="true" markdown>

How can an amplifier with a gain of 200,000, a figure that varies widely from chip to chip, give you a gain of exactly 10 every time? Two resistors and a feedback wire decide the answer, and you can predict it with Ohm’s law and Kirchhoff’s current law.

**Learning goals**

- Use the ideal op-amp model and the two golden rules to analyze circuits that have negative feedback.
- Design inverting, non-inverting, follower, summing, difference, instrumentation, integrator and differentiator circuits.
- Check a design against real limits: supply rails, output current, bandwidth, slew rate, offset voltage, bias current and common-mode rejection.

</div>

**Prerequisites** — Ohm’s law and series and parallel circuits ([Chapter 2](../02-ohms-law-basic-configurations/index.md)), node voltage analysis ([Chapter 4](../04-dc-circuit-analysis/index.md)) and Bode plots ([Chapter 11](../11-frequency-response-bode/index.md)).

## 13.1 Introduction

A microphone produces a few millivolts. A loudspeaker driver, a meter or an analog-to-digital converter needs volts. The part that usually bridges the gap is the **operational amplifier**, or op-amp.

!!! mascot-definition "Sparky’s Definition — Operational Amplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An operational amplifier is a high-gain DC-coupled voltage amplifier with two differential inputs and, usually, one single-ended output. It amplifies the difference between its two input voltages.

The name comes from 1940s analog computers, where these amplifiers performed mathematical *operations* such as addition and integration. Early versions used vacuum tubes. The integrated 741, introduced in 1968, put the whole amplifier on one inexpensive chip. Today op-amps appear in microphone preamplifiers, active filters, sensor interfaces, motor controllers and medical instruments.

### What Is Inside

You can treat an op-amp as a single part, but a rough picture of its three stages explains its limits.

| Stage | Job | Limit it causes in a real part |
|---|---|---|
| Differential input stage | Subtracts one input voltage from the other | Offset voltage, bias current, imperfect common-mode rejection |
| Voltage gain stage | Multiplies that difference by a very large number | Finite gain, bandwidth and slew rate |
| Output stage | Supplies current to the load from the power supply | Output current limit and output voltage swing |

An op-amp does not create energy. The extra power delivered to the load comes from its DC power supply, and the input signal only controls how much of it flows.

### The Basic Relationship

With node voltages measured from ground, the output of an op-amp in its linear region is

\[V_{out} = A\,(V_+ - V_-)\]

where \(V_+\) and \(V_-\) are the voltages at the two inputs (volts) and \(A\) is the voltage gain with no feedback (no unit).

### Worked Example: How Small Is the Input Difference?

An op-amp has \(A = 200{,}000\) and runs from ±12 V supplies. Its output can swing to about ±11 V. Find the output when \(V_+ = 1.000020\text{ V}\) and \(V_- = 1.000000\text{ V}\), and the largest input difference that keeps the output linear.

The inputs differ by 20 µV:

\[V_{out} = 200{,}000 \times 20\,\mu\text{V} = 4.0\text{ V}\]

The output reaches the 11 V limit when the difference is

\[|V_+ - V_-|_{max} = \frac{11\text{ V}}{200{,}000} = 55\,\mu\text{V}\]

The 1 V that is common to both inputs has no effect in the ideal model. Only the difference matters. A difference of 55 µV is too small to set reliably by hand, which is why practical amplifiers use feedback.

### Choosing a Part

The table gives approximate typical values for three widely used op-amps. Always read the data sheet for the exact part and supply voltage.

| Part | Input type | Gain-bandwidth product | Slew rate | Often used for |
|---|---|---|---|---|
| 741 | Bipolar | 1 MHz | 0.5 V/µs | Teaching and legacy circuits |
| LM358 | Bipolar, dual | 1 MHz | 0.3 V/µs | Low-cost single-supply sensor circuits |
| TL071 | JFET | 3 MHz | 13 V/µs | Audio and high-resistance sources |

## 13.2 The Ideal Op-Amp Model

A real op-amp contains dozens of transistors. To analyze a circuit you rarely need them.

!!! mascot-definition "Sparky’s Definition — Ideal Op-Amp"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An ideal op-amp is a model with infinite open-loop gain (\(A \to \infty\)), infinite input impedance (\(Z_{in} \to \infty\)) and zero output impedance (\(Z_{out} \to 0\)).

### Ideal Op-Amp Characteristics

| Property | Ideal value | Practical significance |
|---|---|---|
| Open-loop gain \(A\) | \(\infty\) | Without feedback, any input difference drives the output to a rail |
| Input impedance \(Z_{in}\) | \(\infty\) | No current flows into the input terminals |
| Output impedance \(Z_{out}\) | 0 | The load does not pull the output voltage down |
| Bandwidth | \(\infty\) | Works equally at all frequencies |
| CMRR | \(\infty\) | Perfectly rejects common-mode signals |
| Slew rate | \(\infty\) | Output can change instantly |

The model says nothing about power. You still have to remember that a real output cannot go beyond its supply rails and cannot deliver unlimited current.

### Worked Example: How Good Is the Ideal Model?

A non-inverting amplifier uses \(R_f = 99\text{ k}\Omega\) and \(R_i = 1\text{ k}\Omega\). The ideal model predicts a gain of \(1 + 99/1 = 100\). The real op-amp has \(A = 100{,}000\). The fraction of the output fed back is

\[\beta = \frac{R_i}{R_i + R_f} = \frac{1}{100} = 0.01\]

Including the finite gain,

\[A_{CL} = \frac{A}{1 + A\beta} = \frac{100{,}000}{1 + 1000} = 99.90\]

The ideal answer is high by only 0.1%. Resistors with 1% tolerance cause a much larger error than the model does. The approximation gets worse when the required gain is large or the signal frequency is high, because then \(A\beta\) is no longer much greater than 1.

### The Op-Amp Symbol

!!! mascot-definition "Sparky’s Definition — Op-Amp Symbol"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The op-amp symbol is a triangle that points toward the output, with an inverting input marked (−), a non-inverting input marked (+), and two power supply terminals.

```text
                 V+ supply
                    |
                |\  |
     V-  -------|-\ |
     (inverting)|  \|
                |   >---------- Vout
     V+  -------|+ /
 (non-inverting)| /|
                |/ |
                   |
                 V- supply
```

The five terminals are:

- **Inverting input (−):** a rising voltage here makes the output fall.
- **Non-inverting input (+):** a rising voltage here makes the output rise.
- **Output:** at the point of the triangle.
- **Positive supply:** often labeled \(V_{CC}\) or \(V_{DD}\), commonly +5 V to +18 V.
- **Negative supply:** often labeled \(V_{EE}\), commonly −5 V to −18 V, or ground in a single-supply circuit.

Note that V+ and V− are used two ways in data sheets. In this chapter \(V_+\) and \(V_-\) mean the *input* voltages, and the supply voltages are written \(+V_S\) and \(-V_S\).

Schematics often leave out the supply connections, but they must always be wired. Schematics also may draw (+) above (−), so read the signs inside the triangle before you wire anything.

**Example.** A symbol is drawn with +12 V and −12 V supplies, the (−) input wired to ground and 1 mV applied to (+). With no feedback, \(A = 100{,}000\) asks for 100 V. The output can only reach about +11 V. Swap the two input connections and it goes to about −11 V.

### Inverting Input

The **inverting input** is the terminal marked (−). A signal applied to it, with the other input held fixed, appears at the output with the opposite sign: the output moves down when this input moves up.

In the basic equation it carries the minus sign, \(V_{out} = A(V_+ - V_-)\). For example, hold the (+) input at 0 V and take \(A = 100{,}000\). An input of \(V_- = +30\,\mu\text{V}\) gives

\[V_{out} = 100{,}000 \times (0 - 30\,\mu\text{V}) = -3\text{ V}\]

The word *inverting* describes what the terminal does to a signal, not the sign of the voltage on it. The (−) input may sit at a positive voltage, a negative voltage or zero. In linear circuits it is also the place where negative feedback returns, so most of the resistor networks in this chapter connect to it.

### Non-Inverting Input

The **non-inverting input** is the terminal marked (+). A signal applied to it, with the other input held fixed, appears at the output with the same sign: the output moves up when this input moves up.

Hold the (−) input at 0 V and apply \(V_+ = +30\,\mu\text{V}\) with \(A = 100{,}000\). The output is +3 V, the mirror image of the result for the inverting input.

The (+) sign does not mean the terminal must be positive, and it is not a power connection. Designers use this input in two main ways. It can receive the signal, which gives high input impedance and no sign change. It can also be held at a fixed reference voltage, such as ground or half the supply, while the signal goes to the inverting side.

### Op-Amp Output

!!! mascot-definition "Sparky’s Definition — Op-Amp Output"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The op-amp output is the single terminal that delivers the amplified voltage, measured from ground. It can source current to the load or sink current from it, within the limits set by the supplies and the output stage.

The output behaves like a controlled voltage source. Ideally it holds the required voltage for any load. A real output has two separate limits. Its **voltage swing** stops short of the supply rails. Its **current** is limited, often to a few tens of milliamps for a general-purpose part. The load and the feedback resistor both draw from that current budget.

#### Worked Example: Check the Output Current

An inverting amplifier must hold 10 V at its output. The load is 2 kΩ to ground and \(R_f = 100\text{ k}\Omega\). The far end of \(R_f\) sits at 0 V, as section 13.5 explains. Then

\[
\begin{aligned}
I_{load} &= \frac{10\text{ V}}{2\text{ k}\Omega} = 5.0\text{ mA} \\
I_f &= \frac{10\text{ V}}{100\text{ k}\Omega} = 0.1\text{ mA} \\
I_{out} &= I_{load} + I_f = 5.1\text{ mA}
\end{aligned}
\]

That is within reach of a typical part. Now replace the load with 100 Ω. It would need 100 mA. If the op-amp limits at 25 mA, the output can reach only about \(25\text{ mA} \times 100\,\Omega = 2.5\text{ V}\), and the waveform is flattened even though the voltage is far from the rails. To drive a speaker or motor, add a power stage or use a part designed for that current.

## 13.3 Open-Loop vs. Closed-Loop Gain

### Open-Loop Gain

!!! mascot-definition "Sparky’s Definition — Open-Loop Gain"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Open-loop gain \(A_{OL}\) is the op-amp’s own differential voltage gain with no feedback: \(A_{OL} = V_{out}/(V_+ - V_-)\).

At DC it is typically 100,000 (100 dB) to 1,000,000 (120 dB). It is not a dependable number. It differs between chips of the same type, changes with temperature and load, and falls as frequency rises.

Open-loop operation is poor for linear amplification but is the idea behind a **comparator**, a circuit whose output says which of two voltages is larger.

#### Worked Example: A Voltage Comparator

A sensor voltage drives the (+) input and a 2.500 V reference drives (−). The supplies allow an output of ±11 V and \(A_{OL} = 200{,}000\) (106 dB).

- Sensor at 2.501 V: the difference is +1 mV, which asks for +200 V. The output saturates near +11 V.
- Sensor at 2.499 V: the difference is −1 mV. The output saturates near −11 V.

The output flips across an input window only \(2 \times 11/200{,}000 = 110\,\mu\text{V}\) wide. Dedicated comparator chips do this job faster and recover from saturation better than op-amps.

!!! mascot-warning "Common Mistake: Golden Rules Without Negative Feedback"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    The golden rule \(V_+ = V_-\) applies **only** when negative feedback is present and the op-amp is in its linear region. A comparator has no negative feedback, so its inputs can differ by volts. Check that the output you calculate lies inside the supply rails before you trust it.

### Closed-Loop Gain

**Closed-loop gain** \(A_{CL}\) is the overall gain \(V_{out}/V_{in}\) of the whole circuit once a feedback network connects the output back to an input. Let \(\beta\) be the fraction of the output fed back to the inverting input. For a signal applied to the (+) input,

\[A_{CL} = \frac{A_{OL}}{1 + A_{OL}\beta}\]

When the **loop gain** \(A_{OL}\beta\) is much greater than 1, this becomes

\[A_{CL} \approx \frac{1}{\beta}\]

For example, take \(\beta = 0.01\). A chip with \(A_{OL} = 100{,}000\) gives 99.90 and a chip with \(A_{OL} = 200{,}000\) gives 99.95. Doubling the open-loop gain changes the result by only 0.05%, because the resistors set the gain.

| Mode | Gain | Behavior | Use |
|---|---|---|---|
| Open-loop | \(A_{OL} \approx 10^5\) | Saturates with tiny inputs | Comparisons |
| Closed-loop | \(\approx 1/\beta\) | Stable and predictable | Amplifiers, filters |

## 13.4 Negative Feedback

!!! mascot-definition "Sparky’s Definition — Negative Feedback"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Negative feedback returns a fraction of the output to the inverting input so that it opposes changes in the difference \(V_+ - V_-\).

### How Negative Feedback Works

Suppose the input at (+) steps upward.

1. The difference \(V_+ - V_-\) becomes positive, so the output starts to rise.
2. A fraction of the output is fed back to the (−) input.
3. The rising voltage at (−) shrinks the difference.
4. The output slows as the difference shrinks.
5. It settles where the small remaining difference, times \(A_{OL}\), equals the output voltage.

The benefits go beyond setting the gain:

- **Less distortion:** nonlinearity inside the op-amp is divided down by the loop gain.
- **More bandwidth:** you trade surplus gain for a wider frequency range.
- **Lower output impedance:** the output holds its voltage better under load.
- **Less sensitivity:** temperature and supply changes have little effect on gain.

### Worked Example: Follow the Loop

A non-inverting amplifier has \(R_i = 1\text{ k}\Omega\), \(R_f = 9\text{ k}\Omega\), \(A_{OL} = 100{,}000\) and \(V_{in} = 0.5\text{ V}\). Here \(\beta = 1/10\).

\[V_{out} = \frac{A_{OL}}{1 + A_{OL}\beta}\,V_{in} = \frac{100{,}000}{10{,}001} \times 0.5 = 4.9995\text{ V}\]

The voltage returned to (−) is

\[V_- = \beta V_{out} = 0.49995\text{ V}\]

so the inputs differ by only 50 µV. The loop has arranged for (−) to track (+) almost exactly, which is the virtual short of the next section.

### Positive Feedback

**Positive feedback** returns part of the output to the non-inverting (+) input, so a change in the output pushes the input difference further in the same direction. It reinforces changes and drives the output to a rail. It is used on purpose in oscillators and Schmitt triggers, never to set the gain of a linear amplifier.

A Schmitt trigger is a comparator with two switching thresholds. Put the signal on (−), 10 kΩ from (+) to ground, and 90 kΩ from the output to (+). With ±13 V output limits, the (+) input sits at one tenth of the output, so the thresholds are +1.3 V and −1.3 V. The signal must cross the far threshold to flip the output again, so noise smaller than 2.6 V peak to peak cannot make it chatter.

| Feedback type | Returns to | Effect | Applications |
|---|---|---|---|
| Negative | Inverting (−) input | Stabilizing | Amplifiers, filters, integrators |
| Positive | Non-inverting (+) input | Regenerative | Oscillators, Schmitt triggers |

## 13.5 The Golden Rules: Virtual Short and Virtual Ground

For an ideal op-amp with negative feedback, two rules solve almost every linear circuit.

!!! mascot-thinking "Key Reasoning: The Two Golden Rules"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    1. **Virtual short:** \(V_+ = V_-\), because feedback drives the difference to zero.
    2. **No input current:** \(I_+ = I_- = 0\), because the input impedance is infinite.

    Apply these two rules, then write Kirchhoff’s current law at the input node.

### Golden Rule 1 — Virtual Short

!!! mascot-definition "Sparky’s Definition — Virtual Short"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A virtual short is the condition \(V_+ = V_-\) that negative feedback maintains between the inputs of a high-gain op-amp, even though no current flows from one input to the other.

It is not a real short circuit, because no wire joins the inputs. The reason is the size of the gain: for any finite output, \(V_+ - V_- = V_{out}/A_{OL}\), and this goes to zero as \(A_{OL}\) grows. The op-amp cannot force its inputs together by itself. It changes its output until the external feedback network brings (−) to the same voltage as (+).

#### Worked Example: Use the Virtual Short

A non-inverting amplifier has \(R_i = 2\text{ k}\Omega\), \(R_f = 8\text{ k}\Omega\), ±15 V supplies with a ±13 V output limit, and \(V_{in} = 0.8\text{ V}\).

The virtual short gives \(V_- = 0.8\text{ V}\). The current in \(R_i\), flowing from the (−) node to ground, is

\[I = \frac{0.8\text{ V}}{2\text{ k}\Omega} = 0.4\text{ mA}\]

No current enters the input, so the same 0.4 mA flows through \(R_f\):

\[V_{out} = 0.8\text{ V} + (0.4\text{ mA})(8\text{ k}\Omega) = 4.0\text{ V}\]

Now raise \(V_{in}\) to 3 V. The rule would predict 15 V, which the output cannot reach. It stops at 13 V, so \(V_- = 13 \times 2/10 = 2.6\text{ V}\) while \(V_+ = 3\text{ V}\). The virtual short has broken.

### Golden Rule 2 — No Input Current

\[I_+ = I_- = 0\]

This follows from the infinite input impedance of the ideal op-amp. Any current that arrives at a node connected to an input must leave through other components, such as the feedback resistor. It never goes into the op-amp input. Note that the *output* terminal can and does carry current.

### Virtual Ground

!!! mascot-definition "Sparky’s Definition — Virtual Ground"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A virtual ground is a node held at 0 V by negative feedback without being connected to ground. It appears at the inverting input when the non-inverting input is grounded.

It is the special case of the virtual short with \(V_+ = 0\):

\[V_+ = 0 \quad \Rightarrow \quad V_- = 0\]

| Node | Voltage | Where the arriving current goes |
|---|---|---|
| Real ground | 0 V | Into the ground connection |
| Virtual ground | 0 V | Through the feedback path to the op-amp output |

#### Worked Example: Current Through a Virtual Ground

An inverting amplifier has \(R_i = 4\text{ k}\Omega\), \(R_f = 12\text{ k}\Omega\) and \(V_{in} = +2\text{ V}\). The input resistor has 2 V on one end and 0 V on the other, so 0.5 mA flows toward the node. All of it continues through \(R_f\), dropping 6 V in the direction of current flow:

\[V_{out} = 0 - (0.5\text{ mA})(12\text{ k}\Omega) = -6\text{ V}\]

With a finite gain of 100,000 the node is not exactly at zero. It sits at \(-V_{out}/A_{OL} = +60\,\mu\text{V}\), small enough to ignore here.

#### Diagram: Op-Amp Golden Rules

Predict \(V_{out}\) for \(V_{in} = 1\text{ V}\) and \(R_f/R_i = 10\), then step through the four stages with **Next**. Raise \(V_{in}\) to 2 V and watch the output stop at the simulator’s ±15 V limit. In a real clipped circuit the (−) node would also leave 0 V, although the drawing keeps showing zero.

<div class="microsim-frame">
<iframe src="/circuits/sims/opamp-golden-rules/main.html" width="100%" height="440px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

## 13.6 Inverting Amplifier

!!! mascot-definition "Sparky’s Definition — Inverting Amplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An inverting amplifier applies the signal through an input resistor \(R_i\) to the inverting input, returns the output through a feedback resistor \(R_f\), and grounds the non-inverting input. Its ideal gain is \(-R_f/R_i\).

```text
                     +------[ Rf ]------+
                     |                  |
  Vin ---[ Ri ]------+---- (-)\         |
                               >--------+---- Vout
                     GND ----- (+)/
```

Some problems call the input resistor \(R_1\). It is the same resistor as \(R_i\).

### Voltage Gain

!!! mascot-thinking "Key Formula: Inverting Amplifier Gain"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[A_V = -\frac{R_f}{R_i} \qquad Z_{in} = R_i\]

    The resistor ratio sets the size of the gain. The minus sign means the output is inverted. The source sees only \(R_i\), because its far end is a virtual ground.

### Step-by-Step Analysis Using the Golden Rules

**Step 1 — Virtual short.** Since \(V_+ = 0\), we have \(V_- = 0\).

**Step 2 — Current through \(R_i\)**, taken as positive toward the node:

\[I_i = \frac{V_{in}}{R_i}\]

**Step 3 — No input current.** All of \(I_i\) flows on through \(R_f\):

\[I_f = I_i\]

**Step 4 — Output voltage.** The output is at the far end of \(R_f\):

\[V_{out} = 0 - I_f R_f = -\frac{R_f}{R_i}\,V_{in}\]

For a sine input, a negative gain means the output is 180° out of phase with the input.

### Worked Design Example

Design an amplifier with \(A_V = -25\) using standard 5% (E24) resistors.

**Choose \(R_i\).** Take 10 kΩ, large enough not to load most sources.

**Calculate \(R_f\):**

\[R_f = 25 \times 10\text{ k}\Omega = 250\text{ k}\Omega\]

**Select a standard value.** 250 kΩ is not in E24. The nearest value is 240 kΩ, giving \(A_V = -24\). The next one up, 270 kΩ, gives −27. If you need −25, use 240 kΩ in series with 10 kΩ.

**Add bias-current compensation** with a resistor from (+) to ground equal to \(R_i \parallel R_f\) (section 13.12):

\[R_{bias} = \frac{10 \times 240}{10 + 240}\text{ k}\Omega = 9.6\text{ k}\Omega\]

A 10 kΩ standard resistor is close enough. Since no current flows into an ideal input, it does not change the gain.

**Check the signal range.** With ±13 V output limits and a gain of −24, the input peak must stay below \(13/24 = 0.54\text{ V}\).

## 13.7 Non-Inverting Amplifier

!!! mascot-definition "Sparky’s Definition — Non-Inverting Amplifier"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A non-inverting amplifier applies the signal to the non-inverting input and returns a fraction of the output to the inverting input through a voltage divider. Its ideal gain is \(1 + R_f/R_i\).

```text
  Vin ------------------ (+)\
                             >------+---- Vout
                    +--- (-)/       |
                    |               |
                    +----[ Rf ]-----+
                    |
                   [ Ri ]
                    |
                   GND
```

### Voltage Gain

\[A_V = 1 + \frac{R_f}{R_i} \qquad Z_{in} \approx \infty\]

The gain is positive, so output and input are in phase, and it is never less than 1. The signal drives the (+) input directly, so the source supplies almost no current.

### Analysis Using the Golden Rules

The virtual short gives \(V_- = V_{in}\). Because no current enters (−), \(R_f\) and \(R_i\) form an unloaded voltage divider:

\[V_- = V_{out}\,\frac{R_i}{R_i + R_f}\]

Set this equal to \(V_{in}\) and solve:

\[V_{out} = V_{in}\left(1 + \frac{R_f}{R_i}\right)\]

### Worked Design Example

A sensor with high output resistance produces a 50 mV peak signal. You need 2 V peak with no inversion.

The required gain is \(2/0.05 = 40\), so \(R_f/R_i = 39\). With \(R_i = 1\text{ k}\Omega\), choose \(R_f = 39\text{ k}\Omega\), a standard E24 value:

\[A_V = 1 + \frac{39}{1} = 40 \qquad V_{out,peak} = 40 \times 0.05\text{ V} = 2.0\text{ V}\]

An inverting amplifier with \(R_i = 1\text{ k}\Omega\) would load this sensor heavily. If the sensor had 9 kΩ of output resistance, the inverting input would receive only \(1/(9+1) = 10\%\) of the signal. The non-inverting input receives almost all of it.

## 13.8 Voltage Follower (Buffer Amplifier)

The **voltage follower** is a non-inverting amplifier with the output wired straight to the inverting input (\(R_f = 0\) and \(R_i\) removed). Its ideal gain is exactly 1, so it is also called a unity-gain buffer.

\[A_V = 1 \qquad V_{out} = V_{in}\]

```text
  Vin ------------------ (+)\
                             >------+---- Vout
                    +--- (-)/       |
                    |               |
                    +---------------+
```

Why use a circuit with no voltage gain? It transforms impedance. It draws almost no current from the source and can supply current to the load.

**Example.** Two 100 kΩ resistors divide 10 V down to 5 V. Connect a 1 kΩ load directly to the midpoint and the lower leg becomes \(100\text{ k}\Omega \parallel 1\text{ k}\Omega = 990\,\Omega\). The midpoint collapses to 0.098 V. Put a follower between the divider and the load, and the load gets 5 V. The op-amp supplies the 5 mA.

Not every op-amp is stable at a gain of 1. Check that the data sheet says *unity-gain stable*.

### Buffer Amplifier

A **buffer amplifier** is any amplifier placed between two stages so that the second does not load the first. It needs high input impedance and low output impedance. Its job is isolation, and voltage gain is optional. The voltage follower is the simplest and most common buffer, but a non-inverting amplifier with gain also buffers its source.

For example, a sensor behaves like 1 V in series with 10 kΩ. Driving a 1 kΩ load directly delivers

\[V_L = 1\text{ V} \times \frac{1}{10 + 1} = 0.091\text{ V}\]

so about 91% of the signal is lost across the source resistance. Through an ideal buffer, the load receives the full 1 V.

Typical uses are:

- Between a high-resistance sensor or potentiometer and a low-resistance load
- Between cascaded filter stages, so each keeps its designed cutoff frequency
- Holding the capacitor voltage in a sample-and-hold circuit
- At the tip of an active oscilloscope probe

### Configuration Comparison

| Configuration | Ideal gain | Sign | \(Z_{in}\) | Use |
|---|---|---|---|---|
| Inverting | \(-R_f/R_i\) | Negative | \(R_i\) | Precise inverting gain, summing |
| Non-inverting | \(1 + R_f/R_i\) | Positive | \(\approx \infty\) | Gain for weak sources |
| Voltage follower | 1 | Positive | \(\approx \infty\) | Impedance buffering |

#### Diagram: Op-Amp Configurations

Keep \(R_i = 10\text{ k}\Omega\), \(R_f = 100\text{ k}\Omega\) and a 1 V amplitude. Predict the output peak and phase, then press **Start**. Compare **Inverting**, **Non-Inverting** and **Voltage Follower**, then raise the amplitude to 2 V and look for clipping.

<div class="microsim-frame">
<iframe src="/circuits/sims/opamp-configurations/main.html" width="100%" height="560px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

## 13.9 Arithmetic Circuits

### Summing Amplifier

A **summing amplifier** is an inverting amplifier with several input resistors that meet at the inverting input. Its output is a weighted, inverted sum of the input voltages:

\[V_{out} = -R_f\left(\frac{V_1}{R_1} + \frac{V_2}{R_2} + \frac{V_3}{R_3}\right)\]

With equal input resistors \(R\), this becomes \(V_{out} = -(R_f/R)(V_1 + V_2 + V_3)\). The virtual ground keeps the inputs from affecting one another, so their currents simply add. Audio mixers and simple digital-to-analog converters use this circuit.

**Example.** Let \(V_1 = 1\text{ V}\), \(V_2 = 2\text{ V}\), \(V_3 = -0.5\text{ V}\), \(R = 10\text{ k}\Omega\) and \(R_f = 20\text{ k}\Omega\). The input currents are 0.1 mA, 0.2 mA and −0.05 mA, for a total of 0.25 mA through \(R_f\):

\[V_{out} = -2\,(1 + 2 - 0.5) = -5\text{ V}\]

### Difference Amplifier

A **difference amplifier** is a four-resistor circuit that amplifies the difference between two voltages. \(V_1\) feeds (−) through \(R_i\), with \(R_f\) as feedback. \(V_2\) feeds (+) through another \(R_i\), with another \(R_f\) from (+) to ground. When the two ratios match,

\[V_{out} = \frac{R_f}{R_i}\,(V_2 - V_1)\]

A voltage common to both inputs cancels. For example, \(R_f/R_i = 10\), \(V_1 = 2.50\text{ V}\) and \(V_2 = 2.53\text{ V}\) give \(10 \times 0.03 = 0.30\text{ V}\).

Cancellation depends on resistor matching. The input resistances are also modest and unequal: with the other source at 0 V, \(V_1\) sees \(R_i\) and \(V_2\) sees \(R_i + R_f\). Sources with significant resistance upset the ratios.

### Instrumentation Amplifier

An **instrumentation amplifier** is a precision differential amplifier with very high input impedance on both inputs. The classic design uses three op-amps: two non-inverting input stages followed by a difference amplifier.

```text
  V1 --> (+) input stage 1 --+--> (-)
                             |          difference stage --> Vout
                       [R, RG, R]       (gain 1)
                             |
  V2 --> (+) input stage 2 --+--> (+)
```

In this sketch, \(R_G\) joins the two inverting inputs of the input stages, and each stage has a feedback resistor \(R\). With a unity-gain output stage,

\[V_{out} = \left(1 + \frac{2R}{R_G}\right)(V_2 - V_1)\]

One resistor, \(R_G\), sets the gain. With \(R = 25\text{ k}\Omega\) and \(R_G = 1\text{ k}\Omega\), the gain is 51, so a 10 mV difference gives 0.51 V. Integrated versions have closely matched resistors and typically 80 to 120 dB of common-mode rejection at suitable gains. They read strain gauges, load cells, thermocouples and biomedical electrodes.

!!! danger "Never connect a person to a mains-powered breadboard circuit"
    Electrocardiogram and other body-electrode circuits need certified medical isolation. An instrumentation amplifier alone gives no protection against electric shock.

## 13.10 Integrator and Differentiator

### Integrator Circuit

An **integrator** is an inverting amplifier whose feedback element is a capacitor \(C\). Its output is proportional to the accumulated area under the input signal:

\[V_{out}(t) = -\frac{1}{RC}\int_0^t V_{in}(\tau)\,d\tau + V_{out}(0)\]

The input current \(V_{in}/R\) has nowhere to go but into the capacitor. In sinusoidal steady state,

\[H(j\omega) = -\frac{1}{j\omega RC} = \frac{j}{\omega RC}\]

The magnitude \(1/(\omega RC)\) falls at 20 dB per decade, and the phase of this inverting integrator is +90°.

**Example.** With \(R = 10\text{ k}\Omega\), \(C = 100\text{ nF}\) (so \(RC = 1\text{ ms}\)), \(V_{out}(0) = 0\) and a +2 V step, the output after 1 ms is

\[V_{out} = -\frac{2\text{ V}}{1\text{ ms}} \times 1\text{ ms} = -2\text{ V}\]

It keeps ramping until it saturates. Offset voltage and bias current also integrate, so practical circuits put a large resistor, often about \(10R\) or more, across \(C\). That limits the DC gain but makes integration inaccurate below roughly \(1/(2\pi \times 10RC)\), here 16 Hz.

### Differentiator Circuit

A **differentiator** swaps the two parts: the capacitor \(C\) is at the input and the resistor \(R\) is the feedback. Its output is proportional to how fast the input changes:

\[V_{out}(t) = -RC\,\frac{dV_{in}}{dt} \qquad H(j\omega) = -j\omega RC\]

The magnitude rises at 20 dB per decade and the phase is −90°.

**Example.** A 1 kHz triangle wave with 1 V peak moves 2 V every 0.5 ms, a slope of ±4000 V/s. With \(R = 10\text{ k}\Omega\) and \(C = 10\text{ nF}\), \(RC = 0.1\text{ ms}\), so the output is a square wave of ∓0.4 V.

The rising gain also amplifies high-frequency noise and can cause oscillation. A small resistor in series with \(C\) limits the gain. With 1 kΩ, the high-frequency gain stops at 10 and the circuit differentiates well only far below 15.9 kHz.

| Circuit | Capacitor position | Transfer function | Magnitude slope |
|---|---|---|---|
| Inverting amplifier | None | \(-R_f/R_i\) | Flat |
| Integrator | Feedback | \(-1/(j\omega RC)\) | −20 dB/decade |
| Differentiator | Input | \(-j\omega RC\) | +20 dB/decade |

## 13.11 Bandwidth and Gain-Bandwidth Product

### Op-Amp Bandwidth

**Op-amp bandwidth** is the range of frequencies from DC up to the point where the gain has fallen by 3 dB, to 70.7% of its low-frequency value. It depends on the closed-loop gain you choose.

The open-loop bandwidth is surprisingly small. A typical internally compensated op-amp has a dominant pole at a few hertz, and above it \(A_{OL}\) falls at 20 dB per decade until it reaches 1 at the **unity-gain frequency** \(f_T\). For a 741 with a DC gain of 200,000 and \(f_T = 1\text{ MHz}\), the open-loop corner is

\[\frac{1\text{ MHz}}{200{,}000} = 5\text{ Hz}\]

Feedback lowers the gain and widens the band. For a single-pole response,

\[|A(f)| = \frac{A_{CL}}{\sqrt{1 + (f/BW)^2}}\]

so a signal at \(f = BW\) comes out 29.3% smaller than at low frequencies.

### Gain-Bandwidth Product (GBW)

The **gain-bandwidth product** is the nearly constant product of closed-loop gain and bandwidth for a single-pole op-amp. It equals \(f_T\) and is listed in the data sheet.

\[\text{GBW} \approx \left(1 + \frac{R_f}{R_i}\right) \times BW\]

The factor in parentheses is called the **noise gain**. It equals the signal gain for a non-inverting amplifier. For an inverting amplifier it is one more than \(|A_V|\), so a gain of −1 has half the bandwidth of a follower.

For an op-amp with GBW = 10 MHz:

| Noise gain | Approximate bandwidth |
|---|---|
| 1 (voltage follower) | 10 MHz |
| 10 | 1 MHz |
| 100 | 100 kHz |
| 1000 | 10 kHz |

**Example.** An inverting amplifier with gain −20 on this part has noise gain 21 and bandwidth \(10\text{ MHz}/21 = 476\text{ kHz}\). The estimate \(10\text{ MHz}/20 = 500\text{ kHz}\) is close enough for a first pass.

!!! mascot-tip "Pro Tip: Split a Large Gain Between Stages"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    With a 1 MHz part, one non-inverting stage of ×100 stops at 10 kHz. Two stages of ×10 each reach 100 kHz per stage, and about 64 kHz for the pair. Leave a margin: a signal right at the bandwidth limit is already down 3 dB.

### Slew Rate

**Slew rate** is the maximum rate at which the output voltage can change, usually given in V/µs. It comes from the limited current available to charge a capacitance inside the op-amp.

\[SR = \left|\frac{dV_{out}}{dt}\right|_{max}\]

A sine wave of peak \(V_{peak}\) changes fastest at its zero crossings, at \(2\pi f V_{peak}\). The highest frequency without slew distortion is therefore

\[f_{max} = \frac{SR}{2\pi V_{peak}}\]

**Example.** A 741 with SR = 0.5 V/µs must produce 10 V peak:

\[f_{max} = \frac{0.5 \times 10^6\text{ V/s}}{2\pi \times 10\text{ V}} \approx 7.96\text{ kHz}\]

Far above this limit the sine turns into a smaller, triangle-like wave. Reaching 20 kHz at 10 V peak needs at least 1.26 V/µs. Bandwidth limits small signals and slew rate limits large, fast ones, so check both.

## 13.12 Practical Limitations

### Input Offset Voltage

**Input offset voltage** \(V_{OS}\) is the small DC difference you would have to apply between the inputs to make the output zero. It comes from mismatch in the input transistors. Typical values are a few millivolts for general-purpose parts and below 100 µV for precision parts such as the OP07. Its sign varies between chips.

The circuit amplifies it by the noise gain:

\[V_{out,error} = V_{OS}\left(1 + \frac{R_f}{R_i}\right)\]

With \(V_{OS} = 2\text{ mV}\) and noise gain 101, the output error is 202 mV. You can choose a precision part, use the offset trim pins where provided, or block DC with a capacitor when only AC matters.

### Input Bias Current

**Input bias current** \(I_B\) is the small DC current that each input of a real op-amp needs, usually quoted as the average of the two. Golden rule 2 ignores it. It is often tens of nanoamps or more for bipolar inputs and picoamps for JFET or CMOS inputs, rising strongly with temperature in the latter.

The current must have a DC path, so never leave an input connected only through a capacitor. Flowing through resistance, it creates an error voltage. In an inverting amplifier with \(R_f = 1\text{ M}\Omega\), \(R_i = 10\text{ k}\Omega\) and \(I_B = 80\text{ nA}\), the output error without compensation is

\[I_B R_f = 80\text{ nA} \times 1\text{ M}\Omega = 80\text{ mV}\]

A resistor of \(R_i \parallel R_f\) from (+) to ground cancels most of this for bipolar parts. It cannot cancel the difference between the two bias currents, called the offset current. Lower resistor values or a FET-input part also help.

### Common Mode Rejection

**Common-mode rejection** is the ability of a differential amplifier to ignore voltage that appears equally on both inputs while still amplifying the difference between them. The **common-mode** part is the average \((V_1 + V_2)/2\) and the **differential** part is \(V_2 - V_1\).

Suppose two sensor wires carry 2.505 V and 2.495 V. The signal is the 10 mV difference. The 2.5 V average carries no information, and mains hum picked up equally by both wires adds to that average. Good rejection keeps it out of the output. It relies on matched input transistors and matched external resistors, and it gets worse as frequency rises. Twisting the two wires together helps them pick up the same interference, so the amplifier can cancel it.

### CMRR

The **common-mode rejection ratio** (CMRR) puts a number on common-mode rejection. It compares the differential gain with the common-mode gain, in decibels:

\[\text{CMRR} = 20\log_{10}\!\left(\frac{|A_{diff}|}{|A_{cm}|}\right)\text{ dB}\]

Values of 80 to 120 dB are common in data sheets, and higher is better.

**Example.** An amplifier has \(A_{diff} = 100\) and CMRR = 90 dB, a ratio of about 31,600. Its common-mode gain is \(100/31{,}600 = 0.0032\). A 10 mV signal produces 1.0 V, while 1 V of common-mode interference produces only 3.2 mV. In a four-resistor difference amplifier, resistor mismatch usually limits CMRR long before the op-amp does.

### Op-Amp Saturation

**Op-amp saturation** occurs when the circuit asks for more voltage than the output can supply. The output stays at its limit, the waveform is clipped, and the golden rules no longer apply.

A conventional part on ±15 V supplies typically limits near ±13 V to ±14 V, depending on the load. An inverting amplifier with gain −20 and a 1 V peak input asks for ±20 V. With a ±13 V limit its input must stay below \(13/20 = 0.65\text{ V}\) peak. Fix clipping by reducing the gain or input, or by raising the supply within the data sheet rating. Some op-amps also take noticeable time to recover after saturating.

### Rail-to-Rail Op-Amp

A **rail-to-rail op-amp** can operate with voltages very close to both supply rails, often within millivolts at light load. The term may describe the output, the input or both, so read the data sheet.

This matters on low-voltage supplies. On a single 3.3 V supply, an output that loses 1.5 V at each end would have only 0.3 V of swing. A rail-to-rail output can swing about 3.2 V with a light load. Heavier loads pull the limits farther from the rails.

| Limitation | Cause | Effect | Mitigation |
|---|---|---|---|
| Input offset voltage | Transistor mismatch | DC output error | Precision part, trim, AC coupling |
| Input bias current | Input transistor current or leakage | Error across source resistance | FET input, matched resistances |
| Finite GBW | Internal compensation | Gain falls at high frequency | Faster part, gain in stages |
| Slew rate | Limited internal current | Distortion of large, fast signals | Higher-slew-rate part |
| Finite CMRR | Device and resistor mismatch | Common-mode error | Matched resistors, instrumentation amplifier |
| Saturation | Supply rails | Clipping | Less gain, suitable supply, rail-to-rail part |

!!! mascot-warning "Protect the Chip"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    Check the supply pinout before you apply power, because reversed supplies can destroy an op-amp. Do not drive an input beyond the supply rails unless the data sheet allows it, and never apply a signal while the chip is unpowered. Put a 0.1 µF capacitor from each supply pin to ground, close to the chip, to help prevent oscillation.

## 13.13 Chapter Recap

- An op-amp amplifies the difference between its inputs, using power from its supplies.
- With negative feedback and an unsaturated output, \(V_+ = V_-\) and \(I_+ = I_- = 0\).
- External resistor ratios set the closed-loop gain.
- Replacing a resistor with a capacitor gives integration or differentiation.
- Real designs must pass checks for output swing and current, bandwidth, slew rate and DC errors.

| Topic | Key formula or principle |
|---|---|
| Op-amp output | \(V_{out} = A_{OL}(V_+ - V_-)\) |
| Closed-loop gain | \(A_{CL} = A_{OL}/(1 + A_{OL}\beta) \approx 1/\beta\) |
| Inverting amplifier | \(A_V = -R_f/R_i\), \(Z_{in} = R_i\) |
| Non-inverting amplifier | \(A_V = 1 + R_f/R_i\) |
| Voltage follower | \(A_V = 1\) |
| Summing amplifier | \(V_{out} = -R_f(V_1/R_1 + V_2/R_2 + V_3/R_3)\) |
| Difference amplifier | \(V_{out} = (R_f/R_i)(V_2 - V_1)\) |
| Instrumentation amplifier | \(A_V = 1 + 2R/R_G\) |
| Integrator | \(H = -1/(j\omega RC)\) |
| Differentiator | \(H = -j\omega RC\) |
| Bandwidth | \(BW \approx \text{GBW}/(1 + R_f/R_i)\) |
| Slew rate limit | \(f_{max} = SR/(2\pi V_{peak})\) |
| CMRR | \(20\log_{10}(\lvert A_{diff}/A_{cm}\rvert)\) dB |

## 13.14 Self-Check

??? question "Self-Check: Can You Answer These?"

    1. An inverting amplifier has \(R_i = 2\text{ k}\Omega\), \(R_f = 30\text{ k}\Omega\) and \(V_{in} = 0.4\text{ V}\). Find \(V_{out}\) and the current in \(R_i\).
    2. A non-inverting amplifier has \(R_i = 10\text{ k}\Omega\) and \(R_f = 40\text{ k}\Omega\). The output limit is ±13 V. What is the output for a 4 V input, and do the golden rules hold?
    3. An op-amp has GBW = 3 MHz. What is the bandwidth of a non-inverting amplifier with gain 30?
    4. How much slew rate does a 5 V peak, 50 kHz sine wave require?
    5. Why does a follower help a sensor with high output resistance?

    **Answers:**

    1. The gain is −15, so \(V_{out} = -6\text{ V}\). The current is \(0.4\text{ V}/2\text{ k}\Omega = 0.2\text{ mA}\).
    2. The ideal output would be 20 V, so it saturates at 13 V. Then \(V_- = 2.6\text{ V}\) while \(V_+ = 4\text{ V}\), and the virtual short does not hold.
    3. \(BW = 3\text{ MHz}/30 = 100\text{ kHz}\).
    4. \(SR \ge 2\pi f V_{peak} = 2\pi \times 50{,}000 \times 5 = 1.57\text{ V/µs}\). Choose a part with some margin above this.
    5. It draws almost no current, so little voltage is lost across the sensor’s resistance, and it supplies the load current itself.

[See Annotated References](./references.md)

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
