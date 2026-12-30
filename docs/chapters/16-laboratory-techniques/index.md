---
title: Chapter 16 — Laboratory Measurement Techniques
description: Master the essential equipment and skills for measuring, building, and debugging circuits
generated_by: chapter-content-generator v0.03
date: 2026-01-30
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 16 — Laboratory Measurement Techniques

<div data-tts-summary="true" markdown>

Your calculator says a voltage divider should put 5.00 V on a node, so why does the meter read 4.76 V? The answer may be a wiring fault, a tolerance, or the meter itself changing the circuit, and you can find out which with the right measurements.

**Learning goals**

- Choose the right instrument and connection to measure voltage, current, resistance, frequency and phase.
- Set up an oscilloscope: probe, compensation, time base, vertical sensitivity, triggering and coupling.
- Predict and correct loading errors and estimate measurement uncertainty.
- Build, solder and debug a prototype circuit systematically and safely.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md), [Chapter 5](../05-passive-components/index.md), [Chapter 8](../08-ac-signals-sinusoidal/index.md) and [Chapter 14](../14-signals-audio-lab/index.md).

<a id="161-introduction"></a>

## 16.1 Where Theory Meets Reality

You can analyze circuits on paper all day, but circuits only become real when current starts flowing through actual components. The laboratory is where you discover whether your calculations match reality, and when they don't, you learn the most. A node that should read 3.3 V but reads 2.9 V, or a filter that should cut off at 1 kHz but starts rolling off at 800 Hz, is a clue waiting to be followed.

Each instrument on the bench answers a different question.

| Instrument | Domain | Question it answers |
|------------|--------|---------------------|
| Multimeter | DC and RMS values | How much voltage, current or resistance? |
| Oscilloscope | Time | What shape is the signal, and when do things happen? |
| Spectrum analyzer | Frequency | Which frequencies are present? |
| Function generator | Source | What happens when I apply a known signal? |
| DC power supply | Source | How is the circuit powered? |

## 16.2 The Essential Lab Instruments

<a id="162-the-multimeter"></a>

### Multimeter

!!! mascot-definition "Sparky’s Definition — Multimeter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A multimeter is a single instrument that measures voltage, current and resistance, selected by a mode switch and by which input jacks the leads occupy. The digital version is called a DMM (digital multimeter).

The multimeter is the most frequently used instrument on any bench. Many models add continuity (beep), diode test, capacitance and frequency modes. Its input looks very different from one mode to another, and that decides how you connect it.

| Measurement | Connection | Mode | Ideal meter | Real DMM, typical | Key requirement |
|-------------|------------|------|-------------|-------------------|-----------------|
| Voltage | In parallel | V (DC or AC) | Open circuit | 10 MΩ input | Meter in voltage mode before touching |
| Current | In series (break circuit) | A (DC or AC) | Short circuit | Small shunt resistor plus fuse | Correct jack and range |
| Resistance | Across component | Ω | Applies a known test current | Reads the resulting voltage | Power off |
| Continuity | Across path | Beep | — | Beeps below a few tens of ohms | Power off |
| Diode test | Across diode | Diode | — | Shows forward voltage | Red lead on the anode |

For alternating signals, check which kind of meter you have. A **true RMS** meter computes the root-mean-square value of the waveform. An average-responding meter measures the rectified average and multiplies by 1.11, which is right only for a sine wave. On a square wave it reads 11% high. Every DMM also has a limited AC bandwidth, often only a few kilohertz on low-cost models.

**Worked example: burden voltage.** A 5 V source drives a 100 Ω resistor. The ideal current is 50.0 mA. You insert an ammeter whose shunt and leads total 1 Ω.

\[
I_{measured} = \frac{5\ \text{V}}{100\ \Omega + 1\ \Omega} = 49.5\ \text{mA}
\]

The meter drops \(49.5\ \text{mA} \times 1\ \Omega = 49.5\ \text{mV}\), called its **burden voltage**, and the reading is 1% low. The same meter in a 1 kΩ circuit would be only 0.1% low. The lower the circuit resistance, the more the ammeter matters.

<a id="163-the-oscilloscope"></a>

### Oscilloscope

!!! mascot-definition "Sparky’s Definition — Oscilloscope"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    An oscilloscope is an instrument that displays voltage as a function of time, with voltage on the vertical axis and time on the horizontal axis.

The oscilloscope is the most important instrument for understanding dynamic circuit behavior. Waveform shape, amplitude, frequency, rise time, overshoot and the timing between two signals are visible at a glance. Digital scopes add automatic measurements, cursors, single-shot capture and an FFT (fast Fourier transform) view.

Five controls do most of the work: **time base** (seconds per division), **vertical sensitivity** (volts per division), **triggering** (when to start drawing), **coupling** (AC or DC) and **probe attenuation** (1X or 10X). The screen grid, called the graticule, is usually 10 divisions wide and 8 tall.

| Parameter | How to read it from the screen |
|-----------|--------------------------------|
| Period \(T\) | Divisions for one full cycle × s/div |
| Frequency \(f\) | \(f = 1/T\) |
| Peak-to-peak \(V_{pp}\) | Divisions from minimum to maximum × V/div |
| Peak \(V_p\) | \(V_{pp}/2\) for a waveform symmetric about its average |
| RMS of the AC part | \(V_p/\sqrt{2}\), for sinusoids only |

**Worked example.** A sine wave spans 4 divisions from trough to crest at 500 mV/div, and one cycle covers 5 divisions at 200 µs/div.

\[
\begin{aligned}
V_{pp} &= 4 \times 0.5\ \text{V} = 2\ \text{V}, \quad V_p = 1\ \text{V}, \quad V_{rms} = 0.707\ \text{V} \\
T &= 5 \times 200\ \mu\text{s} = 1\ \text{ms}, \quad f = 1\ \text{kHz}
\end{aligned}
\]

A scope also has a **bandwidth**: the frequency at which a sine wave is displayed at 70.7% of its true amplitude. A rough companion rule is rise time \(t_r \approx 0.35/\text{BW}\), so a 100 MHz scope cannot show edges faster than about 3.5 ns.

#### Diagram: Oscilloscope Interface Guide

<div class="microsim-frame">
<iframe src="../../sims/oscilloscope/main.html" title="Oscilloscope interface guide" width="100%" height="550px" scrolling="no"></iframe>
</div>

**Try it.** The default signal is a 1 kHz sine of 1 V peak. Predict the time per division that shows exactly two cycles, then set it. Next, predict the height in divisions at 500 mV/div and check. Finally, add a DC offset and switch between DC and AC coupling.

<details markdown="1">
<summary>Oscilloscope Interface Guide</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: use

Learning Objective: Students will use oscilloscope controls to properly display and measure a waveform.

Visual elements:

- Simulated oscilloscope display with graticule
- Waveform that responds to control changes
- Control panel mimicking real oscilloscope
- Measurement readouts (frequency, Vpp, Vavg)
- Trigger level indicator

Interactive controls:

- Slider: Time/div (1μs to 1s, decades)
- Slider: Volts/div (10mV to 10V, 1-2-5 sequence)
- Slider: Trigger level
- Radio: Trigger source (CH1, CH2, External)
- Radio: Trigger edge (Rising, Falling)
- Toggle: AC/DC coupling
- Slider: Vertical position

Input signal controls:

- Dropdown: Waveform (sine, square, triangle)
- Slider: Frequency (10Hz to 100kHz)
- Slider: Amplitude
- Slider: DC offset

Goals/exercises:

- "Display exactly 2 cycles"
- "Measure the peak-to-peak voltage"
- "Find the frequency using cursors"

Default parameters:

- 1 kHz sine wave, 2 Vpp
- Time/div: 500 μs
- Volts/div: 1 V

Canvas layout:

- Scope display: 500 × 400 pixels
- Controls panel: 200 × 400 pixels (side)
- Control area: 100 pixels below

Implementation: p5.js
</details>

<a id="164-the-function-generator"></a>

### Function Generator

A **function generator** is a signal source that produces repetitive test voltages with adjustable frequency, amplitude and DC offset: sine, square, triangle or ramp, pulse with adjustable duty cycle, and on advanced models arbitrary shapes.

| Setting | Typical range | Purpose |
|---------|---------------|---------|
| Frequency | 1 Hz to 10 MHz | Set the test frequency |
| Amplitude | Up to about 10 Vpp | Set the signal level |
| DC offset | ±5 V | Add a DC bias |
| Output resistance | 50 Ω | Fixed, inside the instrument |

The 50 Ω output resistance \(R_s\) forms a voltage divider with your load \(R_L\). With open-circuit voltage \(V_{oc}\):

\[
V_L = V_{oc}\,\frac{R_L}{R_L + 50\ \Omega}
\]

For \(V_{oc} = 2\) Vpp, a 10 kΩ load receives 1.99 Vpp, a 50 Ω load receives 1.00 Vpp, and a 10 Ω load only 0.33 Vpp.

!!! mascot-warning "Check What the Amplitude Display Assumes"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Many generators display the amplitude that a **50 Ω load** would receive. Drive a high-impedance input with such a generator and you get about twice the displayed voltage. Some have a "High-Z" setting that changes what the display assumes. Measure the voltage at your circuit with the scope instead of trusting the panel.

<a id="165-dc-power-supply-and-spectrum-analyzer"></a>

### DC Power Supply

A **DC power supply** is an adjustable, regulated source that powers your circuit and limits how much current it can take. It has two settings and two operating modes.

- **Constant voltage (CV):** the output holds the set voltage while the load draws less than the current limit. This is normal operation.
- **Constant current (CC):** the load tries to draw more than the limit, so the supply lowers its voltage to hold the current at the limit.

For example, set 12 V with a 100 mA limit and connect 60 Ω. At 12 V the load would take 200 mA, so the supply switches to CC and the output falls to \(0.1\ \text{A} \times 60\ \Omega = 6\) V. A CC light on a circuit that should draw 20 mA is your first sign of a wiring error.

Dual and triple supplies give independent or tracking outputs, useful for the ±15 V rails of op-amp circuits.

!!! mascot-tip "Pro Tip: Set the Current Limit First"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Before powering a new or repaired circuit, set the current limit a little above what you expect it to draw, for example 100 mA for a small low-power board. A mistake then produces a CC light instead of smoke.

### Spectrum Analyzer

A **spectrum analyzer** displays signal amplitude against frequency. It is the frequency-domain view of the signals you studied with [Fourier series](../14-signals-audio-lab/index.md). Harmonics, interference and distortion that are hard to see in a time trace stand out as separate spikes.

Its key settings are **center frequency** (middle of the display), **span** (range shown), **resolution bandwidth** or RBW (how close two spikes can be and still appear separate) and **reference level** (top of the display, in dBm or dBV).

A 1 kHz square wave swinging ±1 V contains only odd harmonics:

| Frequency | Peak amplitude | Relative to fundamental |
|-----------|----------------|-------------------------|
| 1 kHz | 1.27 V | 0 dB |
| 3 kHz | 0.42 V | −9.5 dB |
| 5 kHz | 0.25 V | −14.0 dB |

Total harmonic distortion (THD) compares the harmonics with the fundamental. An amplifier output with a 1 V fundamental, 30 mV second harmonic and 40 mV third harmonic has \(\text{THD} = \sqrt{30^2 + 40^2}/1000 = 5\%\). A digital scope's FFT view is a basic spectrum analyzer that is good enough for many of these checks.

#### Diagram: Drive a Spectrum Analyzer

**Bench rehearsal.** Choose the **Square wave** source, set \(f\) to 500 Hz, select the dB display and press **Run**. The sim samples at 8 kHz, so it shows harmonics only below 4 kHz. Are the 3rd and 5th harmonics 9.5 dB and 14 dB below the fundamental, as in the table above? Then set \(f\) to 520 Hz and switch windows to watch the skirts around each spike change.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-spectrum-analyzer/main.html" title="Drive a Spectrum Analyzer" width="100%" height="607px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

#### Diagram: FFT Size and Resolution

Resolution bandwidth decides whether two nearby spikes look like one. **Sharpen the spike:** predict what happens to its width when you go from 512 to 8192 bins, and what you pay in capture time.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-size/main.html" title="FFT Size and Resolution" width="100%" height="582px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

<a id="166-measurement-techniques"></a>

## 16.3 Measurement Techniques

### Voltage Measurement

**Voltage measurement** finds the potential difference between two points, so it always needs two connections, and the meter goes in parallel with what you are measuring.

For DC with a multimeter:

1. Select DC volts.
2. Put the black lead on the reference node (usually ground) and the red lead on the test point.
3. Read the value with its sign. A negative reading means the red lead is at the lower potential.

For AC with an oscilloscope:

1. Clip the probe ground to circuit ground.
2. Touch the probe tip to the test point.
3. Adjust V/div for a tall trace and time/div for a few cycles.
4. Read \(V_{pp}\) or use the automatic measurement, and say which quantity you report: peak, peak-to-peak or RMS.

To find the voltage across a component that does not touch ground, measure both node voltages and subtract. Nodes at 7.5 V and 2.5 V have 5.0 V between them. A battery-powered DMM can also sit directly across the component. A bench scope's ground clip cannot, because it is connected to earth and would short that node to ground.

### Current Measurement

**Current measurement** finds the charge flow through one branch. A meter must carry that current, so you break the circuit and insert the meter in series, with the red lead in the current jack. Start on the highest range.

The indirect method is often safer. A small known **sense resistor** in the branch turns current into a voltage you can watch on a scope:

\[
I = \frac{V_{sense}}{R_{sense}}
\]

For example, 150 mV across 10 Ω means 15 mA. Choose \(R_{sense}\) small enough that its drop does not disturb the circuit, typically 1 to 10 Ω for milliamp currents. Put it on the ground side of the branch so the scope's ground clip stays at ground. A current probe, which senses the magnetic field around a wire, avoids inserting anything.

!!! mascot-warning "Never Connect an Ammeter in Parallel"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Touching current-mode probes to two nodes without breaking the wire places the meter's near-zero resistance across them. The result is a short circuit that blows the meter fuse and can damage the circuit. Move the red lead back to the voltage jack as soon as you finish a current measurement.

### Resistance Measurement

**Resistance measurement** with an ohmmeter works by pushing a small known current through the part and reading the voltage that results. Any other source or path corrupts that reading.

1. Power off the circuit completely and discharge its capacitors.
2. Lift at least one lead of the component to remove parallel paths.
3. Select the Ω range.
4. Touch the probes to the component leads, without holding both metal tips in your fingers.
5. Read the value and compare it with the color code and tolerance.

Parallel paths make the reading low. A 10 kΩ resistor with a 15 kΩ path around it reads

\[
R_{reading} = \frac{10 \times 15}{10 + 15}\ \text{k}\Omega = 6\ \text{k}\Omega
\]

For very small resistances, subtract the lead resistance you see with the probes shorted, often a few tenths of an ohm.

### Frequency Measurement

**Frequency measurement** counts how many cycles occur each second, in hertz. On a scope you measure the period between two identical points, such as successive rising zero crossings, and invert it:

\[
f = \frac{1}{T}
\]

A cycle 4.0 divisions long at 50 µs/div has \(T = 200\ \mu\text{s}\), so \(f = 5\) kHz and \(\omega = 2\pi f \approx 31{,}400\) rad/s. If you can only judge the length to ±0.1 division, the uncertainty is ±2.5%. Measuring two cycles at once, over 8 divisions, halves that to ±1.25%.

The scope's automatic measurement is quicker, and a **frequency counter** is far more precise. A counter that counts cycles for a 1 s gate time resolves 1 Hz.

### Phase Measurement

**Phase measurement** compares the timing of two sinusoids of the same frequency. Display the reference on CH1 and the other signal on CH2 with a common time base and trigger. Measure the delay \(\Delta t\) between matching points, usually rising zero crossings:

\[
\phi = \frac{\Delta t}{T} \times 360^\circ
\]

If CH2 crosses after CH1, CH2 **lags** by \(\phi\), and its phase relative to CH1 is \(-\phi\). Remove any DC offset (AC coupling helps) so the zero crossings are meaningful, and use matched probes on both channels.

**Worked example.** A 2 kHz sine drives an RC low-pass filter. At 100 µs/div, the output crosses zero 1.0 division after the input.

\[
\begin{aligned}
\Delta t &= 1.0 \times 100\ \mu\text{s} = 100\ \mu\text{s} \\
T &= \frac{1}{2000\ \text{Hz}} = 500\ \mu\text{s} \\
\phi &= \frac{100}{500} \times 360^\circ = 72^\circ
\end{aligned}
\]

The output lags by 72°. A single RC low-pass can lag by at most 90°, so this frequency is well above the corner: \(f/f_c = \tan 72^\circ \approx 3.1\). Scopes can also plot CH2 against CH1 (X-Y mode), where the phase difference shows up as the shape of a Lissajous ellipse.

<a id="oscilloscope-probes"></a>
<a id="167-oscilloscope-probes-and-compensation"></a>

## 16.4 Oscilloscope Probes

An **oscilloscope probe** is the cable, tip and ground lead that carry a signal from the circuit to the scope input. It is part of your circuit as soon as you touch it, because it adds resistance to ground and capacitance to ground.

A **1X probe** connects the node straight to the scope's 1 MΩ input, along with all the cable capacitance. A **10X probe** adds a 9 MΩ resistor at the tip. Together with the 1 MΩ input it forms a divider that passes one tenth of the signal, and the scope multiplies the reading by 10. Check that the channel's attenuation setting matches the probe.

| Parameter | 1X probe | 10X probe |
|-----------|----------|-----------|
| Input resistance | 1 MΩ | 10 MΩ |
| Input capacitance | about 100 pF | about 10 pF |
| Usable bandwidth | about 10 to 20 MHz | about 100 to 500 MHz |
| Smallest comfortable signal | about 1 mV | about 10 mV |
| Typical use | Very small, slow signals | General purpose (default) |

The capacitance matters most. From a node with 100 kΩ source resistance, 100 pF forms a low-pass filter with a corner of about 16 kHz, while 10 pF moves the corner to about 160 kHz.

### Probe Compensation

**Probe compensation** is adjusting a small capacitor so that the probe divides every frequency by the same factor. The resistors divide DC by 10, and the capacitors divide high frequencies. The two agree only when the time constants match:

\[
R_{tip} C_{tip} = R_{scope} C_{scope}
\]

With \(R_{tip} = 9\) MΩ and \(R_{scope} = 1\) MΩ, the capacitance on the scope side (input, cable and trimmer together) must be 9 times the tip capacitance, for example 108 pF and 12 pF. The trimmer is often in the box at the BNC end, and on some probes at the tip.

1. Connect the probe tip to the calibration output (marked CAL or Probe Comp, usually a 1 kHz square wave) and the ground clip to the adjacent terminal.
2. Set about 200 µs/div and a tall trace.
3. Turn the trimmer with a non-metallic tool until the tops are flat and the corners square.

| Appearance | Meaning |
|------------|---------|
| Rounded leading corners | Under-compensated: high frequencies are attenuated |
| Spikes that overshoot, then settle down | Over-compensated: high frequencies are exaggerated |
| Flat top with sharp corners | Correct |

!!! mascot-tip "Pro Tip: Default to a Compensated 10X Probe"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Use 10X unless the signal is too small to see with it. Compensation belongs to the probe and scope channel pair, so re-check it whenever you move a probe to another channel or instrument. For fast edges, also keep the ground lead short.

<a id="168-triggering-and-coupling"></a>

## 16.5 Triggering: Capturing the Right Moment

**Triggering** is the rule that tells the oscilloscope when to draw each sweep. If every sweep starts at the same point of a repetitive waveform, the traces land on top of each other and the picture stands still. Otherwise it rolls or jitters.

| Control | Choices | Use |
|---------|---------|-----|
| Source | CH1, CH2, External, Line | Pick the cleanest or reference signal; Line locks to the mains frequency |
| Level | A voltage | Must be a value the signal actually reaches |
| Edge | Rising or falling | Which slope crossing the level starts the sweep |
| Mode | Auto, Normal, Single | Auto sweeps even without a trigger; Normal waits; Single captures once |

For a sine with 1 V peak, a rising-edge level of +0.5 V starts each sweep at the 30° point of the cycle. A level of +1.5 V is never reached: Auto mode then shows an unstable trace, and Normal mode shows nothing new.

Use Auto to find a signal, Normal or Single to catch a rare event such as a switch closing, and always trigger on the reference channel when comparing two signals, so their timing is preserved.

## 16.6 Coupling: AC vs DC

### DC Coupling

**DC coupling** connects the input directly to the vertical amplifier, so the screen shows the whole signal, offset included. It is the default. It is required for measuring DC levels, checking logic voltages, seeing whether a waveform clips against a supply rail and watching very slow signals.

A 5 V logic supply with 50 mV of ripple illustrates the strength and the limit. At 1 V/div with DC coupling you can confirm the rail is at 5 V, five divisions above ground, but the ripple is only 0.05 division tall.

### AC Coupling

**AC coupling** inserts a capacitor in series with the input. It blocks the DC level and passes the changes, so the trace centers on zero. Now you can set 10 mV/div and see that 50 mV ripple fill five divisions.

The capacitor and the input resistance form a high-pass filter. With 22 nF and 1 MΩ, the corner is about 7 Hz: a signal there displays at 70.7% of its size with a phase shift, and a slow square wave droops.

| Use DC coupling | Use AC coupling |
|-----------------|-----------------|
| Measuring DC levels | Small AC riding on a large DC level |
| Viewing the full waveform | Examining power supply ripple |
| Signals below about 10 Hz | Noise on a supply or bias point |

!!! mascot-warning "AC Coupling Hides Information"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    An AC-coupled trace says nothing about the DC level, and it distorts very low frequencies. Switch back to DC coupling when you finish looking at ripple.

<a id="169-breadboards-and-prototyping"></a>

## 16.7 Building Circuits: Breadboards and Prototyping

### Breadboard

A **breadboard** is a plastic block of spring clips that connects component leads without solder, so a circuit can be built and changed in minutes.

- **Terminal strips** are short rows of 5 connected holes on each side of the board.
- **Bus strips** (power rails) run along the long edges. On many boards they are split at the middle, so check continuity or add a jumper.
- The **center gap** separates the two sides, so an integrated circuit can straddle it with every pin on its own strip.

Use consistent colors (red for +V, black for ground), keep wires short and flat, and put a 0.1 µF ceramic bypass capacitor right at each IC's power pins.

Breadboards add parasitic effects. Adjacent strips have a few picofarads between them; 2 pF has a reactance of only about 8 kΩ at 10 MHz, so treat 10 MHz as a practical ceiling. Worn clips cause intermittent contact and extra resistance. A strip typically carries no more than about 1 A, and breadboards are not for high voltage.

#### Diagram: Animated Switch Types

<div class="microsim-frame">
<iframe src="/circuits/sims/animated-switches/main.html" title="Animated current flow through two switches" width="100%" height="520px" scrolling="no"></iframe>
</div>

**Try it.** Before pressing anything, predict which combinations of the two switches let current flow. Then test all four. A breadboard version needs two switches in series with an LED and a resistor.

### Prototyping

**Prototyping** is building a working trial version of a design so you can measure it and change it before committing to a permanent form. The point is to find wrong assumptions while they are cheap to fix.

| Stage | Good for | Watch out for |
|-------|----------|---------------|
| Simulation | Trying values quickly | Ideal models |
| Breadboard | Easy changes and probing | Stray capacitance, loose contacts |
| Soldered perfboard | A sturdy one-off | Slow to modify |
| Printed circuit board | Repeatable, short connections | Cost and lead time of revisions |

A reliable habit is to build one block at a time and test it before adding the next. For an audio preamplifier, first confirm the supply rails, then the bias voltage with no signal, then apply a small sine wave and measure the gain, and only then connect the next stage. When something fails, the fault is almost certainly in the part you just added.

<a id="1610-soldering"></a>

### Soldering

**Soldering** joins metals with a low-melting alloy that wets both surfaces, making a permanent electrical and mechanical connection. The base metals do not melt. Traditional 63/37 tin-lead solder melts at 183 °C, and common lead-free alloys at about 217 to 227 °C.

1. Heat the pad and the lead **together** with a clean, tinned tip.
2. Feed solder into the heated joint, not onto the iron, so it flows around the lead.
3. Remove the solder, then the iron.
4. Hold the part still while the joint freezes.
5. Inspect it, and reheat with fresh flux if needed.

A good joint is a smooth concave fillet that rises up the lead, with the lead outline still visible. Tin-lead joints look shiny; lead-free joints are often duller even when sound.

| Defect | Appearance | Cause | Effect |
|--------|------------|-------|--------|
| Cold joint | Grainy, lumpy ball | Too little heat or movement | Resistive or intermittent |
| Insufficient solder | Thin, incomplete fillet | Too little solder | Weak connection |
| Solder bridge | Solder spans two pads | Too much solder | Short circuit |
| Overheating | Lifted pad, scorched board | Too long or too hot | Damaged board or part |

The tip is far hotter than the melting point. Wear eye protection, ventilate the fumes, return the iron to its stand and wash your hands afterward.

<a id="circuit-debugging"></a>
<a id="1611-circuit-debugging"></a>

## 16.8 Circuit Debugging

**Circuit debugging** is the process of locating a fault by comparing what you measure with what you expect, then testing one explanation at a time. Swapping parts at random destroys evidence.

1. **Verify power** at the IC pins, not just at the supply terminals, including the ground pin.
2. **Check connections** against the schematic. A misplaced wire is the most common breadboard fault.
3. **Divide and conquer:** split the circuit into stages and test the middle first. With eight stages in a chain, three tests can isolate the bad one.
4. **Signal trace:** follow a known input forward until the signal disappears or changes wrongly.
5. **Compare with theory:** check values and the orientation of polarized parts near the first wrong node.

For example, two 10 kΩ resistors divide 9 V, so the middle node should read 4.5 V.

| Middle node reads | Likely fault |
|-------------------|--------------|
| 9 V | Lower resistor open, or its ground missing |
| 0 V | Upper resistor open, or node shorted to ground |
| 6 V | Lower resistor is 20 kΩ instead of 10 kΩ |

Broader symptoms point to other places.

| Symptom | Possible cause |
|---------|----------------|
| No output, supply in CC mode | Short circuit or wiring error |
| No output, supply normal | Missing ground, open connection, part reversed |
| DC level wrong | Bias resistor error, loading |
| Gain incorrect | Wrong resistor value, loading by the next stage |
| Unexpected oscillation | Positive feedback, stray capacitance, missing bypass capacitors |
| Hum at 50 or 60 Hz | Ground loop or pickup from mains wiring |
| Distortion | Clipping or component nonlinearity |

<a id="1612-measurement-errors-and-loading"></a>

## 16.9 Measurement Errors

### Measurement Error

!!! mascot-definition "Sparky’s Definition — Measurement Error"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Measurement error is the difference between a measured value and the true value of the quantity. Systematic errors repeat in the same direction; random errors scatter from reading to reading.

Averaging many readings reduces random noise but does nothing for a systematic offset. Common sources are calibration drift, limited resolution, temperature, noise and loading. A 3½-digit DMM resolves 1 mV on its 2 V range, and an 8-bit scope divides its full vertical range into 256 levels. Accuracy is usually specified near 23 °C.

A DMM specification such as ±(0.5% of reading + 2 counts) lets you bound the error. Reading 12.00 V on a range with 10 mV per count:

\[
\Delta V = 0.005 \times 12.00\ \text{V} + 2 \times 0.01\ \text{V} = 0.08\ \text{V}
\]

Report \(12.00 \pm 0.08\) V. Digits beyond what the uncertainty supports mean nothing.

On a scope, the probe's ground lead is another source. A 15 cm lead has roughly 150 nH of inductance, which resonates with probe capacitance and draws ringing on fast edges that is not in the circuit. Use a short spring ground for high-frequency work.

### Loading Error

!!! mascot-definition "Sparky’s Definition — Loading Error"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Loading error is the systematic error introduced when an instrument's own impedance changes the circuit being measured. A voltmeter draws current through the circuit's Thévenin resistance and reads low.

The meter resistance and the source's [Thévenin resistance](../04-dc-circuit-analysis/index.md) \(R_{source}\) form a voltage divider:

\[
V_{measured} = V_{actual}\,\frac{R_{meter}}{R_{meter} + R_{source}}, \qquad \text{fractional error} = \frac{R_{source}}{R_{meter} + R_{source}}
\]

!!! mascot-thinking "Key Idea: Compare the Two Resistances"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }
    To keep the error below 1%, you need \(R_{meter} > 99 \times R_{source}\). A 10 MΩ DMM is that accurate only when the source resistance is below about 100 kΩ.

With a 10 MΩ meter, a 1 kΩ source gives 0.01% error and a 1 MΩ source gives 9.1%.

**Worked example.** A circuit has \(V_{th} = 5\) V and \(R_{th} = 500\) kΩ, measured with a 10 MΩ DMM.

\[
\begin{aligned}
V_{measured} &= 5\ \text{V} \times \frac{10}{10 + 0.5} = 4.762\ \text{V} \\
\text{Error} &= \frac{0.5}{10.5} = 4.76\%
\end{aligned}
\]

You can correct the reading by dividing by \(10/10.5\), use an instrument with higher input resistance, or place an [op-amp voltage follower](../13-operational-amplifiers/index.md) between circuit and meter. At AC, the probe capacitance loads the circuit as well, as in Section 16.4.

### Calibration

**Calibration** is comparing an instrument's readings with a more accurate reference and recording or adjusting the difference. It removes systematic offset and gain error, not random noise.

Quick bench checks are not formal calibration, but they catch problems:

- Does the DMM read zero volts with its leads shorted?
- Does the scope report the frequency and amplitude of its CAL output correctly?
- Is the probe compensated?

**Worked example.** A meter reads 0.02 V with 0.00 V applied and 10.07 V with a 10.00 V reference. Its gain is \((10.07 - 0.02)/10.00 = 1.005\). A later reading of 5.05 V corrects to

\[
V = \frac{5.05 - 0.02}{1.005} = 5.00\ \text{V}
\]

Formal calibration uses certified references traceable to national standards, at the interval the manufacturer or your laboratory requires, often yearly.

<a id="1613-safety-practices"></a>

## 16.10 Safety Practices

**Safety practices** are the habits that keep current out of your body and keep faults from turning into burns or damaged equipment. Build them on low-voltage circuits so they are automatic when the voltage is not low.

1. **Power off before making or changing connections**, and verify with a meter.
2. **One-hand rule:** if a circuit must be probed live, keep one hand behind your back or in a pocket, so current has no path across your chest.
3. **Limit current** on the supply before powering an untested circuit, and fit fuses of the correct rating.
4. **Discharge large capacitors** through a resistor, not a screwdriver, then measure to confirm.
5. **Remove rings, watches and bracelets.**
6. **Inspect** probes and cables for damaged insulation or connectors.
7. **Never work alone** on high-voltage equipment.

For a 1000 µF capacitor charged to 50 V, the stored energy is \(\tfrac{1}{2}CV^2 = 1.25\) J. A 1 kΩ resistor limits the discharge current to 50 mA, with \(\tau = RC = 1\) s. After 5 s the voltage is about 0.34 V. The resistor briefly dissipates 2.5 W, so choose one rated for it.

| Voltage | Risk | Precautions |
|---------|------|-------------|
| Below 50 V DC or 25 V AC RMS | Generally low shock hazard with dry, intact skin | Normal lab practice |
| 50 to 120 V DC, or 25 to 50 V AC | Can be hazardous | Treat as live, insulated probes |
| 120 to 500 V DC, or above 50 V AC | Can be lethal | Full safety procedure, second person present |
| Above 500 V | Extremely dangerous | Specialized high-voltage training |
| Mains (120 or 240 V AC) | Serious hazard | Isolation, GFCI, qualified supervision |

!!! danger "Respect Voltage, Even Low Voltage"
    The low-voltage limits assume dry, intact skin. Wet skin or broken skin lowers body resistance sharply. About 10 to 20 mA can lock your muscles so you cannot let go, and roughly 50 mA or more through the chest can cause ventricular fibrillation. Assume a circuit is live until you have verified that it is not.

!!! danger "Never Probe Mains Without Proper Isolation and Training"
    An oscilloscope's ground clip is connected to earth. Clipping it to a mains-connected node can cause a violent short circuit or put dangerous voltage on exposed metal. Never defeat the scope's safety ground. Do not work inside powered mains equipment without training, supervision, an isolation transformer for the equipment under test and suitably rated probes. A brief contact can be fatal.

!!! mascot-warning "Safety Warning: Stored Energy Outlasts the Power Switch"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }
    Capacitors in power supplies can stay charged long after you unplug. Discharge them through a resistor and confirm with a meter before you touch internal nodes.

## 16.11 Self-Check Questions

??? question "1. Why should you use a 10X probe instead of 1X for most oscilloscope measurements?"
    The 10X probe loads the circuit much less:

    1. **Higher input resistance** (10 MΩ instead of 1 MΩ).
    2. **Lower input capacitance** (about 10 pF instead of 100 pF), so fast edges are less distorted.
    3. **Higher bandwidth**, typically hundreds of megahertz instead of 10 to 20 MHz.

    The disadvantage is a signal ten times smaller at the scope input, which makes very small signals harder to see.

??? question "2. Your oscilloscope shows a slowly drifting waveform instead of a stable display. What control should you adjust?"
    Adjust the **trigger level** so that it lies inside the waveform's voltage range. Also check that the trigger **source** is the channel you are viewing, the **mode** is Auto or Normal and the **edge** is the transition you want.

??? question "3. A sensor has 100 kΩ source resistance and your 10 MΩ multimeter reads 4.95 V. What is the open-circuit sensor voltage?"
    The meter and source form a voltage divider:

    \[
    \begin{aligned}
    4.95 &= V_{actual} \times \frac{10}{10 + 0.1} = 0.990\,V_{actual} \\
    V_{actual} &= 5.00\ \text{V}
    \end{aligned}
    \]

    The loading error is about 1% because the meter resistance is 100 times the source resistance.

??? question "4. Your breadboard circuit oscillates unexpectedly. What might cause it and how would you fix it?"
    Likely causes are a wiring error that creates positive feedback, stray capacitance between strips, long leads that add inductance, poor grounding and missing supply bypass capacitors. Add 0.1 µF capacitors at the IC power pins, shorten and flatten leads, keep input and output wiring apart and improve the ground connections. Change one thing at a time and observe the result.

## 16.12 Recap

- **Multimeter:** voltage in parallel, current in series, resistance with power off.
- **Oscilloscope:** time base, vertical sensitivity and triggering make a readable picture.
- **Sources:** a function generator has 50 Ω output resistance; a power supply should have its current limit set.
- **Probes:** use a compensated 10X probe by default.
- **Coupling:** DC shows everything; AC removes the offset and attenuates very low frequencies.
- **Building:** breadboards limit frequency and current; good solder joints wet both surfaces.
- **Debugging:** verify power, then isolate the fault by measurement.
- **Errors:** high-resistance sources need high-resistance meters; state your uncertainty.
- **Safety:** power off, verify and respect stored energy.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (25)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Multimeter | 11 |
| Oscilloscope | 18 |
| Function Generator | 1 |
| DC Power Supply | 2 |
| Spectrum Analyzer | 1 |
| Voltage Measurement | 1 |
| Current Measurement | 1 |
| Resistance Measurement | 1 |
| Frequency Measurement | 1 |
| Phase Measurement | 1 |
| Oscilloscope Probe | 2 |
| Probe Compensation | 1 |
| Triggering | 1 |
| Time Base | 1 |
| Vertical Sensitivity | 1 |
| AC Coupling | 1 |
| DC Coupling | 1 |
| Breadboard | 1 |
| Prototyping | 3 |
| Soldering | 1 |
| Circuit Debugging | 1 |
| Measurement Error | 2 |
| Loading Error | 3 |
| Calibration | 3 |
| Safety Practices | 1 |

</details>

</div>
