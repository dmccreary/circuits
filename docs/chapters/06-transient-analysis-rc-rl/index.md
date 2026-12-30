---
title: Transient Analysis of RC and RL Circuits
description: Master time constants and exponential responses in first-order circuits
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.05
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 6 — Transient Analysis of RC and RL Circuits

<div data-tts-summary="true" markdown>

You connect a 100 µF capacitor to a 5 V supply through a 10 kΩ resistor, so why does its voltage take seconds to get close to 5 V? You can predict the whole curve, and design the delay you want, from three numbers: where it starts, where it ends and how fast it moves.

**Learning goals**

- Find initial values, final values and time constants for circuits with one capacitor or one inductor.
- Write and evaluate the exponential response for charging, discharging, energizing and de-energizing.
- Separate a complete response into natural and forced parts, and protect switches from inductive voltage spikes.

</div>

**Prerequisites** — Ohm's law and series and parallel resistance from [Chapter 2](../02-ohms-law-basic-configurations/index.md), Thévenin equivalents from [Chapter 4](../04-dc-circuit-analysis/index.md), and capacitor and inductor behavior from [Chapter 5](../05-passive-components/index.md).

## 6.1 Transient vs. Steady-State Response

Chapters 1 through 4 analyzed circuits in which nothing changed with time. You flipped a switch and assumed that every voltage and current took its new value at once. That assumption works for a network of ideal resistors. It fails as soon as the circuit can store energy.

A **transient response** is the behavior that follows a disturbance, such as a switch closing, a source turning on or an input jumping to a new level. During the transient, voltages and currents move from their old values toward new ones. In the circuits of this chapter the transient shrinks steadily and is negligible after a short, predictable time. That time may be nanoseconds on a logic board or minutes in a slow timer.

!!! mascot-definition "Sparky’s Definition — Steady-State Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The steady-state response is the behavior that remains after the transient has died out. With DC sources, every voltage and current is constant. With sinusoidal sources, every voltage and current repeats with a constant amplitude and phase.

"Steady" does not mean "off" or "zero." A resistor connected to a battery carries a constant current in DC steady state. A circuit driven by a 60 Hz sine wave is also in steady state, even though its voltage changes continuously, because every cycle looks like the one before. [Chapter 8](../08-ac-signals-sinusoidal/index.md) takes up that sinusoidal case.

In DC steady state the two storage elements become very simple. A capacitor obeys \(i_C = C\,dv_C/dt\). When \(v_C\) stops changing, \(i_C = 0\), so the capacitor acts as an open circuit. An inductor obeys \(v_L = L\,di_L/dt\). When \(i_L\) stops changing, \(v_L = 0\), so the ideal inductor acts as a short circuit. These two substitutions turn a steady-state question back into a resistor problem.

For example, put a 6 V source in series with a 1 kΩ resistor and a 2 kΩ resistor, and connect a capacitor across the 2 kΩ resistor. In steady state, remove the capacitor from the drawing. The divider then sets \(v_C = 6 \times 2/3 = 4\) V, and the current is \(6/3000 = 2\) mA. The capacitor's size does not affect either number. It affects only how long the circuit takes to get there.

### First-order circuits

Why does the change take time? A capacitor holds energy \(W_C = \tfrac{1}{2}Cv_C^2\), and an inductor holds energy \(W_L = \tfrac{1}{2}Li_L^2\). Changing that stored energy in zero time would take infinite power. With finite sources and resistances, therefore, capacitor voltage and inductor current must move continuously.

!!! mascot-definition "Sparky’s Definition — First-Order Circuit"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A first-order circuit is a circuit whose behavior is described by a first-order differential equation. It contains one independent energy storage element, either a capacitor or an inductor, together with resistors and sources.

The word "order" refers to the highest derivative in the equation. It does not count resistors. A network with one capacitor and ten resistors is still first order, because the ten resistors can be reduced to one Thévenin resistance as seen from the capacitor. Capacitors that combine into a single equivalent, such as two in parallel, also leave the circuit first order.

| Circuit contents | Order | Typical DC transient |
|------------------|-------|----------------------|
| Resistors and sources only | Zero | Immediate change in the ideal model |
| Resistors and one capacitor | First | One exponential |
| Resistors and one inductor | First | One exponential |
| One inductor and one independent capacitor, with resistors | Second | May oscillate |

As a worked classification, consider 1 µF and 2.2 µF capacitors connected directly in parallel and fed through a resistor. They always have the same voltage, so they behave as one 3.2 µF capacitor and the circuit is first order. Replace one of them with an inductor and you have two independent stored quantities. That circuit is second order, the subject of [Chapter 7](../07-second-order-rlc-circuits/index.md).

This chapter assumes linear resistors, ideal capacitors and inductors, and sources that stay constant after the switching instant.

## 6.2 The RC Circuit: Charging

!!! mascot-definition "Sparky’s Definition — RC Circuit"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An RC circuit is a circuit containing resistance and capacitance. A first-order RC circuit can be reduced to one equivalent resistance connected to one equivalent capacitance, with or without a source.

Consider a resistor \(R\) in series with a capacitor \(C\), connected to a DC voltage source \(V_S\) by a switch that closes at \(t = 0\). The capacitor starts uncharged, so \(v_C(0) = 0\).

```text
          switch            R
    +----o/  o-------/\/\/\-------+
    |       closes at t = 0       |  +
  (V_S) + on top                 === C    v_C
    |                             |  -
    +-----------------------------+
          current i flows clockwise
```

Current \(i\) is positive when it flows into the positive plate of the capacitor. Applying Kirchhoff's voltage law (KVL) around the closed loop gives

\[V_S = v_R + v_C = iR + v_C\]

Since \(i = C\,dv_C/dt\),

\[V_S = RC\,\frac{dv_C}{dt} + v_C\]

To solve it, let \(u = V_S - v_C\) be the voltage still to be gained. Then \(du/dt = -u/RC\), which says that the gap shrinks at a rate proportional to its own size. The solution is \(u(t) = V_S e^{-t/RC}\), and therefore

<div class="chapter-equation" markdown>

\[v_C(t) = V_S\left(1 - e^{-t/RC}\right), \quad t \geq 0\]

\[i(t) = \frac{V_S}{R} e^{-t/RC}, \quad t > 0\]

</div>

**RC charging** is this process of a capacitor's voltage rising toward the source voltage through a resistance. The voltage starts at 0 and approaches \(V_S\). The current starts at \(V_S/R\), as if the uncharged capacitor were a short circuit, and decays to zero, as the capacitor comes to act as an open circuit. The resistor voltage \(v_R = iR\) is whatever the capacitor has not yet taken, so it falls while \(v_C\) rises.

| Time | \(v_C\) | \(i\) |
|------|---------|-------|
| \(t = 0^+\) | 0 | \(V_S/R\) |
| \(t = \tau\) | \(0.632\,V_S\) | \(0.368\,V_S/R\) |
| \(t = 2\tau\) | \(0.865\,V_S\) | \(0.135\,V_S/R\) |
| \(t = 5\tau\) | \(0.993\,V_S\) | \(0.007\,V_S/R\) |
| \(t \to \infty\) | \(V_S\) | 0 |

The symbol \(\tau = RC\) is the time constant, examined in the next section.

### Worked example: when does a 5 V input reach 3.3 V?

Take \(V_S = 5\) V, \(R = 10\) kΩ and \(C = 100\) µF, starting uncharged. The time constant is \(10\,000 \times 100 \times 10^{-6} = 1\) s. At \(t = 0.5\) s,

\[
\begin{aligned}
v_C &= 5\left(1 - e^{-0.5}\right) = 1.97 \text{ V} \\
i &= \frac{5}{10\,000}\,e^{-0.5} = 0.303 \text{ mA}
\end{aligned}
\]

Check with KVL: the resistor drops \(0.303 \text{ mA} \times 10 \text{ k}\Omega = 3.03\) V, and \(3.03 + 1.97 = 5.00\) V.

Now suppose a logic input is treated as HIGH at 3.3 V (an assumed threshold for this example) and draws no current. Set \(v_C = 3.3\) V and solve for time:

\[
\begin{aligned}
3.3 &= 5\left(1 - e^{-t/1}\right) \\
e^{-t} &= 0.34 \\
t &= -\ln(0.34) = 1.08 \text{ s}
\end{aligned}
\]

You have built a delay of about one second. Its accuracy depends on the tolerances of \(R\) and \(C\), and large electrolytic capacitors often have wide tolerances.

### Where does the energy go?

Charging from zero to \(V_S\) moves charge \(Q = CV_S\) through the source, which delivers energy \(QV_S = CV_S^2\). The capacitor ends with \(\tfrac{1}{2}CV_S^2\). The resistor turns the other half into heat. This half-and-half split holds for any positive \(R\) in this ideal circuit. A smaller resistor delivers the same heat in a shorter, more intense pulse.

#### Diagram: RC Charging Circuit

<div class="microsim-frame">
<iframe src="/circuits/sims/rc-charging/main.html" width="100%" height="644px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** note \(\tau = R_1C\) for the starting values, then predict what doubling \(R_1\) does to the charging curve and to the initial current. Change the slider, start the simulation and compare.

## 6.3 The Time Constant

The product \(RC\) appears in the exponent, and the exponent must have no units. Check: an ohm is a volt per ampere and a farad is a coulomb per volt, so ohms times farads gives coulombs per ampere, which is seconds.

!!! mascot-definition "Sparky’s Definition — Time Constant (τ)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The time constant \(\tau\) is the characteristic time that determines how quickly a first-order circuit responds to a change. For an RC circuit \(\tau = RC\). For an RL circuit \(\tau = L/R\). After one time constant, the response has covered 63.2% of the way from its initial value to its final value.

<div class="chapter-equation" markdown>

\[\tau = RC\]

where \(R\) is in ohms (Ω), \(C\) is in farads (F), and \(\tau\) is in seconds (s).

</div>

The fraction of the total change that remains is \(e^{-t/\tau}\). Every additional time constant multiplies what remains by \(e^{-1} = 0.368\). After \(5\tau\) less than 0.7% remains, and engineers usually treat the transient as finished. Mathematically it never quite ends, so for a precision measurement you may need to wait longer. Settling to within 0.1% takes about \(6.9\tau\).

There is also a geometric meaning. The initial slope of the charging curve is \(V_S/\tau\). If the capacitor kept charging at that first rate, it would reach \(V_S\) in exactly one time constant. In reality it slows down as it goes, because the resistor has less and less voltage across it to drive current.

| \(R\) | \(C\) | \(\tau\) | \(5\tau\) |
|-------|-------|----------|-----------|
| 1 kΩ | 1 µF | 1 ms | 5 ms |
| 10 kΩ | 47 µF | 0.47 s | 2.35 s |
| 1 MΩ | 10 µF | 10 s | 50 s |

A handy unit pair is kilohms times microfarads, which gives milliseconds.

### Worked example: find C from a measured curve

A capacitor charges from 0 toward 8 V through a 22 kΩ resistor. On an oscilloscope, the voltage reaches 5.06 V after 2.2 ms. Since \(0.632 \times 8 = 5.06\) V, that reading marks one time constant. Therefore \(\tau = 2.2\) ms and

\[C = \frac{\tau}{R} = \frac{2.2 \times 10^{-3}}{22\,000} = 100 \text{ nF}\]

A real oscilloscope probe adds resistance and capacitance of its own. Its effect grows when the circuit resistance is large or the circuit capacitance is small.

### Exponential response

An **exponential response** is a voltage or current whose distance from its final value changes by the same factor in every equal time interval. It is the shape of every transient in this chapter. You can recognize it without knowing \(\tau\): if a discharging capacitor falls from 10 V to 5 V in 3 ms, it takes another 3 ms to reach 2.5 V and another 3 ms to reach 1.25 V. That halving time is \(\tau\ln 2 = 0.693\tau\), so here \(\tau = 4.33\) ms. A straight-line discharge would instead lose the same number of volts in each interval.

#### Diagram: Time Constant Explorer

<div class="microsim-frame">
<iframe src="/circuits/sims/time-constant/main.html" width="100%" height="506px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** change \(R\) or \(C\) and watch what stays the same. The percentages at \(1\tau\) through \(5\tau\) do not move. Only the time scale changes.

## 6.4 The RC Circuit: Discharging

**RC discharging** is the release of a capacitor's stored energy through a resistance. Take a capacitor charged to \(V_0\), and at \(t = 0\) connect it across a resistor with no source in the loop.

Keep the same positive direction for \(i\), into the positive plate. KVL gives \(iR + v_C = 0\), or \(RC\,dv_C/dt = -v_C\). The solution is

<div class="chapter-equation" markdown>

\[v_C(t) = V_0\, e^{-t/\tau}, \quad t \geq 0\]

\[i(t) = -\frac{V_0}{R}\, e^{-t/\tau}, \quad t > 0\]

</div>

The minus sign says that the actual current flows out of the positive plate, opposite to the charging direction. The capacitor voltage keeps the same polarity and decays toward zero, with \(\tau = RC\). Charging and discharging may use different resistors, in which case they have different time constants.

**Example:** a 1000 µF capacitor charged to 12 V discharges through 1 kΩ, so \(\tau = 1\) s. The current starts at 12 mA, and the voltage falls to 5 V after \(t = \tau\ln(12/5) = 0.875\) s. All of the initial \(\tfrac{1}{2}CV_0^2 = 72\) mJ eventually becomes heat in the resistor.

!!! danger "A disconnected capacitor can still be charged"
    Removing power does not discharge a capacitor. Large or high-voltage capacitors, such as those in power supplies and camera flashes, can deliver a dangerous shock long after the circuit is switched off. Discharge them through a suitably rated resistor, using insulated tools, and confirm with a meter before touching. Never short the terminals directly.

!!! mascot-tip "Pro Tip: Find τ Using Thévenin Resistance"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    To find the time constant in a linear circuit with one storage element, set the switches as they are after switching. Remove the capacitor or inductor, turn off the independent sources (voltage source becomes a short, current source becomes an open) and find the resistance looking into the two terminals. That is \(R_{Th}\), and \(\tau = R_{Th}C\) or \(L/R_{Th}\). Keep dependent sources active and use a test source if the circuit has them.

#### Diagram: RC Discharging Circuit

<div class="microsim-frame">
<iframe src="/circuits/sims/rc-discharging/main.html" width="100%" height="517px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** predict the voltage and the remaining energy at \(t = \tau\), then run the discharge. Voltage falls to 36.8%, but energy depends on voltage squared and falls to 13.5%.

## 6.5 The RL Circuit

!!! mascot-definition "Sparky’s Definition — RL Circuit"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An RL circuit is a circuit containing resistance and inductance. A first-order RL circuit can be reduced to one equivalent resistance connected to one equivalent inductance, with or without a source.

Every motor winding, relay coil and solenoid is, to a first approximation, an inductance in series with a resistance. The RL circuit is the dual of the RC circuit: current takes the role that voltage played, and inductance takes the role of capacitance. Where a capacitor resists a sudden change in voltage, an inductor resists a sudden change in current.

```text
          switch            R
    +----o/  o-------/\/\/\-------+
    |       closes at t = 0       |  +
  (V_S) + on top                  L     v_L
    |                             |  -
    +-----------------------------+
          current i_L flows clockwise
```

The current \(i_L\) is positive downward through the inductor, and \(v_L\) is positive at the terminal where that current enters. KVL around the closed loop is

\[V_S = i_L R + L\,\frac{di_L}{dt}\]

Divide by \(R\):

\[\frac{V_S}{R} = i_L + \frac{L}{R}\,\frac{di_L}{dt}\]

This has the same form as the capacitor equation, with final current \(V_S/R\) and time constant

<div class="chapter-equation" markdown>

\[\tau = \frac{L}{R}\]

where \(L\) is in henrys (H), \(R\) is in ohms (Ω), and \(\tau\) is in seconds (s).

</div>

A henry is a volt-second per ampere, so dividing by volts per ampere leaves seconds.

### RL energizing

**RL energizing** is the rise of inductor current, and of the energy in its magnetic field, after a source is applied. With no initial current,

<div class="chapter-equation" markdown>

\[i_L(t) = \frac{V_S}{R}\left(1 - e^{-t/\tau}\right), \quad t \geq 0\]

\[v_L(t) = V_S\, e^{-t/\tau}, \quad t > 0\]

</div>

At the first instant the current is zero, the resistor drops nothing and the whole source voltage appears across the inductor, which looks like an open circuit. As the current grows, the resistor takes more of the voltage. In the end the ideal inductor looks like a short circuit and \(R\) alone sets the current.

### Worked example: a relay coil switches on

Model a relay coil as \(L = 300\) mH in series with \(R = 60\) Ω, fed by 12 V through an ideal switch. Then \(\tau = 0.3/60 = 5\) ms and the final current is \(12/60 = 0.2\) A. At \(t = 5\) ms,

\[
\begin{aligned}
i_L &= 0.2\left(1 - e^{-1}\right) = 0.126 \text{ A} \\
v_L &= 12\,e^{-1} = 4.41 \text{ V}
\end{aligned}
\]

The coil resistance drops \(0.126 \times 60 = 7.59\) V, and \(7.59 + 4.41 = 12\) V as required. Suppose the relay contacts pull in at 0.15 A. Solving \(0.15 = 0.2(1 - e^{-t/\tau})\) gives \(t = \tau\ln 4 = 6.93\) ms. Mechanical motion adds further delay, and in a real relay the inductance changes as the armature moves. At steady state the coil stores \(\tfrac{1}{2}(0.3)(0.2)^2 = 6\) mJ and dissipates \(0.2^2 \times 60 = 2.4\) W.

### RL de-energizing

**RL de-energizing** is the decay of inductor current as stored magnetic energy is released into a resistance. The source is removed, but the current must be given a closed path. If an inductor carrying \(I_0\) is connected across a resistance \(R\) at \(t = 0\), then

<div class="chapter-equation" markdown>

\[i_L(t) = I_0\, e^{-t/\tau}, \quad t \geq 0\]

\[v_L(t) = -I_0 R\, e^{-t/\tau}, \quad t > 0\]

</div>

The current keeps its direction. The inductor voltage reverses, because the inductor now acts as the source that keeps the current going. Here \(R\) is the total resistance in the decay path, which may differ from the resistance used while energizing.

!!! mascot-warning "Safety Warning: Inductor Voltage Spikes Can Destroy Components"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }
    Never abruptly interrupt an inductor's current without giving it another path. Because \(v_L = L\,di/dt\), a very fast change produces a very large voltage, which can reach hundreds or thousands of volts, arc across a switch and destroy transistors and control ICs. When a semiconductor switch drives a motor, solenoid or relay coil, include a **freewheeling (flyback) diode** or another suitable clamp. A diode goes across the coil, reverse-biased during normal operation (cathode toward the positive supply). Do not use a plain diode this way on an AC-driven coil.

A clamp also sets how fast the current dies. Continue the relay example with \(I_0 = 0.2\) A. An ideal diode leaves only the 60 Ω coil resistance, so \(\tau\) is again 5 ms. Adding a 240 Ω resistor in series with the diode raises the path resistance to 300 Ω and shortens \(\tau\) to 1 ms. The price is that the switch now has to withstand about \(12 + 0.2 \times 240 = 60\) V instead of about 12 V.

!!! mascot-warning "Common Mistake: RL Time Constant Behaves Opposite to RC"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    In an RC circuit, \(\tau = RC\), so increasing resistance slows the response. In an RL circuit, \(\tau = L/R\), so increasing resistance speeds it up. A larger \(R\) takes energy out of the inductor faster at a given current.

| Question | RC circuit | RL circuit |
|----------|------------|------------|
| What cannot jump? | \(v_C\) | \(i_L\) |
| Time constant | \(\tau = RC\) | \(\tau = L/R\) |
| Stored energy | \(\tfrac{1}{2}Cv_C^2\) | \(\tfrac{1}{2}Li_L^2\) |
| Simple series charging target | \(v_C \to V_S\) | \(i_L \to V_S/R\) |
| Empty element at the first instant | Acts as a short | Acts as an open |
| DC steady state | Open circuit | Short circuit |

#### Diagram: RL Circuit Charging

<div class="microsim-frame">
<iframe src="/circuits/sims/rl-charging/main.html" width="100%" height="644px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** predict how doubling \(R_1\) changes both the final current and the time constant. Then change the slider and check both.

## 6.6 Initial and Final Conditions

A first-order equation tells you how a circuit moves. To pick out one particular curve, you also need to know where it starts and where it is heading. Three instants matter: \(t = 0^-\), just before switching; \(t = 0^+\), just after; and \(t \to \infty\), long after.

!!! mascot-definition "Sparky’s Definition — Initial Conditions"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The initial conditions are the values of voltages and currents at \(t = 0^+\), immediately after switching. They follow from the stored capacitor voltage or inductor current, which cannot jump: \(v_C(0^+) = v_C(0^-)\) and \(i_L(0^+) = i_L(0^-)\).

Use this order:

1. Draw the circuit as it was **before** switching. If it had been that way for a long time with DC sources, replace a capacitor with an open circuit and an inductor with a short circuit. Find \(v_C(0^-)\) or \(i_L(0^-)\).
2. Draw the circuit as it is **after** switching. Replace the capacitor with a voltage source equal to \(v_C(0^+)\), or the inductor with a current source equal to \(i_L(0^+)\).
3. Solve this resistive circuit for any other voltage or current you need at \(0^+\).

The continuity rule assumes finite currents and voltages. An idealized circuit that connects a charged capacitor directly across a different voltage source breaks that assumption.

!!! mascot-warning "Common Mistake: Continuity Applies Only to v_C and i_L — Not to Everything"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Capacitor voltage and inductor current cannot jump. Resistor voltages and currents, inductor voltage and capacitor current *can* jump. For an uncharged capacitor in series with a resistor, the current is 0 before the switch closes and \(V_S/R\) just after.

### Worked example: opening a source switch

A 10 V source connects through a switch and \(R_1 = 2\) kΩ to node A. From node A to ground are \(R_2 = 3\) kΩ and \(C = 10\) µF in parallel. The switch has been closed for a long time and opens at \(t = 0\).

Before switching, the capacitor is open, so the divider gives \(v_C(0^-) = 10 \times 3/5 = 6\) V. After switching, the capacitor still has 6 V across it. Current directions below are downward for \(R_2\) and \(C\), and toward node A for \(R_1\).

| Quantity | \(t = 0^-\) | \(t = 0^+\) | Did it jump? |
|----------|-------------|-------------|--------------|
| \(v_C\) | 6 V | 6 V | No |
| \(i_{R1}\) | 2 mA | 0 | Yes |
| \(i_{R2}\) | 2 mA | 2 mA | No, it follows \(v_C\) |
| \(i_C\) | 0 | −2 mA | Yes |

The discharge then has \(\tau = R_2C = 30\) ms.

### Final conditions

The **final conditions** are the values that voltages and currents approach as \(t \to \infty\) in the circuit as it exists after switching. For DC sources, treat the capacitor as open or the ideal inductor as short, and solve what is left.

**Example:** a 24 V source drives \(R_1 = 4\) Ω in series with a parallel pair, \(R_2 = 12\) Ω and \(L = 30\) mH, starting with no current. At \(t = \infty\) the inductor shorts out \(R_2\), so \(i_L(\infty) = 24/4 = 6\) A. The Thévenin resistance seen by the inductor is \(4 \parallel 12 = 3\) Ω, giving \(\tau = 10\) ms.

#### Diagram: Initial and Final Conditions

<div class="microsim-frame">
<iframe src="/circuits/sims/initial-final-conditions/main.html" width="100%" height="529px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** choose a circuit preset, write down your own values for \(0^+\) and \(\infty\), then step through the analysis to check them.

## 6.7 Natural, Forced, and Complete Response

The solution of a first-order circuit equation can be split into two parts that answer two questions: what does the source sustain, and how does the circuit get there from where it started?

### Natural response

The **natural response** \(x_n(t)\) has the form the circuit follows when its independent sources are turned off. The symbol \(x\) stands for any voltage or current of interest.

<div class="chapter-equation" markdown>

\[x_n(t) = A\, e^{-t/\tau}\]

</div>

Its rate depends only on the circuit's resistance and storage element. In a source-free circuit, \(A\) is simply the initial value, as in the discharge of section 6.4. When a source is present, \(A = x(0^+) - x(\infty)\) is the initial gap between the starting point and the destination.

### Forced response

The **forced response** \(x_f(t)\) is the part that the external source sustains. It has the same kind of behavior as the source. A DC source forces a constant, equal to the final value \(x(\infty)\). A sinusoidal source forces a sinusoid of the same frequency. With no source, the forced response is zero.

### Complete response

The **complete response** is the sum \(x(t) = x_f(t) + x_n(t)\). For a DC source this becomes

<div class="chapter-equation" markdown>

\[x(t) = x(\infty) + \bigl[x(0^+) - x(\infty)\bigr]\, e^{-t/\tau}, \quad t > 0\]

</div>

**Example:** a capacitor starting at 4 V charges toward 12 V. The forced response is 12 V and the natural response is \(-8e^{-t/\tau}\) V. At \(t = 0\) they add to 4 V. At \(t = \tau\), \(v_C = 12 - 8(0.368) = 9.06\) V.

You may also see the same total split another way. The **zero-input response**, due to stored energy alone, is \(4e^{-t/\tau}\) V. The **zero-state response**, due to the source with no stored energy, is \(12(1 - e^{-t/\tau})\) V. Both splits add to \(12 - 8e^{-t/\tau}\) V, so do not mix a term from one with a term from the other.

!!! mascot-thinking "Key Formula: Universal First-Order Step Response"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[x(t) = x(\infty) + \bigl[x(0^+) - x(\infty)\bigr]\, e^{-t/\tau}\]

    This formula solves any first-order circuit with constant sources after switching, RC or RL. Find three numbers: the value just after switching, the final value and \(\tau = R_{Th}C\) or \(L/R_{Th}\).

**Procedure for first-order transient analysis:**

1. Find the stored quantity just before switching, then use continuity to find \(x(0^+)\).
2. Find \(x(\infty)\) from the DC steady state after switching.
3. Find \(R_{Th}\) seen by the storage element after switching, then \(\tau\).
4. Write the solution and check it at \(t = 0^+\) and \(t \to \infty\).

To solve for a time, rearrange the formula. This works only for a target that lies between the starting and final values.

\[t = \tau \ln\left(\frac{x(0^+) - x(\infty)}{x(t) - x(\infty)}\right)\]

### Step response

The **step response** is a circuit's response to a source that changes suddenly from one constant level to another, usually with no energy stored beforehand. The unit step \(u(t)\) is 0 for \(t < 0\) and 1 for \(t > 0\), so \(5u(t)\) V describes a source that jumps to 5 V at \(t = 0\). Unlike a natural response, a step response ends at a new level set by the source.

**Experiment to try:** drive a series R = 10 kΩ, C = 10 nF circuit (\(\tau = 100\) µs) with a 0 to 5 V square wave and view \(v_C\) on an oscilloscope or simulator. At 1 kHz each half period is 500 µs, or \(5\tau\), so each step nearly settles. At 10 kHz each half period is only \(0.5\tau\). Predict what happens before you look: after the start-up cycles, \(v_C\) swings only between about 1.89 V and 3.11 V.

#### Diagram: RC and RL Circuit Applications

<div class="microsim-frame">
<iframe src="/circuits/sims/rc-rl-applications/main.html" width="100%" height="500px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** select an application, predict which way its time or cutoff frequency moves when you increase one component, then check. The audio coupling case uses cutoff frequency \(f_c = 1/(2\pi RC)\) in hertz, a topic developed in [Chapter 11](../11-frequency-response-bode/index.md).

## 6.8 Worked Example: Complete Transient Analysis

**Problem:** a 24 V DC source connects through a switch to \(R_1 = 6\) kΩ, which is in series with a parallel combination of \(R_2 = 12\) kΩ and \(C = 10\) µF. The switch closes at \(t = 0\) and the capacitor is initially uncharged. Find \(v_C(t)\), positive at the upper node, for \(t \geq 0\).

**Step 1 — Initial condition:**

The capacitor is uncharged and its voltage cannot jump, so \(v_C(0^+) = 0\) V.

**Step 2 — Final condition:**

As \(t \to \infty\), the capacitor is an open circuit. The current through \(R_1\) and \(R_2\) in series is \(24/18\,000 = 1.33\) mA, so

\[v_C(\infty) = 24 \times \frac{12}{6 + 12} = 16 \text{ V}\]

**Step 3 — Time constant:**

Replace the source with a short. The capacitor sees \(R_1 \parallel R_2\):

\[
\begin{aligned}
R_{Th} &= \frac{6 \times 12}{6 + 12} \text{ k}\Omega = 4 \text{ k}\Omega \\
\tau &= R_{Th}C = 4\,000 \times 10 \times 10^{-6} = 40 \text{ ms}
\end{aligned}
\]

**Step 4 — Complete response:**

<div class="chapter-equation" markdown>

\[v_C(t) = 16 + (0 - 16)\,e^{-t/0.04} = 16\left(1 - e^{-25t}\right) \text{ V}, \quad t \geq 0\]

</div>

**Check:** at \(t = \tau = 40\) ms, \(v_C = 16(1 - e^{-1}) = 10.1\) V. The final value is less than 24 V, as it should be, because \(R_2\) keeps drawing current through \(R_1\).

## 6.9 Chapter Summary

- A transient follows a disturbance. Steady state remains after it dies out.
- Capacitor voltage and inductor current are continuous. Other quantities may jump.
- In DC steady state, a capacitor is an open circuit and an ideal inductor is a short circuit.
- One time constant covers 63.2% of the change. Five cover 99.3%.
- A complete response is the forced response plus the natural response.
- An interrupted inductor current needs a safe path.

<div class="equation-reference" markdown>

| Circuit | Time constant | From zero, DC source | Source-free decay |
|---------|---------------|----------------------|-------------------|
| Series RC | \(\tau = RC\) | \(v_C = V_S(1-e^{-t/\tau})\) | \(v_C = V_0 e^{-t/\tau}\) |
| Series RL | \(\tau = L/R\) | \(i_L = (V_S/R)(1-e^{-t/\tau})\) | \(i_L = I_0 e^{-t/\tau}\) |

</div>

### Check your understanding

??? question "1. A 10 kΩ, 4.7 µF circuit charges from zero toward 9 V. What is the capacitor voltage after 47 ms?"
    The time constant is \(10\,000 \times 4.7 \times 10^{-6} = 47\) ms, so this is one time constant: \(v_C = 9 \times 0.632 = 5.69\) V.

??? question "2. You double the resistance in an RC circuit and in an RL circuit. What happens to each time constant?"
    The RC time constant \(RC\) doubles. The RL time constant \(L/R\) is halved.

??? question "3. A current falls from 20 mA to 0 with τ = 2 ms. When does it reach 5 mA?"
    Going from 20 mA to 5 mA is two halvings, so \(t = 2\tau\ln 2 = 2.77\) ms.

??? question "4. Why can the current in a series resistor jump when a switch closes, although the capacitor voltage cannot?"
    A resistor stores no energy, so its current follows its voltage immediately. The capacitor voltage is tied to stored charge, which takes time to change at finite current.

??? question "5. A capacitor starts at 10 V and is connected through a resistor to a 4 V source. What are the natural and forced responses?"
    The forced response is 4 V. The natural response is \((10 - 4)e^{-t/\tau} = 6e^{-t/\tau}\) V. The complete response \(4 + 6e^{-t/\tau}\) V falls from 10 V to 4 V.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (17)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Transient Response | 1 |
| Steady-State Response | 7 |
| Time Constant | 14 |
| RC Circuit | 142 |
| RC Charging | 6 |
| RC Discharging | 6 |
| RL Circuit | 140 |
| RL Energizing | 6 |
| RL De-energizing | 6 |
| Exponential Response | 5 |
| Initial Conditions | 29 |
| Final Conditions | 1 |
| Natural Response | 4 |
| Forced Response | 4 |
| Complete Response | 3 |
| First-Order Circuits | 8 |
| Step Response | 2 |

</details>

</div>
