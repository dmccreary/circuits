---
title: RC Discharging Circuit
description: Discharge a capacitor through a resistor and follow its voltage, current and stored energy over five time constants.
---

# RC Discharging Circuit

<iframe src="main.html" title="RC Discharging Circuit" height="535px" width="100%" scrolling="no"></iframe>

[Run the RC Discharging Circuit MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

A charged capacitor discharges through a resistor. The voltage decays as \(v(t) = V_0 e^{-t/\tau}\) with \(\tau = RC\), and the current through the resistor is \(v(t)/R\). The energy bar shows how the initial \(\tfrac{1}{2}CV_0^2\) moves from the capacitor into heat in the resistor.

**Learning objective:** Calculate the voltage and stored energy of a discharging capacitor at a given time, and explain why energy falls faster than voltage.

## Try It

1. **Predict.** With 10 V, 10 kΩ and 10 µF, find \(\tau\), the initial current and the initial stored energy. Compare them with the display.
2. What fraction of the energy remains when the voltage has fallen to 36.8%? Press **Start Discharge**, then **Stop** near \(1\tau\), and compare.
3. Double \(R\). What happens to the time constant, the initial current and the total energy turned into heat?
4. Double \(V_0\) instead. The curve reaches 36.8% at the same time as before. How much does the stored energy change?

## Limitations

The animation always takes the same time to play, whatever the time constant. Read the simulated time from the display. The capacitor has no leakage and the wires have no resistance. At \(5\tau\), 0.7% of the initial voltage remains.

!!! mascot-warning "Safety: Charged Capacitors"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }

    A real capacitor can stay charged after the power is removed. Discharge large or high-voltage capacitors through a suitably rated resistor and confirm with a meter before touching them.

## Related Chapters

- [Chapter 6 — Transient Analysis of RC and RL Circuits](../../chapters/06-transient-analysis-rc-rl/index.md)
