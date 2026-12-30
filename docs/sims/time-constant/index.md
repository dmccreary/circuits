---
title: Time Constant Explorer
description: Change R and C and see that the charging curve keeps its shape while its time scale changes.
---

# Time Constant Explorer

<iframe src="main.html" title="Time Constant Explorer" height="530px" width="100%" scrolling="no"></iframe>

[Run the Time Constant Explorer MicroSim Fullscreen](main.html){ .md-button .md-button--primary }

## About This MicroSim

The curve shows a capacitor charging through a resistor, as a percentage of its final voltage: \(v(t)/V_f = 1 - e^{-t/\tau}\), with \(\tau = RC\). The horizontal axis always covers \(5\tau\). Drag the orange marker to read the voltage at any time.

**Learning objective:** Calculate the time constant of an RC circuit, and use it to predict how long the capacitor takes to charge.

## Try It

1. **Predict.** What is \(\tau\) for 1 kΩ and 100 µF? How long until the voltage reaches 95% of its final value? Check with the marker.
2. Find two different pairs of \(R\) and \(C\) that give a time constant of 1 s.
3. Move the marker to 50%. How many time constants is that? Compare it with \(\tau \ln 2 = 0.693\tau\).
4. Change \(R\) by a factor of ten. Which numbers on the screen change, and which stay the same?

## Limitations

The capacitor starts empty, and the source is ideal. The curve approaches the final value but never quite reaches it. After \(5\tau\) it is at 99.3%, which is close enough to call settled for most purposes.

## Related Chapters

- [Chapter 6 — Transient Analysis of RC and RL Circuits](../../chapters/06-transient-analysis-rc-rl/index.md)
