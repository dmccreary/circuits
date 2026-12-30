---
title: Chapter 11 — Frequency Response and Bode Plots
description: Transfer functions, Bode plots, cutoff frequency, and filter types
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 11 — Frequency Response and Bode Plots

<div data-tts-summary="true" markdown>

Why does the same resistor and capacitor pass a 100 Hz tone almost untouched but shrink a 100 kHz tone to under 2% of its size? You can predict both results from one equation, the transfer function, and draw the whole story on a Bode plot.

**Learning goals**

- Derive the transfer function of an RC or RLC circuit and evaluate its gain and phase at any frequency.
- Sketch straight-line Bode magnitude and phase plots from poles and zeros, and state how accurate they are.
- Find cutoff frequency, bandwidth, quality factor and roll-off rate, and use them to choose and design low-pass, high-pass, band-pass and band-reject filters.

</div>

**Prerequisites** — [Chapter 5](../05-passive-components/index.md): capacitors, inductors and time constants; [Chapter 9](../09-phasors-complex-impedance/index.md): complex impedance and phasor voltage dividers; [Chapter 10](../10-ac-power-analysis/index.md): average power and RMS values.

## 11.1 Introduction: How Circuits Hear the World

Different musical instruments sound different even when playing the same note. A piano, a violin and a synthesizer all playing middle C share the same fundamental frequency, but they sound different partly because of their harmonic content, the mix of frequencies above that fundamental.

Circuits also treat some frequencies differently from others. Some circuits keep low frequencies and attenuate high ones (a treble cut). Others pass high frequencies while blocking low ones (a rumble filter). Knowing how a circuit responds at each frequency is the key to designing audio equalizers, radio receivers and noise filters.

**Frequency response analysis** asks: "What does this circuit do to *all* frequencies?" The answer comes as curves called **Bode plots**, named after Hendrik Bode, a Bell Labs engineer who developed these techniques in the 1930s for telephone network analysis.

!!! mascot-definition "Sparky’s Definition — Frequency Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    The frequency response of a linear circuit is the description of how the amplitude ratio and the phase difference between its sinusoidal output and sinusoidal input vary with the input frequency, measured after start-up transients have died away.

The definition rests on one property of linear circuits. When a sinusoidal input at frequency \(f\) (in hertz) drives a linear circuit, the steady-state output is a sinusoid at the *same* frequency. Only the amplitude and phase can change. A nonlinear element, such as a diode or a clipping amplifier, creates new frequencies, so a single gain and phase per frequency no longer describes it.

That means two numbers per frequency tell the whole story:

- the **gain**, output amplitude divided by input amplitude, with no units when both are voltages
- the **phase shift**, the angle by which the output leads (positive) or lags (negative) the input

Both amplitudes must be measured the same way, peak with peak or RMS with RMS.

### A Worked Example: One Circuit, Five Frequencies

Take a series resistor \(R = 1\ \mathrm{k\Omega}\) followed by a capacitor \(C = 100\ \mathrm{nF}\) to ground, with the output across the capacitor and no load attached. Drive it with a sine wave of 5 V peak. Section 11.2 derives the gain and phase formulas; here is what they predict.

| Input frequency | Gain | Gain in dB | Phase | Output amplitude (peak) |
|---|---|---|---|---|
| 100 Hz | 0.998 | \(-0.02\) | \(-3.6°\) | 4.99 V |
| 1 kHz | 0.847 | \(-1.4\) | \(-32°\) | 4.23 V |
| 1.59 kHz | 0.707 | \(-3.0\) | \(-45°\) | 3.54 V |
| 10 kHz | 0.157 | \(-16\) | \(-81°\) | 0.79 V |
| 100 kHz | 0.016 | \(-36\) | \(-89°\) | 0.080 V |

The pattern has a physical explanation. The capacitor's reactance, \(1/(2\pi fC)\), is about \(16\ \mathrm{k\Omega}\) at 100 Hz, much larger than \(R\), so nearly all the input voltage appears across the capacitor. At 100 kHz the reactance is about \(16\ \Omega\), and the resistor takes almost all of it.

**Try it on the bench.** Connect a function generator to the input, put one oscilloscope channel on the input and the other on the output, and step through the five frequencies. Predict each output amplitude first. Read the time shift between the two zero crossings, \(\Delta t\), and convert it to phase magnitude with \(360° \times f \times \Delta t\). Expect differences of a few percent from component tolerances, and remember that the probe adds a little capacitance.

## 11.2 Transfer Function

!!! mascot-definition "Sparky’s Definition — Transfer Function"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The transfer function of a linear circuit is the ratio of the output phasor to the input phasor, written as a function of angular frequency \(\omega = 2\pi f\) (in rad/s):

    \[H(j\omega) = \frac{\mathbf{V}_{out}(j\omega)}{\mathbf{V}_{in}(j\omega)}\]

Because \(H(j\omega)\) is a complex number, it has both a magnitude and an angle:

<div class="chapter-block" markdown>

\[H(j\omega) = \lvert H(j\omega)\rvert \,\angle\,\phi(\omega)\]

</div>

where:

- \(\lvert H(j\omega)\rvert\) is the **magnitude response** (gain or attenuation at each frequency)
- \(\phi(\omega) = \angle H(j\omega)\) is the **phase response** (phase shift introduced by the circuit)

**How to find the transfer function:**

1. Replace each component with its impedance: \(Z_R = R\), \(Z_C = 1/(j\omega C)\), \(Z_L = j\omega L\).
2. Use a voltage divider, or mesh or node analysis, to write \(\mathbf{V}_{out}\) in terms of \(\mathbf{V}_{in}\).
3. Simplify until the \(j\omega\) terms appear in factors of the form \(1 + j\omega/\omega_0\), where each \(\omega_0\) is a characteristic angular frequency.

**Example — RC low-pass filter.** For a series resistor \(R\) followed by a shunt capacitor \(C\), with the output taken across the capacitor, the divider gives:

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{Z_C}{Z_R + Z_C} = \frac{\dfrac{1}{j\omega C}}{R + \dfrac{1}{j\omega C}} = \frac{1}{1 + j\omega RC}\]

</div>

The denominator is the complex number \(1 + j\omega RC\). Its length gives the gain and its angle gives the phase, with a minus sign because it sits below the line:

\[\lvert H\rvert = \frac{1}{\sqrt{1 + (\omega RC)^2}} \qquad \phi = -\arctan(\omega RC)\]

**Properties of the transfer function:**

| Property | How to find it |
|---|---|
| Magnitude | \(\lvert H\rvert = \sqrt{(\mathrm{Re}\{H\})^2 + (\mathrm{Im}\{H\})^2}\) |
| Phase | angle of the point \((\mathrm{Re}\{H\}, \mathrm{Im}\{H\})\); \(\arctan(\mathrm{Im}\{H\}/\mathrm{Re}\{H\})\) when \(\mathrm{Re}\{H\}>0\) |
| DC gain | let \(\omega \to 0\) (capacitors open, inductors short) |
| High-frequency gain | let \(\omega \to \infty\) (ideal capacitors short, ideal inductors open) |

The last two rows give a quick check on any derivation. Redraw the circuit with each reactive part replaced by an open or a short, find the resulting divider, and compare it with the limits of your formula.

### Worked Example: A Load Changes the Transfer Function

Keep \(R = 1\ \mathrm{k\Omega}\) and \(C = 100\ \mathrm{nF}\), and connect a load \(R_L = 9\ \mathrm{k\Omega}\) across the capacitor.

**Predict the limits.** At DC the capacitor is open, leaving a resistive divider with gain \(R_L/(R + R_L) = 0.9\). At very high frequency the capacitor is a short, so the gain is 0.

**Derive.** The resistance seen by the capacitor, with the source replaced by a short, is \(R \parallel R_L = 900\ \Omega\). The divider algebra gives:

\[H(j\omega) = \frac{0.9}{1 + j\omega\,(900\ \Omega)(100\ \mathrm{nF})}\]

**Evaluate.** The characteristic frequency is now

\[f_c = \frac{1}{2\pi \times 900 \times 100\times10^{-9}} = 1.77\ \mathrm{kHz}\]

instead of 1.59 kHz. At 10 kHz:

\[\lvert H\rvert = \frac{0.9}{\sqrt{1 + (10/1.77)^2}} = 0.157\]

**Check.** The load lowers the low-frequency gain from 1 to 0.9 (\(-0.92\) dB) and raises the corner, yet barely changes the gain far above it, where the capacitor's small reactance dominates. A transfer function therefore belongs to a circuit *together with* its source and load. Two filter stages connected directly load each other, so their transfer functions multiply only when a buffer separates them or the second stage draws negligible current.

## 11.3 Magnitude and Phase Response

### Magnitude Response

The **magnitude response** is \(\lvert H(j\omega)\rvert\) plotted or tabulated against frequency: the factor by which the circuit scales a sinusoid's amplitude. A value above 1 is gain; below 1 is attenuation. A passive RC filter never exceeds 1, but a resonant RLC circuit can raise a capacitor or inductor voltage above the input. It is often expressed in **decibels (dB)**:

<div class="chapter-block chapter-equation" markdown>

\[\lvert H(j\omega)\rvert_{\mathrm{dB}} = 20\log_{10}\lvert H(j\omega)\rvert\]

</div>

The decibel scale is used because:

1. It compresses large ranges into manageable numbers.
2. The dB gains of cascaded stages add (when the stages do not load each other).
3. The half-power point falls at a convenient \(-3\) dB.

| Voltage gain \(\lvert H\rvert\) | dB value | Interpretation |
|---|---|---|
| \(100\) | \(+40\) dB | 100× gain |
| \(10\) | \(+20\) dB | 10× gain |
| \(1\) | \(0\) dB | Output amplitude equals input |
| \(0.707\) | \(-3\) dB | Half power |
| \(0.5\) | \(-6\) dB | Half voltage |
| \(0.1\) | \(-20\) dB | 10× attenuation |
| \(0.01\) | \(-40\) dB | 100× attenuation |

For example, a buffered gain of \(-6\) dB followed by a gain of \(+20\) dB totals \(+14\) dB, a voltage gain of \(0.5 \times 10 = 5\).

### Phase Response

The **phase response** \(\phi(\omega)\) is the output's phase angle minus the input's, as a function of frequency:

<div class="chapter-block chapter-equation" markdown>

\[\phi(\omega) = \angle H(j\omega) = \theta_{out} - \theta_{in}\]

</div>

Sign conventions:

- **Negative phase**: the output *lags* the input (a low-pass filter)
- **Positive phase**: the output *leads* the input (a high-pass filter)
- **At the cutoff frequency** of a first-order filter: \(\phi = -45°\) (low-pass) or \(+45°\) (high-pass)

A phase angle corresponds to a time shift of \(\lvert\phi\rvert/(360° f)\). In the 1 kΩ and 100 nF low-pass at 1.59 kHz, the 45° lag means the output peaks about \(79\ \mu\mathrm{s}\) after the input.

#### Diagram: Filter Frequency Response

<div class="microsim-frame">
<iframe src="/circuits/sims/filter-frequency-response/main.html" width="100%" height="525px" scrolling="no" style="border:none; border-radius:8px; overflow:hidden;"></iframe>
</div>

**Try it:** this simulation plots magnitude only. Open it with the Full page link to reach all the controls. Predict which way the curve moves when you increase \(R\), then check. Switch between Low-Pass and High-Pass and confirm that both curves pass through \(-3\) dB at the same \(f_c\).

## 11.4 Bode Plots

!!! mascot-definition "Sparky’s Definition — Bode Plot"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A Bode plot is a pair of graphs that show a frequency response against a logarithmic frequency axis: magnitude in decibels on one graph and phase in degrees on the other.

A log axis gives equal width to each tenfold change in frequency, so 10 Hz to 100 Hz gets as much room as 100 kHz to 1 MHz. A linear axis from 0 to 1 MHz would squeeze all the audio frequencies into its first 2%. Zero frequency never appears on a log axis; the far left only approaches DC.

### Bode Magnitude Plot

The **Bode magnitude plot** graphs \(20\log_{10}\lvert H\rvert\), in dB, against frequency on a log scale. Because both axes are logarithmic measures, a gain that varies as \(1/f\) becomes a straight line.

For example, take \(H = 10/(1 + j\omega/1000)\), with \(\omega\) in rad/s. The plot is flat at \(+20\) dB, bends downward at 1000 rad/s, and falls 20 dB for each tenfold increase. It therefore crosses 0 dB (unity gain) at about 10,000 rad/s.

<figure class="chapter-chart">
<div class="chapter-chart-plot"><canvas id="bode-magnitude-chart" role="img" aria-label="Bode magnitude plot of H = 10/(1 + jω/1000). The curve is flat at +20 dB at low frequencies, passes +17 dB at the corner of 1,000 rad/s, then falls 20 dB per decade, crossing 0 dB at about 10,000 rad/s and reaching −20 dB at 100,000 rad/s.">Magnitude is flat at +20 dB, +17 dB at 1,000 rad/s, 0 dB at 10,000 rad/s and −20 dB at 100,000 rad/s.</canvas></div>
<figcaption>Each decade has the same width. Above the corner, the curve falls 20 dB per decade.</figcaption>
</figure>
<script defer src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script defer src="bode-charts.js"></script>

### Bode Phase Plot

The **Bode phase plot** graphs \(\phi\) in degrees, on a linear vertical axis, against the same log frequency axis. Reading it directly below the magnitude plot shows the gain and time shift of each frequency together.

For the single corner at \(\omega_c = 1000\) rad/s above, the positive constant 10 adds no phase:

| \(\omega\) (rad/s) | 100 | 1,000 | 10,000 |
|---|---|---|---|
| Exact phase | \(-5.7°\) | \(-45°\) | \(-84.3°\) |
| Straight-line phase | \(0°\) | \(-45°\) | \(-90°\) |

Notice that the phase has already started to change a decade below the corner, where the magnitude is still flat to within 0.05 dB.

### Decades and Octaves

!!! mascot-definition "Sparky’s Definition — Decade"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A decade is a frequency interval whose upper end is 10 times its lower end. The number of decades between \(f_1\) and \(f_2\) is

    \[N_{dec} = \log_{10}\!\left(\frac{f_2}{f_1}\right)\]

A decade is a *ratio*, so 1 Hz to 10 Hz and 2 kHz to 20 kHz are each one decade, even though one spans 9 Hz and the other 18 kHz. Each decade takes the same width on a Bode plot, and halfway across one is a factor of \(\sqrt{10} \approx 3.16\), not 5.

**Worked example.** The audio band runs from 20 Hz to 20 kHz. Its ratio is 1000, so it spans \(\log_{10}1000 = 3\) decades.

Now suppose a first-order low-pass filter has its corner at 500 Hz, and you need its approximate gain at 8 kHz. The ratio is 16, so the interval is \(\log_{10}16 = 1.20\) decades. At \(-20\) dB per decade:

\[\lvert H\rvert_{\mathrm{dB}} \approx -20 \times 1.20 = -24\ \mathrm{dB}\]

That is a voltage gain of about \(500/8000 = 1/16\), as expected.

An **octave** is a 2× change in frequency, the interval between a musical note and the next note of the same name. The number of octaves is \(\log_2(f_2/f_1)\), so A at 440 Hz to A at 880 Hz is one octave. The 500 Hz to 8 kHz interval above is four octaves.

<div class="chapter-block chapter-equation" markdown>

\[1\ \mathrm{decade} \approx 3.32\ \mathrm{octaves} \qquad 1\ \mathrm{octave} \approx 0.301\ \mathrm{decades}\]

</div>

| Frequency ratio | Decades | Octaves |
|---|---|---|
| \(2\) | \(0.301\) | \(1\) |
| \(10\) | \(1\) | \(3.32\) |
| \(100\) | \(2\) | \(6.64\) |
| \(1{,}000\) | \(3\) | \(9.97\) |

Slopes can be quoted per decade or per octave (common in audio engineering):

\[-20\ \mathrm{dB/decade} \approx -6\ \mathrm{dB/octave}\]

## 11.5 Cutoff Frequency and the Half-Power Point

!!! mascot-definition "Sparky’s Definition — Cutoff Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The cutoff frequency \(f_c\) is the frequency at which the magnitude response has fallen to \(1/\sqrt{2} \approx 0.707\) of its passband maximum, 3 dB below the passband level:

    \[\lvert H(j\omega_c)\rvert = \frac{\lvert H\rvert_{\max}}{\sqrt{2}} \qquad \omega_c = 2\pi f_c\]

The cutoff is an agreed boundary, not a wall. A signal slightly beyond it still gets through, only reduced a little more than one slightly inside. Note that the reference is the passband level: the loaded filter in Section 11.2, with a passband gain of 0.9, reaches cutoff where its gain is \(0.9 \times 0.707 = 0.636\).

For a first-order RC filter, set \(\lvert H\rvert = 1/\sqrt{2}\). That requires \(1 + (\omega RC)^2 = 2\), so \(\omega_c RC = 1\).

!!! mascot-thinking "Key Formula: Cutoff Frequency"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[f_c = \frac{1}{2\pi RC} \qquad \omega_c = \frac{1}{RC}\ \text{(rad/s)}\]

    For a first-order RL filter use \(\omega_c = R/L\). In both, \(R\) is the resistance seen by the capacitor or inductor.

**Worked example.** An RL low-pass filter has a series inductor \(L = 10\ \mathrm{mH}\) and a resistor \(R = 1\ \mathrm{k\Omega}\) to ground, with the output across the resistor. Treating the inductor as ideal:

\[f_c = \frac{R}{2\pi L} = \frac{1000}{2\pi \times 0.010} = 15.9\ \mathrm{kHz}\]

With a 1 V peak input, the output is about 1 V peak well below 15.9 kHz and 0.707 V peak at 15.9 kHz. Doubling \(R\) would *raise* this cutoff, while doubling \(R\) in an RC filter would *lower* it. A real inductor's winding resistance would also pull the passband gain slightly below 1.

To measure a cutoff, set the generator well inside the passband, record the output amplitude, then change frequency until the output falls to 70.7% of it. Check the input amplitude again at the new frequency, because a generator with output resistance can sag when the filter's input impedance changes.

At the cutoff of a first-order filter:

- The magnitude is 3 dB below the passband level
- The phase is \(-45°\) (low-pass) or \(+45°\) (high-pass)
- The resistance equals the reactance of the capacitor or inductor

### Corner Frequency

A **corner frequency** is a frequency at which the straight-line Bode plot changes slope, set by a pole or zero of the transfer function. It is also called a **break frequency**. For a first-order filter it is the same number as the cutoff frequency: the name "corner" describes the shape of the graph, and "cutoff" describes the edge of the passband.

The two need not coincide in more complicated circuits. A response with corners at 100 Hz and 10 kHz has two corner frequencies, and two identical buffered low-pass stages have a corner at \(f_0\) but an overall \(-3\) dB cutoff near \(0.64 f_0\).

### Half-Power Point

!!! mascot-definition "Sparky’s Definition — Half-Power Point"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A half-power point is a frequency at which the average power delivered to a resistive output is half the power delivered at the passband maximum, for the same input amplitude.

The number 0.707 comes straight from this. The average power in a resistor is \(P = V_{rms}^2/R\), so power is proportional to voltage squared:

\[\frac{P}{P_{pass}} = \left(\frac{V_{rms}}{V_{pass}}\right)^2 = \frac{1}{2} \quad\Rightarrow\quad V_{rms} = \frac{V_{pass}}{\sqrt{2}}\]

In decibels, \(10\log_{10}(1/2) = -3.01\) dB as a power ratio, and \(20\log_{10}(1/\sqrt{2}) = -3.01\) dB as a voltage ratio. Both forms describe the same change, which is why the half-power point is also the **\(-3\) dB point**.

**Worked example.** A filter delivers 10 V RMS to a \(1\ \mathrm{k\Omega}\) load in its passband:

\[P_{pass} = \frac{10^2}{1000} = 100\ \mathrm{mW}\]

At a half-power frequency the output is 7.07 V RMS:

\[P = \frac{7.07^2}{1000} = 50\ \mathrm{mW}\]

The voltage fell by only 29%, but the power fell by 50%. Do not read "half power" as "half voltage": half voltage is \(-6\) dB and one quarter of the power.

A low-pass or high-pass filter has one half-power point. A band-pass filter has two, \(f_L\) below the center and \(f_H\) above it, and the distance between them is its **bandwidth**. The definition applies to filters of any order, although the simple formula \(1/(2\pi RC)\) does not.

## 11.6 Roll-Off Rate and Filter Order

The **roll-off rate** is the slope of the magnitude response in the stopband, well away from the corners, stated in dB/decade or dB/octave. A steeper roll-off separates wanted and unwanted frequencies more sharply. A first-order low-pass at \(-20\) dB/decade attenuates a frequency ten times its cutoff by about 20 dB, a factor of 10 in voltage.

**Filter order** \(n\) is the degree of the transfer function's denominator, that is, the number of poles. It equals the number of independent energy-storing elements (capacitors and inductors). Two capacitors directly in parallel behave as one, so they count once. For a low-pass filter with no finite zeros:

<div class="chapter-block chapter-equation" markdown>

\[\text{Roll-off} = -20n\ \mathrm{dB/decade} \approx -6n\ \mathrm{dB/octave}\]

</div>

| Filter order | Reactive elements | Roll-off (dB/decade) | Roll-off (dB/octave) | Total phase change |
|---|---|---|---|---|
| 1st | 1 | \(-20\) | \(-6\) | \(-90°\) |
| 2nd | 2 | \(-40\) | \(-12\) | \(-180°\) |
| 3rd | 3 | \(-60\) | \(-18\) | \(-270°\) |
| 4th | 4 | \(-80\) | \(-24\) | \(-360°\) |

For example, to get about 40 dB of attenuation one decade above the cutoff you need at least a second-order filter.

Higher filter order means:

- Sharper transition from passband to stopband
- More phase shift
- More components (cost and complexity)
- In some designs, overshoot or ringing in the time response

**Common design families for higher-order filters:**

| Approach | Passband | Transition | Best use |
|---|---|---|---|
| Butterworth | Maximally flat (no ripple) | Moderate | General purpose |
| Chebyshev (type I) | Equiripple | Steeper than Butterworth | Sharp cutoff needed |
| Bessel | Gently drooping | Gradual | Nearly linear phase (pulses, data) |
| Elliptic | Ripple in both passband and stopband | Steepest for a given order | Maximum selectivity |

## 11.7 Asymptotic Approximation

An **asymptotic approximation** replaces the smooth response curve with straight-line segments that the true curve approaches far below and far above each corner. It makes Bode plots fast to sketch by hand.

### Magnitude Asymptotes for a First-Order Low-Pass Filter

For \(H(j\omega) = \dfrac{1}{1 + j\omega/\omega_c}\):

**Below cutoff** (\(\omega \ll \omega_c\)):

\[\lvert H\rvert \approx 1 \quad \Rightarrow \quad 0\ \mathrm{dB}\ \text{(flat line)}\]

**Above cutoff** (\(\omega \gg \omega_c\)):

\[\lvert H\rvert \approx \frac{\omega_c}{\omega} \quad \Rightarrow \quad -20\ \mathrm{dB/decade}\]

The two asymptotes meet at \(\omega = \omega_c\). The exact curve lies below them:

| \(\omega/\omega_c\) | 0.1 | 0.5 | 1 | 2 | 10 |
|---|---|---|---|---|---|
| Error in dB (exact minus straight line) | \(-0.04\) | \(-0.97\) | \(-3.01\) | \(-0.97\) | \(-0.04\) |

For example, at \(10\,\omega_c\) the straight line predicts \(-20\) dB and the exact value is \(-20.04\) dB.

### Phase Asymptotes for a First-Order Low-Pass Filter

The phase moves from \(0°\) to \(-90°\), and the straight-line version does so across two decades centered on \(\omega_c\):

| Frequency range | Asymptote |
|---|---|
| \(\omega < 0.1\,\omega_c\) | \(\phi = 0°\) (flat) |
| \(0.1\,\omega_c < \omega < 10\,\omega_c\) | Linear slope of \(-45°\) per decade |
| \(\omega > 10\,\omega_c\) | \(\phi = -90°\) (flat) |

The exact phase at the corner is \(-45°\), and the largest error is about \(5.7°\), at one decade above and below the corner.

!!! mascot-tip "Pro Tip: Sketch First, Then Correct"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    For one real corner, the straight lines are wrong by at most 3 dB, about 1 dB an octave away, and under 0.05 dB a decade away. Sketch the lines first, then round the corner. Use the exact formula near a specification limit, and near resonant (complex) poles, where the error can be far larger.

### Step-by-Step Bode Plot Construction

1. **Factor** \(H(j\omega)\) into standard pole and zero form (see Section 11.8).
2. **Identify** the constant \(K\), any factors of \(j\omega\) at the origin, and all corner frequencies.
3. **Magnitude plot:**
    - With no factors at the origin, start at \(20\log_{10}\lvert K\rvert\) dB at low frequency. Otherwise, evaluate the low-frequency form at one convenient point and draw the starting slope through it.
    - At each **pole** corner, the slope decreases by 20 dB/decade.
    - At each **zero** corner, the slope increases by 20 dB/decade.
    - Join the segments, then round the corners.
4. **Phase plot:**
    - Start at \(0°\) (or \(\pm180°\) if \(K < 0\)), then add \(+90°\) for each zero at the origin and \(-90°\) for each pole at the origin.
    - Each left-half-plane **pole** adds a \(-90°\) transition from \(0.1\,\omega_p\) to \(10\,\omega_p\).
    - Each left-half-plane **zero** adds a \(+90°\) transition from \(0.1\,\omega_z\) to \(10\,\omega_z\).

## 11.8 Poles and Zeros

**Poles and zeros** are the values of the complex frequency \(s\) at which the transfer function \(H(s)\) grows without bound (poles) or equals zero (zeros). Setting \(s = j\omega\) gives the frequency response.

<div class="chapter-block chapter-equation" markdown>

\[H(s) = K\,\frac{(s - z_1)(s - z_2)\cdots}{(s - p_1)(s - p_2)\cdots}\]

</div>

- **Zeros** \(z_1, z_2, \ldots\) are the roots of the numerator
- **Poles** \(p_1, p_2, \ldots\) are the roots of the denominator
- **Filter order** equals the number of poles

A real pole at \(s = -\omega_p\) produces a corner at \(\omega_p\). For example, \(RC = 1\) ms gives \(H(s) = 1/(1 + 0.001s)\), with a pole at \(s = -1000\ \mathrm{s^{-1}}\) and a corner at 1000 rad/s. The gain does not become infinite at any real frequency, because the pole is not on the \(j\omega\) axis. Passive RC circuits have their poles on the negative real axis, and a stable circuit has no poles in the right half of the \(s\)-plane.

| Factor | Magnitude contribution | Phase contribution |
|---|---|---|
| Constant \(K\) | \(20\log_{10}\lvert K\rvert\) dB (flat) | \(0°\) (or \(180°\) if \(K<0\)) |
| Pole at origin \(1/(j\omega)\) | \(-20\) dB/decade at all frequencies | \(-90°\) (constant) |
| Zero at origin \(j\omega\) | \(+20\) dB/decade at all frequencies | \(+90°\) (constant) |
| Real pole \(1/(1+j\omega/\omega_p)\) | \(-20\) dB/decade above \(\omega_p\) | \(0°\) to \(-90°\) around \(\omega_p\) |
| Real zero \((1+j\omega/\omega_z)\) | \(+20\) dB/decade above \(\omega_z\) | \(0°\) to \(+90°\) around \(\omega_z\) |

**Example — RC low-pass:** \(H(j\omega) = \dfrac{1}{1 + j\omega RC}\) has one pole at \(\omega_p = 1/RC\), no finite zeros and a DC gain of 0 dB. The magnitude plot is flat, then falls at \(-20\) dB/decade above \(\omega_p\).

**Example — RC high-pass:** \(H(j\omega) = \dfrac{j\omega RC}{1 + j\omega RC}\) has one pole at \(\omega_p = 1/RC\) and one zero at the origin. The magnitude rises at \(+20\) dB/decade up to \(\omega_p\), then is flat.

!!! mascot-tip "Poles Determine Filter Order"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }
    Count poles to find the order. The final high-frequency slope is set by poles minus zeros: \(-20\) dB/decade for each excess pole.

!!! mascot-warning "Common Mistake: Confusing Poles and Zeros"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }
    A left-half-plane **pole** lowers the magnitude slope by 20 dB/decade and adds \(-90°\). A left-half-plane **zero** raises the slope by 20 dB/decade and adds \(+90°\). Poles come from the **denominator** and zeros from the **numerator**. Swapping them turns the plot upside down.

## 11.9 Filter Types

!!! mascot-definition "Sparky’s Definition — Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A filter is a circuit designed to pass signals in some frequency ranges (the passband) while attenuating signals in other ranges (the stopband).

Between the passband and stopband lies a transition region, because a real filter cannot switch abruptly from passing to blocking. Filters built only from resistors, capacitors and inductors are **passive**. They need no power supply and cannot deliver more signal power than they receive. **Active** filters add amplifiers, and [Chapter 12](../12-filters-resonance/index.md) develops both kinds. A filter separates signals only by frequency: noise at the same frequency as your signal passes right along with it.

**Worked example.** A 100 Hz sensor signal carries interference at 50 kHz. A first-order RC low-pass with \(f_c = 1\) kHz has these gains:

\[\lvert H(100\ \mathrm{Hz})\rvert = \frac{1}{\sqrt{1 + 0.1^2}} = 0.995 \qquad \lvert H(50\ \mathrm{kHz})\rvert = \frac{1}{\sqrt{1 + 50^2}} = 0.020\]

The signal loses 0.5% of its amplitude, while the interference is cut to 2% (\(-34\) dB). If the interference were at 200 Hz instead, this filter would be of little use, since the two frequencies are only one octave apart.

The four basic filter types differ in which frequencies they pass:

<figure class="chapter-chart">
<div class="chapter-chart-grid">
<div class="chapter-chart-plot"><canvas id="filter-lowpass-chart" role="img" aria-label="Low-pass response: flat at 0 dB below the cutoff frequency, then falling 20 dB per decade above it.">Low-pass: passes frequencies below the cutoff.</canvas></div>
<div class="chapter-chart-plot"><canvas id="filter-highpass-chart" role="img" aria-label="High-pass response: rising 20 dB per decade below the cutoff frequency, then flat at 0 dB above it.">High-pass: passes frequencies above the cutoff.</canvas></div>
<div class="chapter-chart-plot"><canvas id="filter-bandpass-chart" role="img" aria-label="Band-pass response: 0 dB at the center frequency, falling on both sides.">Band-pass: passes a band around the center frequency.</canvas></div>
<div class="chapter-chart-plot"><canvas id="filter-bandreject-chart" role="img" aria-label="Band-reject response: 0 dB far from the center frequency, with a deep notch at the center.">Band-reject: blocks a band around the center frequency.</canvas></div>
</div>
<figcaption>The shaded range is the passband, where the gain is within 3 dB of its maximum. The dashed line marks −3 dB. The band-reject notch continues below the bottom of the chart.</figcaption>
</figure>

### Low-Pass Filter (LPF)

!!! mascot-definition "Sparky’s Definition — Low-Pass Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A low-pass filter passes frequencies from DC up to its cutoff frequency and attenuates frequencies above it.

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{1}{1 + j\omega/\omega_c} \qquad f_c = \frac{1}{2\pi RC}\ \text{(first-order RC)}\]

</div>

- DC gain: 1 (0 dB) for the ideal, unloaded circuit
- Roll-off: \(-20\) dB/decade per order
- Phase (first order): \(0°\) at DC, \(-45°\) at \(f_c\), approaching \(-90°\)
- **Applications:** anti-aliasing before an analog-to-digital converter, subwoofer crossovers, power supply smoothing, noise reduction

In the time domain, the capacitor cannot change its voltage instantly, so fast wiggles are smoothed while slow changes follow. Section 11.10 works through a design.

### High-Pass Filter (HPF)

!!! mascot-definition "Sparky’s Definition — High-Pass Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A high-pass filter passes frequencies above its cutoff frequency and attenuates frequencies below it.

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c} \qquad f_c = \frac{1}{2\pi RC}\ \text{(first-order RC)}\]

</div>

- DC gain: 0 (\(-\infty\) dB); the series capacitor blocks DC
- Slope below cutoff: \(+20\) dB/decade per order
- Phase (first order): approaches \(+90°\) near DC, \(+45°\) at \(f_c\), approaches \(0°\) at high frequency
- **Applications:** coupling capacitors, rumble and subsonic filters, tweeter crossovers

**Worked example.** A \(1\ \mathrm{\mu F}\) coupling capacitor feeds an amplifier input modeled as \(10\ \mathrm{k\Omega}\) to ground:

\[f_c = \frac{1}{2\pi \times 10{,}000 \times 1\times10^{-6}} = 15.9\ \mathrm{Hz}\]

At 60 Hz, \(f/f_c = 3.77\):

\[\lvert H\rvert = \frac{3.77}{\sqrt{1 + 3.77^2}} = 0.967\ (-0.3\ \mathrm{dB})\]

At 1 Hz the same formula gives 0.063 (\(-24\) dB), so a slow sensor drift is mostly removed while audio passes.

### Band-Pass Filter (BPF)

!!! mascot-definition "Sparky’s Definition — Band-Pass Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A band-pass filter passes frequencies between a lower cutoff \(f_L\) and an upper cutoff \(f_H\) and attenuates frequencies outside that band.

A band-pass response needs at least two poles: one mechanism to reject low frequencies and another to reject high ones. Its center frequency and bandwidth are:

<div class="chapter-block chapter-equation" markdown>

\[f_0 = \sqrt{f_L f_H} \qquad BW = f_H - f_L\]

</div>

The center is the geometric mean, so it sits midway between \(f_L\) and \(f_H\) on a log axis. For a series RLC circuit with the output across \(R\):

\[f_0 = \frac{1}{2\pi\sqrt{LC}} \qquad BW = \frac{R}{2\pi L} \qquad Q = \frac{f_0}{BW}\]

The **quality factor** \(Q\) measures selectivity: a high \(Q\) means a narrow passband relative to the center frequency.

**Applications:** radio tuning, graphic equalizer bands, signal selection in communications.

**Worked example.** A voice-band filter has \(f_L = 300\) Hz and \(f_H = 3400\) Hz:

\[f_0 = \sqrt{300 \times 3400} = 1.01\ \mathrm{kHz} \qquad BW = 3.1\ \mathrm{kHz} \qquad Q = \frac{f_0}{BW} = 0.33\]

This wide, low-\(Q\) band is practical to build as a high-pass stage followed by a buffered low-pass stage. A narrow, high-\(Q\) band calls for a resonant circuit, as in the example in Section 11.10.

### Band-Reject Filter / Notch Filter

!!! mascot-definition "Sparky’s Definition — Band-Reject Filter"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }
    A band-reject (band-stop) filter attenuates frequencies between a lower and an upper cutoff and passes frequencies outside that band.

One passive form puts a series resistor \(R\) in the signal path, then takes the output across a series \(L\)–\(C\) branch to ground. At resonance the ideal branch is a short circuit, so the output is zero. Far below resonance the capacitor is nearly open, and far above it the inductor is nearly open, so the signal passes.

\[H(j\omega) = \frac{j\left(\omega L - \dfrac{1}{\omega C}\right)}{R + j\left(\omega L - \dfrac{1}{\omega C}\right)} \qquad f_0 = \frac{1}{2\pi\sqrt{LC}} \qquad BW = \frac{R}{2\pi L} \qquad Q = \frac{f_0}{BW}\]

A **notch filter** is a band-reject filter whose rejected band is very narrow (high \(Q\)). It removes one interfering tone while leaving its neighbors nearly untouched. Uses include 60 Hz hum removal (50 Hz in many countries), instrumentation and acoustic feedback suppression.

**Worked example.** For a 60 Hz notch with \(L = 1\) H and \(Q = 10\), in an unloaded ideal circuit:

\[C = \frac{1}{(2\pi \times 60)^2 (1)} = 7.04\ \mathrm{\mu F} \qquad R = \frac{2\pi \times 60 \times 1}{10} = 37.7\ \Omega \qquad BW = 6\ \mathrm{Hz}\]

A real inductor limits the depth. With only \(10\ \Omega\) of winding resistance in the branch, the gain at 60 Hz is \(10/(37.7+10) = 0.21\), just \(-13.6\) dB. The resistance also lowers the actual \(Q\). This is one reason audio-frequency notches are often built with op-amps instead of large inductors.

**Summary of filter types** (ideal, unloaded):

| Filter type | Passband | Stopband | DC gain | Key equation |
|---|---|---|---|---|
| Low-pass | \(0\) to \(f_c\) | Above \(f_c\) | Passband value | \(f_c = 1/(2\pi RC)\) |
| High-pass | Above \(f_c\) | \(0\) to \(f_c\) | Zero | \(f_c = 1/(2\pi RC)\) |
| Band-pass | \(f_L\) to \(f_H\) | Outside band | Zero | \(f_0 = \sqrt{f_L f_H}\) |
| Band-reject | Outside band | \(f_L\) to \(f_H\) | Passband value | \(f_0 = 1/(2\pi\sqrt{LC})\) |

## 11.10 Practical Filter Circuits and Worked Examples

### First-Order RC Low-Pass Filter

**Circuit:** series \(R\), shunt \(C\), output across \(C\).

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{1}{1 + j\omega RC} \qquad f_c = \frac{1}{2\pi RC}\]

\[\lvert H(j\omega)\rvert = \frac{1}{\sqrt{1 + (\omega/\omega_c)^2}} \qquad \phi(\omega) = -\arctan\!\left(\frac{\omega}{\omega_c}\right)\]

</div>

**Worked example:** design an RC low-pass filter with \(f_c = 1\) kHz using \(C = 10\) nF.

\[R = \frac{1}{2\pi f_c C} = \frac{1}{2\pi \times 1{,}000 \times 10 \times 10^{-9}} = 15{,}915\ \Omega \approx 15.9\ \mathrm{k\Omega}\]

At \(f = 10\) kHz (one decade above cutoff), the asymptotic approximation gives \(-20\) dB. The exact value is

\[\lvert H\rvert = \frac{1}{\sqrt{1+10^2}} = 0.0995 = -20.04\ \mathrm{dB}\]

A load much larger than \(15.9\ \mathrm{k\Omega}\), such as \(1\ \mathrm{M\Omega}\), keeps the response close to this design.

### First-Order RC High-Pass Filter

**Circuit:** series \(C\), shunt \(R\), output across \(R\).

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{j\omega RC}{1 + j\omega RC} \qquad f_c = \frac{1}{2\pi RC}\]

\[\lvert H(j\omega)\rvert = \frac{\omega/\omega_c}{\sqrt{1 + (\omega/\omega_c)^2}} \qquad \phi(\omega) = 90° - \arctan\!\left(\frac{\omega}{\omega_c}\right)\]

</div>

The phase falls from \(+90°\) near DC to \(0°\) at high frequency, passing through \(+45°\) at \(f_c\). The same parts as the low-pass give the same \(f_c\); only the output terminals change.

### Series RLC Band-Pass Filter

**Circuit:** series \(R\)–\(L\)–\(C\), output taken across \(R\).

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{R}{R + j\left(\omega L - \dfrac{1}{\omega C}\right)}\]

\[f_0 = \frac{1}{2\pi\sqrt{LC}} \qquad BW = \frac{R}{2\pi L} \qquad Q = \frac{f_0}{BW} = \frac{1}{R}\sqrt{\frac{L}{C}}\]

</div>

**Worked example:** a series RLC circuit has \(L = 10\ \mathrm{\mu H}\), \(C = 100\ \mathrm{pF}\) and \(R = 10\ \Omega\). Find the center frequency, bandwidth and \(Q\).

\[f_0 = \frac{1}{2\pi\sqrt{10\times10^{-6} \times 100\times10^{-12}}} = 5.03\ \mathrm{MHz}\]

\[BW = \frac{10}{2\pi \times 10\times10^{-6}} = 159\ \mathrm{kHz}\]

\[Q = \frac{5.03\ \mathrm{MHz}}{159\ \mathrm{kHz}} = 31.6\]

The half-power points are about \(f_0 \mp BW/2\), or 4.95 MHz and 5.11 MHz. This selective filter could pick out a band in the shortwave radio range. Here \(R\) is the total series resistance; source and inductor resistance would lower \(Q\).

### Second-Order Low-Pass Filter

For a second-order low-pass with natural frequency \(\omega_0\) (rad/s) and damping ratio \(\zeta\):

<div class="chapter-block chapter-equation" markdown>

\[H(j\omega) = \frac{\omega_0^2}{(j\omega)^2 + 2\zeta\omega_0(j\omega) + \omega_0^2}\]

</div>

At \(\omega = \omega_0\) the gain is \(1/(2\zeta)\) and the phase is \(-90°\).

- \(\zeta = 1/\sqrt{2} \approx 0.707\): Butterworth (maximally flat), \(-3\) dB at \(\omega_0\)
- \(\zeta < 0.707\): a resonant peak rises above the DC gain
- \(\zeta > 0.707\): no peak, and the response droops earlier (the time response is *overdamped* only when \(\zeta > 1\))
- Roll-off: \(-40\) dB/decade well above \(\omega_0\)
- Total phase change: \(-180°\)

For \(\zeta = 0.1\) the gain at \(\omega_0\) is 5, or \(+14\) dB, so a 2 V peak input produces a 10 V peak output in the ideal circuit.

!!! danger "Resonance Can Raise Voltages"
    In a resonant circuit, the capacitor or inductor voltage can be many times the source voltage. Check component voltage ratings, and do not touch exposed terminals just because the source setting is low.

## 11.11 Chapter Summary

- The **transfer function** \(H(j\omega) = \mathbf{V}_{out}/\mathbf{V}_{in}\) gives a linear circuit's **frequency response**, including the effect of its source and load.
- **Magnitude** \(\lvert H\rvert\) is often given in dB as \(20\log_{10}\lvert H\rvert\); **phase** is positive for a leading output.
- A **Bode plot** shows both against a log frequency axis, where a **decade** is 10× and an **octave** is 2×.
- The **cutoff** or **half-power** frequency is 3 dB below the passband level; for first-order RC filters \(f_c = 1/(2\pi RC)\).
- **Asymptotes** give a quick sketch, with at most 3 dB error for a single real corner.
- Each **pole** lowers the slope by 20 dB/decade and each **zero** raises it by 20 dB/decade.
- **Filter order** is the number of poles; an all-pole low-pass rolls off at \(-20n\) dB/decade.
- The four **filter types** are low-pass, high-pass, band-pass and band-reject (a narrow one is a notch).

## 11.12 Self-Check

??? question "1. An RC low-pass filter has a cutoff of 2 kHz. What are its gain in dB and phase at 20 kHz?"
    Here \(f/f_c = 10\), so the gain is \(1/\sqrt{101} = 0.0995\), or \(-20.04\) dB. The phase is \(-\arctan 10 = -84.3°\). The output lags the input.

??? question "2. You double the capacitance in an RC high-pass filter. What happens to the low frequencies?"
    The cutoff \(1/(2\pi RC)\) halves, moving one octave down. More of the low-frequency signal passes. Well below the new cutoff the gain roughly doubles, a rise of about 6 dB.

??? question "3. A magnitude plot is flat, rises at +20 dB/decade above 100 Hz, and is flat again above 1 kHz. Where are the pole and zero?"
    The slope increases at 100 Hz, so there is a zero there. It returns to flat at 1 kHz, so a pole there cancels the rise. The high-frequency gain is about 20 dB above the low-frequency gain.

??? question "4. Why is a band-pass filter's half-power bandwidth not measured where the voltage is half its peak?"
    Power goes as voltage squared. Half power corresponds to \(1/\sqrt{2} = 0.707\) of the peak voltage. Half the peak voltage is one quarter of the power, \(-6\) dB.

For more practice, work the [practice problems with hints](./practice.md), the [problems with solutions](./problems.md) and the [chapter quiz](./quiz.md).

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (22)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Frequency Response | 250 |
| Transfer Function | 252 |
| Magnitude Response | 5 |
| Phase Response | 4 |
| Bode Plot | 2 |
| Bode Magnitude Plot | 4 |
| Bode Phase Plot | 3 |
| Decade | 8 |
| Octave | 1 |
| Cutoff Frequency | 53 |
| Corner Frequency | 1 |
| Half-Power Point | 54 |
| Roll-Off Rate | 1 |
| Asymptotic Approximation | 1 |
| Poles and Zeros | 1 |
| Filter | 41 |
| Low-Pass Filter | 10 |
| High-Pass Filter | 10 |
| Band-Pass Filter | 7 |
| Band-Reject Filter | 7 |
| Notch Filter | 1 |
| Filter Order | 4 |

</details>

</div>
