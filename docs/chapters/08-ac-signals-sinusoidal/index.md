---
title: "Chapter 8 — AC Signals and Sinusoidal Waveforms"
description: "Master alternating current, sinusoidal analysis, complex numbers, and signal characterization"
version: 0.02
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 8 — AC Signals and Sinusoidal Waveforms

<div data-tts-summary="true" markdown>

Why does a wall outlet labeled 120 V actually swing to about 170 V, twice in opposite directions, 60 times every second? You can predict every point on that waveform, and the heat it delivers to a resistor, from just an amplitude, a frequency and a phase.

**Learning goals**

- Describe a sinusoid by its peak amplitude, frequency, period and phase, and convert between peak, peak-to-peak, RMS and average values.
- Classify signals as periodic or aperiodic, split them into DC and AC components, and relate the time-domain view to the frequency-domain view.
- Calculate with complex numbers in rectangular, polar and exponential form, and express voltage and current gain as ratios and in decibels.

</div>

**Prerequisites** — [Chapter 1](../01-electric-charge-basic-quantities/index.md) (voltage, current and power) and [Chapter 5](../05-passive-components/index.md) (resistors, capacitors and inductors), plus basic trigonometry.

<a id="introduction-why-the-world-runs-on-waves"></a>
<a id="alternating-current-the-back-and-forth-flow"></a>

## 8.1 Alternating Current: The Back-and-Forth Flow

Flip a light switch and you tap into a network of energy that flows back and forth. The grid repeats this cycle 60 times per second in North America and parts of South America, and 50 times per second in most of the rest of the world.

!!! mascot-definition "Sparky’s Definition — Alternating Current"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Alternating current (AC) is electric current that periodically reverses direction.

With direct current (DC), charge drifts one way. With AC, you choose a **reference direction** for the current, and a negative value simply means that the charge is moving opposite to that arrow. For \(i(t) = 2\sin(2\pi \cdot 60t)\text{ A}\), the current is positive for the first half of each 16.67 ms cycle and negative for the second half. It changes direction 120 times per second, yet a resistor heats up during both halves because power \(i^2R\) is never negative.

**Why does AC dominate power systems?**

1. **Transformers work with AC.** Voltage can be stepped up for efficient long-distance transmission, then stepped down for household use.
2. **Generation is natural.** Rotating generators produce sinusoidal AC.
3. **Motors are simple.** AC induction motors have no brushes or commutators to wear out.
4. **Switching is easier.** The current crosses zero every half-cycle, which helps a circuit breaker extinguish the arc.

| Characteristic | DC | AC |
|----------------|----|----|
| Direction | Constant | Reverses periodically |
| Voltage transformation | Needs electronic converters | Simple with transformers |
| Long-distance transmission | High-voltage DC is used on some very long or undersea links | High voltage keeps line losses low |
| Storage | Directly in batteries and capacitors | Must be converted to DC first |
| Typical sources | Batteries, solar cells | Rotating generators |

**The AC/DC debate:** Thomas Edison championed DC, while Nikola Tesla and George Westinghouse promoted AC. AC won early power distribution because transformers allowed high-voltage transmission with low losses. DC is important today in data centers, solar arrays and electric vehicles, but AC still runs the grid.

!!! danger "Mains voltage can kill"
    A wall outlet peaks near 170 V (about 325 V on 230 V systems) and can drive a lethal current through your body. Do your experiments with a low-voltage function generator or battery-powered circuit, never with the mains.

<a id="sinusoidal-waveforms-natures-favorite-curve"></a>

## 8.2 Sinusoidal Waveforms: Nature's Favorite Curve

A sinusoid is the smooth, repeating curve traced by the height of a point moving around a circle at a steady rate. That is exactly what a coil rotating in a uniform magnetic field does, which is why generators produce this shape.

!!! mascot-definition "Sparky’s Definition — Sinusoidal Waveform"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A sinusoidal waveform is a signal that follows a sine or cosine curve.

<div class="chapter-equation" markdown>

\[v(t) = V_m \sin(\omega t + \phi)\]

</div>

Where:

- \(V_m\) = peak amplitude, the largest distance from zero (volts)
- \(\omega\) = angular frequency (rad/s), equal to \(2\pi f\)
- \(t\) = time (seconds)
- \(\phi\) = phase angle (radians or degrees), which sets the starting point

The same wave can be written with a cosine, because a sine is a cosine delayed by a quarter cycle:

\[v(t) = V_m \cos(\omega t + \phi - 90°)\]

**Why sinusoids are special:**

1. **Derivatives and integrals of sinusoids are sinusoids** of the same frequency, which greatly simplifies circuit equations.
2. **A linear circuit keeps the shape.** In steady state, a sinusoidal input to a circuit of resistors, capacitors and inductors produces sinusoids at the same frequency. Only amplitude and phase change.
3. **Periodic signals can be built from sinusoids.** Fourier showed that practical repeating waveforms are sums of sinusoids at multiples of the repetition frequency.

| Parameter | Symbol | Formula | Units |
|-----------|--------|---------|-------|
| Peak amplitude | \(V_m\), \(I_m\) | Maximum excursion | V, A |
| Angular frequency | \(\omega\) | \(2\pi f\) | rad/s |
| Frequency | \(f\) | \(1/T\) | Hz |
| Period | \(T\) | \(1/f\) | s |
| Phase | \(\phi\) | Angle offset | rad or ° |

#### Diagram: Sinusoidal Waveform Anatomy

<div class="microsim-frame">
<iframe src="/circuits/sims/sinusoid-anatomy/main.html" width="100%" height="577px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Sinusoidal Waveform Anatomy</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: explain

Learning Objective: Students will explain the relationship between sinusoidal parameters (amplitude, frequency, phase) and the resulting waveform shape.

Visual elements:

- Main plot: Sinusoidal waveform v(t) vs time
- Amplitude markers: Peak-to-peak, peak, RMS shown as horizontal lines
- Period marker: Arrow spanning one complete cycle
- Phase reference: Vertical line at t=0 showing phase offset
- Mathematical formula displayed and updated in real-time
- Zero crossings highlighted

Interactive controls:

- Slider: Amplitude Vm (1V to 10V)
- Slider: Frequency f (1Hz to 100Hz, or period T)
- Slider: Phase φ (-180° to +180°)
- Toggle: Show/hide RMS level
- Toggle: Show sine or cosine reference
- Display: Current formula with values

Annotations:

- "Period T = 1/f" spanning one cycle
- "Peak Vm" at maximum point
- "Phase shift" showing offset from reference

Default parameters:

- Vm = 5V
- f = 10Hz
- φ = 0°

Canvas layout:

- Plot area: 600 × 350 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

Try this: predict what happens to the period when you raise the frequency slider from 10 Hz to 20 Hz. Then change only the amplitude and confirm that the zero crossings do not move.

### Worked Example: Reading a Sinusoid

A function generator drives a 1 kΩ resistor with \(v(t) = 12\sin(2\pi \cdot 1000t + 45°)\text{ V}\). Find the frequency, period, peak-to-peak voltage, the value at \(t = 0\), the time of the first positive peak and the average power.

The number multiplying \(2\pi t\) is the frequency, so \(f = 1000\) Hz and \(\omega = 6283\) rad/s. The period and peak-to-peak value are

\[T = \frac{1}{f} = 1\text{ ms} \qquad V_{pp} = 2V_m = 24\text{ V}\]

At \(t = 0\) only the phase remains:

\[v(0) = 12\sin 45° = 8.49\text{ V}\]

The first positive peak occurs when the whole angle reaches 90°. The angle must advance another 45°, which is one eighth of a cycle:

\[t = \frac{45°}{360°} \times 1\text{ ms} = 0.125\text{ ms}\]

The power uses the RMS voltage, \(12/\sqrt{2} = 8.49\) V:

\[P = \frac{V_{rms}^2}{R} = \frac{(8.49\text{ V})^2}{1000\,\Omega} = 72\text{ mW}\]

The answer is half of the 144 mW that a steady 12 V would deliver, which makes sense because the sinusoid spends most of its time below its peak.

### Amplitude Measurements

Different jobs call for different ways of stating the size of a sinusoid. All of the formulas below assume a sinusoid centered on zero.

| Measurement | Meaning | Formula | 120 V RMS wall outlet |
|-------------|---------|---------|-----------------------|
| Peak \(V_m\) | Largest value from zero | \(V_m\) | 170 V |
| Peak-to-peak \(V_{pp}\) | Total swing, minimum to maximum | \(2V_m\) | 339 V |
| RMS \(V_{rms}\) | Equivalent DC value for heating | \(V_m/\sqrt{2} \approx 0.707V_m\) | 120 V |
| Half-cycle average \(V_{avg}\) | Mean over one half-cycle | \(2V_m/\pi \approx 0.637V_m\) | 108 V |

The average over a **full** cycle is zero, because the negative half cancels the positive half.

!!! mascot-thinking "Key Reasoning: Where the Square Root of 2 Comes From"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    Power in a resistor follows the square of the voltage. Over a full cycle, \(\sin^2\) averages to one half, so

    \[P_{avg} = \frac{V_m^2}{2R} = \frac{(V_m/\sqrt{2})^2}{R}\]

    **RMS** (root mean square) is the square root of the mean of the square.

!!! mascot-tip "Why RMS Matters"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    A 120 V RMS source delivers the same average power to a resistor as a 120 V DC source. When an AC voltage or current is quoted with no other label, such as a wall outlet rating, it usually means RMS.

### Frequency and Period

**Frequency** \(f\) is the number of complete cycles per second, measured in hertz. **Period** \(T\) is the time for one cycle. **Angular frequency** \(\omega\) counts radians per second, with \(2\pi\) radians in each cycle. Do not substitute \(f\) where a formula calls for \(\omega\).

\[f = \frac{1}{T} \qquad \omega = 2\pi f\]

| Signal | Frequency | Period | Angular frequency |
|--------|-----------|--------|-------------------|
| US power | 60 Hz | 16.67 ms | 377 rad/s |
| European power | 50 Hz | 20 ms | 314 rad/s |
| Musical note A4 | 440 Hz | 2.27 ms | 2,765 rad/s |
| AM radio | 1 MHz | 1 μs | 6.28 × 10⁶ rad/s |
| Wi-Fi | 2.4 GHz | 0.42 ns | 1.51 × 10¹⁰ rad/s |

### Phase: The Starting Point

**Phase** \(\phi\) says where in its cycle a waveform is at \(t = 0\). A phase difference is meaningful only between signals of the same frequency.

- **In phase** (0° difference): peaks coincide
- **Quadrature** (90°): one peaks while the other crosses zero
- **Antiphase** (180°): the peaks of one line up with the troughs of the other

For \(v_1(t) = V_m\sin(\omega t)\) and \(v_2(t) = V_m\sin(\omega t + 90°)\), we say that \(v_2\) **leads** \(v_1\) by 90°: it reaches each peak earlier. An angle difference converts into a time shift:

\[\Delta t = \frac{\Delta\phi}{360°}\,T\]

At 60 Hz, a 90° lead is a quarter of 16.67 ms, or 4.17 ms.

!!! mascot-warning "Phase Angle Units: Watch Out!"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    Phase can be written in **degrees** or **radians**, but the two must not be added. In \(\sin(\omega t + \phi)\), the product \(\omega t\) is in radians, so convert \(\phi\) to radians (or \(\omega t\) to degrees) and set your calculator mode to match.

#### Diagram: Phase Relationship Visualizer

<div class="microsim-frame">
<iframe src="/circuits/sims/phase-relationship/main.html" width="100%" height="517px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Phase Relationship Visualizer</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: compare

Learning Objective: Students will compare two sinusoidal signals with different phase relationships and interpret leading/lagging terminology.

Visual elements:

- Dual waveform plot showing two signals (blue and red)
- Reference signal (blue): v₁(t) = Vm sin(ωt)
- Phase-shifted signal (red): v₂(t) = Vm sin(ωt + φ)
- Phase angle marked between corresponding points
- Phasor diagram showing both signals as rotating vectors
- "Leads" or "Lags" label indicating relationship

Interactive controls:

- Slider: Phase difference φ (-180° to +180°)
- Button: Quick select: 0°, 90°, 180°, -90°
- Toggle: Show/hide phasor diagram
- Toggle: Animate phasor rotation
- Display: Phase relationship description

Visual feedback:

- φ > 0: "Signal 2 LEADS signal 1 by φ°"
- φ < 0: "Signal 2 LAGS signal 1 by |φ|°"
- φ = 0: "Signals are IN PHASE"
- φ = ±180°: "Signals are in ANTIPHASE"

Default parameters:

- φ = 45° (signal 2 leads)
- Same amplitude for both signals
- f = 5 Hz for visible animation

Canvas layout:

- Waveform plot: 400 × 300 pixels
- Phasor diagram: 200 × 300 pixels (side)
- Control area: 100 pixels below

Implementation: p5.js
</details>

Predict which signal peaks first when the phase difference is −90°. Use the quick-select buttons to check, then compare the waveforms with the rotating phasors.

<a id="signals-the-language-of-information"></a>

## 8.3 Signals: The Language of Information

Power circuits use a sinusoid to move energy. Electronic systems often use a changing voltage or current to move **information**.

!!! mascot-definition "Sparky’s Definition — Signal"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A signal is a function that represents how a physical quantity varies over time or space and conveys information.

Some familiar examples show how wide the idea is.

| Signal | Physical quantity | Where the information is |
|--------|-------------------|--------------------------|
| Microphone output | Voltage | Instantaneous shape follows air pressure |
| Temperature sensor | Voltage | Slowly changing level |
| Data line | Voltage | High and low levels at sample times |
| Electrocardiogram (ECG) | Small voltage on the skin | Timing and shape of each heartbeat |
| AM or FM radio | Antenna voltage | Variation in amplitude or frequency |

A signal can be **continuous** (defined at every instant, like an analog audio voltage) or **discrete** (defined only at sample points, like digital audio).

### Worked Example: Decoding a Sensor Signal

A sensor outputs 10 mV for each degree Celsius, referenced to circuit ground. You read 0.235 V. The temperature is

\[\theta = \frac{235\text{ mV}}{10\text{ mV/°C}} = 23.5°\text{C}\]

Real wires also pick up **noise**, unwanted variation that hides the information. If 2 mV of noise rides on the reading, the temperature is uncertain by about 2/10 = 0.2 °C. Engineers compare signal and noise with the signal-to-noise ratio. For a 1 V RMS audio signal with 10 mV RMS of noise,

\[\text{SNR} = 20\log_{10}\left(\frac{1\text{ V}}{10\text{ mV}}\right) = 40\text{ dB}\]

Amplifying both together does not improve this ratio, so it pays to keep noise out near the sensor.

### Periodic and Aperiodic Signals

!!! mascot-definition "Sparky’s Definition — Periodic Signal"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A periodic signal repeats exactly after a fixed time interval: \(x(t) = x(t + T)\) for all \(t\). The smallest positive such \(T\) is the period.

Power-line voltage, clock signals and sustained musical tones are very nearly periodic. The repetition rate \(f_0 = 1/T\) is called the **fundamental frequency**. The shape within one period can be anything: sine, square, triangle or the complicated curve of a violin note. Once you know one period, you know the signal at all times, so a single screenful on an oscilloscope tells the whole story. Mathematically, a periodic signal lasts forever. A real signal that repeats steadily for much longer than you observe it is treated as periodic.

### Worked Example: The Period of a Sum

Add a 100 Hz sine and a 150 Hz sine. Does the result repeat, and how often?

The first repeats every 10 ms and the second every 6.67 ms. The sum repeats at the first instant when **both** have completed whole cycles. That happens at 20 ms, after 2 cycles of the first and 3 of the second:

\[T = 20\text{ ms} \qquad f_0 = \frac{1}{T} = 50\text{ Hz}\]

The fundamental is the greatest common divisor of 100 Hz and 150 Hz, even though no 50 Hz component is present. If the two frequencies had an irrational ratio, such as 100 Hz and \(100\sqrt{2}\) Hz, the sum would never exactly repeat.

An **aperiodic signal** has no repetition interval: there is no \(T\) for which \(x(t) = x(t+T)\) at all times. Single pulses, speech, switching transients and random noise are examples. A capacitor discharging as \(v(t) = 5e^{-t/(1\text{ ms})}\) V, for \(t \ge 0\), starts at 5 V, falls to 1.84 V after 1 ms and never climbs back. It has a time constant but no period and no frequency of repetition. In the frequency domain, an aperiodic signal generally spreads over a continuous range of frequencies instead of separate lines.

| Signal type | Property | Examples |
|-------------|----------|----------|
| Periodic | \(x(t) = x(t+T)\) | Sine wave, square wave, clock |
| Aperiodic | No repetition | Single pulse, noise, speech |
| Continuous | Defined for all \(t\) | Analog audio |
| Discrete | Defined at sample points | Digital audio |

### DC and AC Components

A periodic signal can be split into a constant level plus a part that varies around that level.

The **DC component** is the average value over one full period, in the same unit as the signal:

\[V_{DC} = \frac{1}{T}\int_0^T v(t)\,dt\]

Geometrically, it is the horizontal line that leaves equal areas of the waveform above and below. A DC voltmeter reads approximately this value. A pulse train that is 5 V for 20% of each period and 0 V for the rest has

\[V_{DC} = 0.20 \times 5\text{ V} = 1\text{ V}\]

even though the voltage never actually equals 1 V except while switching.

The **AC component** is what remains after you subtract the average:

\[v_{AC}(t) = v(t) - V_{DC}\]

Its average is zero by construction. For the pulse train, the AC component is +4 V for 20% of the period and −1 V for 80%. The RMS values combine by squares, not by simple addition:

\[V_{rms}^2 = V_{DC}^2 + V_{AC,rms}^2\]

The full pulse train has \(V_{rms} = 5\sqrt{0.20} = 2.24\) V, so its AC component is \(\sqrt{5 - 1} = 2\) V RMS.

For a sinusoid on an offset, \(v(t) = V_{DC} + V_m\sin(\omega t)\). Electronics uses this split constantly:

- Power supply filters reduce AC ripple to leave a cleaner DC output.
- Coupling capacitors block DC and pass AC, provided their reactance at the signal frequency is small compared with the resistance that follows.
- Bias circuits add a DC offset to keep a signal inside an amplifier's operating range.

#### Diagram: DC and AC Component Separator

<div class="microsim-frame">
<iframe src="/circuits/sims/dc-ac-separator/main.html" width="100%" height="622px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>DC and AC Component Separator</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: classify

Learning Objective: Students will classify signal components as DC or AC by observing how a composite signal can be separated into its constant and varying parts.

Visual elements:

- Top plot: Original composite signal v(t) = V_DC + Vm sin(ωt)
- Middle plot: DC component only (horizontal line at V_DC)
- Bottom plot: AC component only (sinusoid centered at zero)
- Visual arrows showing extraction
- Coupling capacitor icon showing "blocks DC, passes AC"

Interactive controls:

- Slider: DC offset V_DC (0 to 5V)
- Slider: AC amplitude Vm (0 to 5V)
- Slider: Frequency f (1Hz to 20Hz)
- Toggle: Show/hide component labels
- Display: Calculated values for DC and AC RMS

Annotations:

- "Average value = DC component"
- "Oscillation around average = AC component"
- Formula showing v(t) = V_DC + v_AC(t)

Default parameters:

- V_DC = 2.5V
- Vm = 2V
- f = 5Hz

Canvas layout:

- Three stacked plot areas: 600 × 120 pixels each
- Control area: 100 pixels below

Implementation: p5.js
</details>

Set the AC amplitude to zero and then the DC offset to zero. Predict what each of the three plots will show before you move the sliders.

<a id="time-domain-and-frequency-domain-two-perspectives"></a>

## 8.4 Time Domain and Frequency Domain: Two Perspectives

The same signal can be described in two complementary ways.

The **time domain** describes a signal by its value at each instant. Time is on the horizontal axis, and you see the waveform shape. An oscilloscope shows this view. If one cycle spans 5 divisions at 0.2 ms per division, then \(T = 1\) ms and \(f = 1\) kHz. If the peak sits 3 divisions above center at 2 V per division, then \(V_m = 6\) V. Time-domain plots are the natural choice for measuring timing, delay, overshoot and clipping.

The **frequency domain** describes a signal by how much of each frequency it contains. Frequency is on the horizontal axis, and the plot is called a **spectrum**. A complete description also records the phase of each component. A spectrum analyzer, or the FFT function on many oscilloscopes, shows this view. A square wave that swings between +1 V and −1 V at frequency \(f_0\) contains only odd harmonics, with peak amplitudes of about 1.27 V at \(f_0\), 0.42 V at \(3f_0\) and 0.25 V at \(5f_0\), following \(4/(\pi n)\).

A musical chord is a good analogy. The time-domain view is the complicated pressure wave. The frequency-domain view is the list of notes, such as C, E and G. The **Fourier transform** moves between the two, and [Chapter 14](../14-signals-audio-lab/index.md) explores it further.

| Domain | Horizontal axis | Vertical axis | Shows |
|--------|-----------------|---------------|-------|
| Time | Time (s) | Instantaneous value (V) | Waveform shape, timing |
| Frequency | Frequency (Hz) | Amplitude (V) | Which frequencies, how strong |

#### Diagram: Time Domain vs Frequency Domain

<div class="microsim-frame">
<iframe src="/circuits/sims/time-to-frequency/main.html" width="100%" height="600px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Time Domain vs Frequency Domain</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: explain

Learning Objective: Students will explain how time domain waveforms correspond to frequency domain spectra by observing simple sinusoids and their spectral representations.

Visual elements:

- Left panel: Time domain plot v(t) vs t
- Right panel: Frequency domain spectrum |V(f)| vs f
- For composite signals: show individual components in different colors
- Spectral lines with amplitude markers
- Animation showing how adding sinusoids builds complex waves

Step-through mode:

- Stage 1: Single sinusoid → single spectral line
- Stage 2: Two sinusoids → two spectral lines
- Stage 3: Three sinusoids → three lines, complex time waveform
- Stage 4: Many sinusoids → approaching square wave

Interactive controls:

- Dropdown: Signal type (single sine, two sines, square wave approximation)
- Slider: Fundamental frequency f₁ (1-20 Hz)
- Slider: Number of harmonics (for square wave)
- Button: Step through / Animate
- Toggle: Show individual components

Annotations:

- "Time domain shows SHAPE"
- "Frequency domain shows CONTENT"

Default parameters:

- Single sinusoid at 5 Hz
- Step-through mode active

Canvas layout:

- Two side-by-side plots: 300 × 350 pixels each
- Control area: 100 pixels below

Instructional Rationale: Step-through helps students see the one-to-one correspondence between time and frequency representations.

Implementation: p5.js
</details>

Start with the sine button and confirm that there is one spectral line. Then switch to square and triangle and compare how quickly their harmonics shrink.

#### Diagram: Hear and See One Sine Wave

**Call your shot.** Before pressing **Start**, point to where the spike will land at 440 Hz. Then double the frequency. What moves? Now halve the amplitude. What moves this time? Keep your volume low.

<div class="microsim-frame">
<iframe src="https://dmccreary.github.io/signal-processing/sims/fft-basic/main.html" title="Hear and See One Sine Wave" width="100%" height="522px" scrolling="no" allow="microphone; autoplay"></iframe>
</div>

<a id="complex-numbers-your-new-best-friend"></a>

## 8.5 Complex Numbers: Your New Best Friend

At a single frequency, every voltage and current in a linear circuit needs two numbers: a magnitude and a phase. A complex number holds both in one object, and that is why it makes AC analysis easier.

!!! mascot-definition "Sparky’s Definition — Complex Number"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A complex number has the form \(z = a + jb\), where \(a\) is the **real part**, \(b\) is the **imaginary part** and \(j = \sqrt{-1}\). Engineers write \(j\) because \(i\) stands for current.

The real part is written \(\text{Re}(z)\) and the imaginary part \(\text{Im}(z)\). Both \(a\) and \(b\) are ordinary real numbers. The word "imaginary" is historical: the quantity it describes in a circuit, a part shifted by a quarter cycle, is completely measurable.

Picture \(z\) as a point, or an arrow from the origin, on the **complex plane**. The horizontal axis holds the real part and the vertical axis the imaginary part.

Multiplying by \(j\) rotates the arrow 90° counterclockwise without changing its length. Doing it twice turns the arrow around, which is the meaning of \(j^2 = -1\).

| Power | Value | Rotation from the positive real axis |
|-------|-------|--------------------------------------|
| \(j^0\) | 1 | 0° |
| \(j^1\) | \(j\) | 90° |
| \(j^2\) | −1 | 180° |
| \(j^3\) | \(-j\) | 270° |

It follows that \(1/j = -j\). The **conjugate** of \(z = a + jb\) is \(z^* = a - jb\), its mirror image across the real axis. A number times its conjugate is purely real:

\[z z^* = a^2 + b^2\]

That fact lets you divide in rectangular form:

\[\frac{10 + j5}{1 + j2} = \frac{(10 + j5)(1 - j2)}{1^2 + 2^2} = \frac{20 - j15}{5} = 4 - j3\]

**Why complex numbers help with AC circuits:**

- A sinusoid of known frequency can be represented by a complex number called a **phasor**.
- Adding sinusoids of the same frequency becomes adding complex numbers.
- Differentiation and integration become multiplication and division.
- The series, parallel and divider rules from DC analysis still apply when you use complex impedances.

### Worked Example: Adding Two Sinusoids

Two sources in series, with the same polarity reference, produce \(v_1 = 3\cos(\omega t)\) V and \(v_2 = 4\cos(\omega t + 90°)\) V. Find the total.

Represent each by its peak amplitude and phase. The first is the real number 3, and the second is \(j4\). Add them:

\[V = 3 + j4\]

The arrow has length \(\sqrt{3^2 + 4^2} = 5\) and angle 53.13°, so

\[v_1 + v_2 = 5\cos(\omega t + 53.13°)\text{ V}\]

The peak is 5 V, not 7 V, because the two sources do not peak at the same time. Check \(t = 0\): the parts give \(3 + 0 = 3\) V, and \(5\cos 53.13° = 3\) V.

### Rectangular Form

**Rectangular form**, also called Cartesian form, writes a complex number as its horizontal and vertical coordinates:

\[z = a + jb\]

It is the convenient form for addition and subtraction, because real parts combine with real parts and imaginary parts with imaginary parts. It also shows the two components directly. In an impedance, for example, the real part is resistance and the imaginary part is reactance.

| Operation | Result |
|-----------|--------|
| Addition | \((a_1 + a_2) + j(b_1 + b_2)\) |
| Subtraction | \((a_1 - a_2) + j(b_1 - b_2)\) |
| Multiplication | \((a_1 a_2 - b_1 b_2) + j(a_1 b_2 + a_2 b_1)\) |

For example, \((-3 + j4) + (5 - j1) = 2 + j3\). On the complex plane, this is placing the two arrows tip to tail.

### Polar Form

!!! mascot-definition "Sparky’s Definition — Polar Form"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Polar form describes a complex number by its magnitude \(r\) and its angle \(\theta\) from the positive real axis, written \(r\angle\theta\).

\[z = r\angle\theta = r(\cos\theta + j\sin\theta)\]

The magnitude, also written \(|z|\), is the length of the arrow. The angle, or argument, is measured counterclockwise for positive values and clockwise for negative values. A right triangle connects the two forms:

```text
        Im
         |                * z = a + jb
         |              / |
         |       r    /   |
         |          /     | b = r sin(theta)
         |        /       |
         |      / theta   |
  -------+----/-----------+------ Re
         0    a = r cos(theta)
```

| From | To | Formulas |
|------|----|----------|
| Rectangular | Polar | \(r = \sqrt{a^2+b^2}\), \(\theta = \tan^{-1}(b/a)\), then check the quadrant |
| Polar | Rectangular | \(a = r\cos\theta\), \(b = r\sin\theta\) |

!!! mascot-warning "Check the Quadrant"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    The inverse tangent only returns angles between −90° and +90°. When \(a\) is negative, add or subtract 180°. For \(-3 + j4\), a calculator gives −53.13°, but the point is in the second quadrant, so the angle is 126.87°. A two-argument function such as `atan2(b, a)` does this for you.

Multiplication and division are easy in polar form. Magnitudes multiply or divide, and angles add or subtract:

\[(r_1\angle\theta_1)(r_2\angle\theta_2) = r_1 r_2 \angle(\theta_1 + \theta_2)\]

\[\frac{r_1\angle\theta_1}{r_2\angle\theta_2} = \frac{r_1}{r_2}\angle(\theta_1 - \theta_2) \qquad (r_2 \ne 0)\]

So multiplying by a complex number means "scale by this much and rotate by this angle." That is precisely what a linear circuit does to a sinusoid.

### Worked Example: Scaling and Shifting a Signal

A circuit at one frequency multiplies its input by \(0.5\angle{-75°}\). The input is \(v_{in} = 8\cos(\omega t + 30°)\) V, written \(8\angle 30°\) using its peak value. The output is

\[V_{out} = (0.5 \times 8)\angle(30° - 75°) = 4\angle{-45°}\text{ V}\]

In rectangular form:

\[V_{out} = 4\cos(-45°) + j4\sin(-45°) = 2.83 - j2.83\text{ V}\]

So \(v_{out} = 4\cos(\omega t - 45°)\) V: half as large, and lagging the input by 75°.

A polar magnitude may be a peak or an RMS value. Either works if you use one convention throughout and state it.

!!! mascot-tip "Choosing the Right Form"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Use rectangular form to add and subtract, and polar form to multiply and divide. Sketch the point first, so you can see whether your converted angle is reasonable.

#### Diagram: Complex Number Visualizer

<div class="microsim-frame">
<iframe src="/circuits/sims/complex-number-viz/main.html" width="100%" height="562px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Complex Number Visualizer</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: calculate

Learning Objective: Students will calculate complex number conversions between rectangular and polar forms using the complex plane visualization.

Visual elements:

- Complex plane with real (x) and imaginary (y) axes
- Point representing complex number z
- Vector from origin to point showing magnitude
- Angle arc showing θ
- Projections onto real and imaginary axes
- Both rectangular and polar forms displayed

Interactive controls:

- Mode toggle: "Enter rectangular" vs "Enter polar"
- Rectangular mode: Sliders for a (-5 to 5) and b (-5 to 5)
- Polar mode: Sliders for r (0 to 7) and θ (-180° to 180°)
- Button: Generate random number (quiz mode)
- Display: Both forms shown with live updates

Conversion formulas shown:

- r = √(a² + b²) with calculation
- θ = tan⁻¹(b/a) with quadrant adjustment
- a = r cos(θ) with calculation
- b = r sin(θ) with calculation

Visual feedback:

- Dotted lines showing projections
- Color coding: real part (blue), imaginary part (green)
- Magnitude shown as red vector

Default parameters:

- z = 3 + j4 (classic 3-4-5 triangle)
- Shows r = 5, θ = 53.13°

Canvas layout:

- Complex plane: 400 × 400 pixels
- Control/display panel: 200 × 400 pixels (side)
- Control area: 100 pixels below

Implementation: p5.js
</details>

Predict the angle of \(-3 - j4\), then set the sliders to check it.

### Euler's Formula: The Bridge Between Worlds

Polar form looks like trigonometry. Euler's formula turns it into an exponential, which is far easier to differentiate.

!!! mascot-definition "Sparky’s Definition — Euler's Formula"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Euler's formula states that, for a real angle \(\theta\) in radians, a complex exponential is a point on the unit circle: \(e^{j\theta} = \cos\theta + j\sin\theta\).

<div class="chapter-equation" markdown>

\[e^{j\theta} = \cos\theta + j\sin\theta\]

</div>

Because \(\cos^2\theta + \sin^2\theta = 1\), the magnitude of \(e^{j\theta}\) is always 1. Changing \(\theta\) only rotates it. Multiplying by \(r\) sets the length, which gives the **exponential form**:

\[z = re^{j\theta}\]

The product and quotient rules for polar form are now just the rules of exponents, because \(e^{j\theta_1}e^{j\theta_2} = e^{j(\theta_1+\theta_2)}\).

| \(\theta\) | \(\cos\theta\) | \(\sin\theta\) | \(e^{j\theta}\) |
|------------|----------------|----------------|-----------------|
| 0° | 1 | 0 | 1 |
| 30° | 0.866 | 0.5 | \(0.866 + j0.5\) |
| 90° | 0 | 1 | \(j\) |
| 180° | −1 | 0 | −1 |
| 270° | 0 | −1 | \(-j\) |

Now let the angle grow with time, \(\theta = \omega t\). The point \(e^{j\omega t}\) circles the origin \(f\) times per second. Its horizontal shadow traces a cosine and its vertical shadow a sine. A real sinusoid is therefore the real part of a rotating complex exponential:

\[v(t) = V_m\cos(\omega t + \phi) = \text{Re}\{V_m e^{j\phi}\,e^{j\omega t}\}\]

The factor \(V_m e^{j\phi}\) does not move. It is the **phasor**, and it carries the amplitude and phase. The factor \(e^{j\omega t}\) is common to every signal at that frequency, so you can set it aside while solving and restore it at the end.

!!! mascot-thinking "Key Reasoning: Derivatives Become Multiplication"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[\frac{d}{dt}e^{j\omega t} = j\omega\,e^{j\omega t}\]

    Differentiating multiplies the phasor by \(j\omega\): the amplitude is scaled by \(\omega\) and the phase advances 90°.

### Worked Example: Capacitor Current

An ideal 1 μF capacitor has \(v(t) = 5\cos(1000t)\) V across it, with current defined as entering the positive terminal. Since \(i = C\,dv/dt\), the current phasor is

\[I = j\omega C V = j(1000)(1\times 10^{-6})(5) = j5\text{ mA}\]

Therefore \(i(t) = 5\cos(1000t + 90°)\) mA. The capacitor current leads its voltage by 90°. Direct differentiation gives the same result, \(-5\sin(1000t)\) mA.

Setting \(\theta = \pi\) gives **Euler's identity**, which links five fundamental constants:

\[e^{j\pi} + 1 = 0\]

| Form | Expression | Best for |
|------|------------|----------|
| Rectangular | \(a + jb\) | Addition, subtraction |
| Polar | \(r\angle\theta\) | Multiplication, division |
| Exponential | \(re^{j\theta}\) | Calculus, phasor analysis |

#### Diagram: Euler's Formula on the Unit Circle

<div class="microsim-frame">
<iframe src="/circuits/sims/euler-circle/main.html" width="100%" height="532px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Euler's Formula on the Unit Circle</summary>
Type: microsim

Bloom Level: Understand (L2)
Bloom Verb: explain

Learning Objective: Students will explain how Euler's formula relates rotating phasors to sinusoidal projections by observing the unit circle animation.

Visual elements:

- Unit circle on complex plane
- Rotating phasor e^(jωt) as animated vector
- Projection onto real axis: cos(ωt)
- Projection onto imaginary axis: sin(ωt)
- Side plots showing cos and sin waveforms being traced
- Current angle θ displayed

Step-through or animation mode:

- Step through key angles: 0°, 30°, 45°, 60°, 90°, 180°, 270°, 360°
- Or continuous rotation at adjustable speed

Interactive controls:

- Button: Step / Animate
- Slider: Rotation speed (when animating)
- Button: Reset to 0°
- Toggle: Show/hide projection waveforms
- Display: e^(jθ) = cos(θ) + j·sin(θ) with values

Visual annotations:

- "Real part = cos(θ)" on horizontal projection
- "Imaginary part = sin(θ)" on vertical projection
- Formula: e^(jθ) = cos(θ) + j sin(θ)

Default parameters:

- Step mode starting at θ = 0°
- Unit magnitude (r = 1)

Canvas layout:

- Unit circle: 350 × 350 pixels
- Side waveform plots: 250 × 175 pixels (stacked)
- Control area: 100 pixels below

Instructional Rationale: Step-through reveals the fundamental connection between rotating vectors and sinusoidal waveforms.

Implementation: p5.js
</details>

Step through the angles and predict the signs of the real and imaginary parts in each quadrant before the point arrives there.

<a id="signal-amplitude-beyond-peak-values"></a>

## 8.6 Signal Amplitude: Beyond Peak Values

**Signal amplitude** is the maximum displacement of a periodic signal from its zero or DC reference level. For a sinusoid it equals \(V_m\). It is not the peak-to-peak value and not the RMS value, so always say which one you mean. A sine that swings from 1 V to 11 V has a DC level of 6 V, an amplitude of 5 V, a peak-to-peak value of 10 V and an AC RMS value of 3.54 V, while its largest instantaneous value is 11 V. Amplitude limits matter in practice: a signal that tries to exceed what an amplifier or power supply allows is clipped flat, which adds new frequencies.

Two waveforms can share an amplitude but differ in shape. Two ratios describe that shape.

### Crest Factor

**Crest factor** (or peak factor) is the ratio of the peak absolute value to the RMS value:

\[CF = \frac{V_{peak}}{V_{rms}}\]

For a sinusoid centered on zero, \(CF = \sqrt{2} \approx 1.414\).

| Waveform | Crest factor |
|----------|--------------|
| DC | 1.00 |
| Square wave (symmetric) | 1.00 |
| Sine wave | 1.414 |
| Triangle wave | 1.732 |
| Pulse, 0 V to peak, 10% duty | 3.16 |

A high crest factor means tall, brief peaks. An amplifier that must deliver a 10 V RMS signal with a crest factor of 4 needs to reach 40 V without clipping, although the heating it causes corresponds to only 10 V. Components must survive the peak voltage, and supplies need headroom for it.

### Form Factor

**Form factor** is the ratio of the RMS value to the average of the rectified (absolute) value:

\[FF = \frac{V_{rms}}{V_{avg}}\]

For a sinusoid, \(FF = \pi/(2\sqrt{2}) \approx 1.111\).

| Waveform (symmetric about zero) | Form factor |
|---------------------------------|-------------|
| Square wave | 1.000 |
| Sine wave | 1.111 |
| Triangle wave | 1.155 |
| Sawtooth wave | 1.155 |

Form factor explains a common measurement error. An inexpensive **average-responding** meter measures the rectified average and multiplies by 1.111 to display "RMS". That is right only for sine waves. For a ±10 V square wave it shows 11.1 V when the true value is 10 V. For a triangle wave with a 10 V peak it shows 5.55 V when the true value is 5.77 V. A true-RMS meter avoids this error, within its frequency and crest-factor limits.

<a id="voltage-gain-and-current-gain"></a>

## 8.7 Voltage Gain and Current Gain

**Gain** compares a circuit's output signal with its input signal. It has no unit, because it is a ratio of like quantities.

!!! mascot-definition "Sparky’s Definition — Voltage Gain"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Voltage gain is the ratio of output voltage to input voltage, \(A_V = V_{out}/V_{in}\), with both measured the same way (peak or RMS).

A magnitude above 1 is amplification, exactly 1 is unity gain (a buffer) and below 1 is attenuation. A negative sign means inversion: with a sinusoid, the output is 180° out of phase with the input. Gain generally depends on frequency and on the load connected to the output.

Because gains can span huge ranges, they are often stated in **decibels** (dB):

\[A_V(\text{dB}) = 20\log_{10}|A_V|\]

| Voltage gain magnitude | Decibels |
|------------------------|----------|
| 1000 | 60 dB |
| 100 | 40 dB |
| 10 | 20 dB |
| 2 | 6.02 dB |
| 1 | 0 dB |
| 0.5 | −6.02 dB |
| 0.1 | −20 dB |
| 0.01 | −40 dB |

### Worked Example: Amplifier Stages

An inverting amplifier turns a 50 mV peak sine into a 2 V peak sine. Its gain and magnitude in decibels are

\[A_V = -\frac{2\text{ V}}{0.050\text{ V}} = -40 \qquad 20\log_{10}(40) = 32.0\text{ dB}\]

Decibels turn a chain of multiplications into additions. Stages of +20 dB, −6 dB and +30 dB, with each gain measured while connected to the next stage, give 44 dB in total:

\[|A_V| = 10^{44/20} = 158\]

A passive example is the unloaded voltage divider. With 9 kΩ on top and 1 kΩ to ground, \(A_V = 1/10\), or −20 dB. A real amplifier also cannot swing beyond what its supply allows, so a large input clips instead of following the gain formula.

!!! mascot-definition "Sparky’s Definition — Current Gain"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    Current gain is the ratio of output current to input current, \(A_I = I_{out}/I_{in}\), for stated reference directions.

\[A_I(\text{dB}) = 20\log_{10}|A_I|\]

A circuit can have little voltage gain and still be very useful because it has a large current gain. A voltage follower has \(A_V\) close to 1, but it draws a tiny input current while driving a heavy load. A transistor amplifier stage that turns a 20 μA base signal current into a 2 mA collector signal current has \(A_I = 100\), or 40 dB. The extra power comes from the DC supply, not from the input signal.

**Power gain** is \(A_P = P_{out}/P_{in}\). When the input and load are resistive, \(A_P = |A_V|\,|A_I|\), and

\[A_P(\text{dB}) = 10\log_{10}A_P\]

### Worked Example: Voltage, Current and Power Gain

An amplifier has a 10 kΩ resistive input and drives a 100 Ω resistive load. The input is 10 mV RMS and the output is 1 V RMS. The currents follow from Ohm's law:

\[I_{in} = \frac{10\text{ mV}}{10\text{ k}\Omega} = 1\,\mu\text{A} \qquad I_{out} = \frac{1\text{ V}}{100\,\Omega} = 10\text{ mA}\]

The three gains are

\[A_V = 100 \qquad A_I = 10{,}000 \qquad A_P = 1{,}000{,}000\]

The voltage gain is 40 dB, the current gain 80 dB and the power gain 60 dB. Check the power directly: 10 mW out divided by 10 nW in is one million. Voltage-gain decibels equal power-gain decibels only when the input and load resistances are equal.

#### Diagram: Gain and Decibel Converter

<div class="microsim-frame">
<iframe src="/circuits/sims/gain-db-converter/main.html" width="100%" height="512px" scrolling="no"></iframe>
</div>

<details markdown="1">
<summary>Gain and Decibel Converter</summary>
Type: microsim

Bloom Level: Apply (L3)
Bloom Verb: calculate

Learning Objective: Students will calculate conversions between linear gain and decibel notation for voltage and power gains.

Visual elements:

- Input signal representation (fixed amplitude)
- Output signal representation (scaled by gain)
- Visual comparison of input vs output amplitudes
- Logarithmic scale showing dB relationship
- Bidirectional conversion display

Interactive controls:

- Toggle: Enter as "Linear gain" or "Decibels"
- Slider: Gain value (0.001 to 1000, logarithmic)
- Toggle: Voltage gain or Power gain mode
- Display: Both linear and dB values

Calculations shown:

- Voltage: dB = 20 log₁₀(A_V)
- Power: dB = 10 log₁₀(A_P)
- Inverse formulas for conversion

Quick reference displayed:

- ×2 = +6 dB (voltage), +3 dB (power)
- ×10 = +20 dB (voltage), +10 dB (power)
- ×0.5 = -6 dB (voltage), -3 dB (power)

Default parameters:

- Voltage gain mode
- A_V = 10 (20 dB)

Canvas layout:

- Signal visualization: 300 × 200 pixels
- Conversion display: 300 × 200 pixels
- Control area: 100 pixels below

Implementation: p5.js
</details>

Predict the decibel value for a voltage gain of 0.5 and for a power gain of 0.5, then compare them.

<a id="worked-example-characterizing-an-ac-signal"></a>

## 8.8 Worked Example: Characterizing an AC Signal

**Problem:** A voltage, measured relative to ground, is

\[v(t) = 3 + 5\sin(2\pi \cdot 60t + 30°)\text{ V}\]

Find the DC component, AC amplitude, frequency, period, total RMS value, extreme values and crest factor.

**Solution:**

The constant term is the DC component, \(V_{DC} = 3\) V, and the sine coefficient is the AC peak amplitude, \(V_m = 5\) V. The argument contains \(2\pi \cdot 60t\), so

\[f = 60\text{ Hz} \qquad T = \frac{1}{60\text{ Hz}} = 16.67\text{ ms}\]

The RMS value of the AC component alone is

\[V_{AC,rms} = \frac{5}{\sqrt{2}} = 3.54\text{ V}\]

The total RMS value combines DC and AC by squares:

\[
\begin{aligned}
V_{rms} &= \sqrt{V_{DC}^2 + V_{AC,rms}^2} \\
&= \sqrt{9 + 12.5} \\
&= 4.64\text{ V}
\end{aligned}
\]

The voltage ranges between

\[V_{max} = 3 + 5 = 8\text{ V} \qquad V_{min} = 3 - 5 = -2\text{ V}\]

The crest factor uses the largest absolute value:

\[CF = \frac{8}{4.637} = 1.73\]

This is higher than the 1.414 of a centered sinusoid, because the DC offset raises the peak by more, proportionally, than it raises the RMS value.

<a id="complex-number-operations-practice"></a>

## 8.9 Complex Number Operations: Practice

**Example 1: Addition (rectangular form)**

\[(3 + j4) + (2 - j5) = 5 - j1\]

**Example 2: Multiplication (polar form)**

\[(5\angle 53.13°)(3\angle{-30°}) = 15\angle 23.13°\]

**Example 3: Division (polar form)**

\[\frac{10\angle 60°}{2\angle 15°} = 5\angle 45°\]

**Example 4: Convert and multiply**

Multiply \(z_1 = 3 + j4\) and \(z_2 = 1 + j1\). In polar form, \(z_1 = 5\angle 53.13°\) and \(z_2 = \sqrt{2}\angle 45°\), so

\[z_1 z_2 = 5\sqrt{2}\angle 98.13° = 7.07\angle 98.13°\]

Converting back gives \(-1 + j7\). Direct multiplication agrees:

\[(3 + j4)(1 + j1) = 3 + j3 + j4 + j^2 4 = -1 + j7\]

<a id="self-check-questions"></a>

## 8.10 Self-Check Questions

??? question "1. A sinusoidal voltage has a peak value of 170 V and a frequency of 60 Hz. Write its time-domain expression (assuming zero phase) and calculate its RMS value."
    Time-domain expression:

    \[v(t) = 170\sin(2\pi \cdot 60t) = 170\sin(377t)\text{ V}\]

    RMS value:

    \[V_{rms} = \frac{V_m}{\sqrt{2}} = \frac{170}{\sqrt{2}} = 120.2\text{ V}\]

    This matches the standard US outlet: 120 V RMS with a peak near 170 V at 60 Hz.

??? question "2. Convert z = 5 - j12 to polar form."
    Magnitude:

    \[r = \sqrt{5^2 + (-12)^2} = \sqrt{169} = 13\]

    The point is in the fourth quadrant, so the inverse tangent gives the angle directly:

    \[\theta = \tan^{-1}\left(\frac{-12}{5}\right) = -67.38°\]

    Therefore \(z = 13\angle{-67.38°}\), or \(13e^{-j67.38°}\) in exponential form.

??? question "3. Two voltage sources are v₁(t) = 10sin(ωt) and v₂(t) = 10sin(ωt + 90°). What is the phase relationship between them?"
    Signal \(v_2\) has a phase of +90° relative to \(v_1\), so **\(v_2\) leads \(v_1\) by 90°**. Equivalently, \(v_1\) lags \(v_2\) by 90°.

    \(v_2\) reaches its peak a quarter period before \(v_1\) does. When \(v_1\) crosses zero going positive, \(v_2\) is at its positive peak, because \(10\sin(\omega t + 90°) = 10\cos(\omega t)\).

??? question "4. An amplifier has a voltage gain of 40 dB. What is the linear voltage gain? If the input is 10 mV RMS, what is the output?"
    Convert decibels to a linear magnitude:

    \[|A_V| = 10^{40/20} = 100\]

    The output is

    \[V_{out} = 100 \times 10\text{ mV} = 1\text{ V RMS}\]

<a id="summary"></a>

## 8.11 Recap

1. **AC reverses periodically.** It dominates power systems because transformers change its voltage easily.
2. **A sinusoid** is described by amplitude, frequency and phase.
3. **RMS** gives the heating value, \(V_m/\sqrt{2}\) for a centered sinusoid.
4. **Signals** may be periodic or aperiodic, and can be viewed in the time or frequency domain.
5. **DC and AC components** are the average and the variation around it.
6. **Complex numbers** use rectangular form for addition and polar form for multiplication.
7. **Euler's formula**, \(e^{j\theta} = \cos\theta + j\sin\theta\), leads to phasors.
8. **Gain** is an output-to-input ratio. Voltage and current gain use 20 log in decibels, and power gain uses 10 log.

Next, [Chapter 9](../09-phasors-complex-impedance/index.md) turns sinusoids into phasors and applies complex impedance, so that AC circuits can be solved much like DC circuits.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (18)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Alternating Current | 6 |
| Sinusoidal Waveform | 407 |
| Complex Numbers | 1,059 |
| Rectangular Form | 1 |
| Polar Form | 268 |
| Euler's Formula | 268 |
| Signal | 84 |
| Periodic Signal | 52 |
| Aperiodic Signal | 1 |
| Time Domain | 1 |
| Frequency Domain | 1 |
| DC Component | 2 |
| AC Component | 2 |
| Signal Amplitude | 1 |
| Crest Factor | 1 |
| Form Factor | 1 |
| Voltage Gain | 50 |
| Current Gain | 50 |

</details>

</div>
