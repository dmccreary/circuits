# Glossary of Terms

## About the Glossary

This glossary of terms is formatted to allow easy linking when a new term is used in a Markdown document.  By typing ```[Term Name](../glossary/#term)``` the
term will autocomplete in the VSCode editor.

We follow the ISO/IEC 11179 guidelines for creating terms and definitions

## List of Terms Used in Circuit Course

#### AC circuit analysis

The determination of voltages, currents and related quantities in a circuit driven by alternating sources. For a linear circuit in sinusoidal steady state, sources are represented as phasors and components as impedances, and circuit laws are applied with complex arithmetic.

#### AC component

The time-varying portion of a signal, obtained by subtracting the DC average. A signal can be decomposed as \(v(t) = V_{DC} + v_{AC}(t)\). Coupling capacitors in amplifiers block the DC component and pass only the AC component to the next stage.

#### AC coupling

An oscilloscope or amplifier input mode that blocks the DC component of a signal, displaying only the AC variations. Achieved with a series capacitor. Useful for observing small AC signals riding on a large DC offset. The low-frequency cutoff is determined by the coupling capacitor and input resistance.

#### AC resistance

The resistance that accounts for all the power a component dissipates at a given frequency, \(R_{ac} = P/I_{rms}^2\). Also called effective resistance, it often exceeds the DC resistance because of skin effect, proximity effect and core losses.

#### Active filter

A filter using op-amps (or other active devices) together with R and C components. Can achieve gains greater than unity, eliminates the need for inductors at audio frequencies, and cascades without loading because of low output impedance. Standard topology at audio frequencies.

#### Admittance

A measure of how easily a circuit or component allows current to flow, equal to the inverse of impedance.

#### Alternating Current

An electric current that periodically reverses direction, typically in a sinusoidal waveform.

* Abbreviation: AC

#### Amplifier gain

The ratio of output voltage to input voltage, \(A_V = V_{out}/V_{in}\) (both RMS or both peak), often expressed as \(A_{dB} = 20\log_{10}|A_V|\). A negative \(A_V\) means inversion. In a cascade, linear gains multiply and dB gains add, provided each gain is measured with the next stage connected.

#### Angular frequency

The rate of change of phase for a sinusoidal signal, \(\omega = 2\pi f\) in radians per second (rad/s). Appears naturally in the impedance formulas for capacitors (\(Z_C = 1/(j\omega C)\)) and inductors (\(Z_L = j\omega L\)). Related to period by \(\omega = 2\pi/T\).

#### Aperiodic signal

A signal with no repetition interval: there is no \(T\) for which \(x(t+T) = x(t)\) at all times. Single pulses, switching transients and random noise are examples.

#### Apparent power

The total volt-ampere demand seen by the source: \(S = V_{rms} I_{rms}\). Measured in volt-amperes (VA). This determines wire sizing, transformer ratings, and generator capacity, as equipment must carry the full current regardless of power factor. Related to real and reactive power by \(S^2 = P^2 + Q^2\).

#### Asymptotic approximation

The replacement of a smooth response curve with straight-line segments that the true curve approaches far below and far above each corner. For a single real corner, the magnitude error is at most 3 dB and the phase error about 5.7°.

#### Audio amplifier

A circuit that increases the level or power of an audio-frequency signal (approximately 20 Hz to 20 kHz). The audio signal chain typically includes a preamplifier (voltage gain), signal processing stages (tone control, equalization) and a power amplifier (voltage and current for the speaker). Each stage can add noise and distortion.

#### Audio distortion

Any unwanted change in the shape or spectrum of a signal as it passes through a system, apart from added noise and a uniform change of level or time delay. Linear distortion alters the relative amplitude or phase of frequencies already present; nonlinear distortion creates new frequencies.

#### Audio frequency range

The band of electrical signal frequencies that correspond to audible sound, nominally 20 Hz to 20 kHz.

#### Audio signal

A time-varying voltage, current or number sequence that represents sound, with frequency content in the range of human hearing, roughly 20 Hz to 20 kHz.

#### Audio tone control

A filter circuit that allows the user to boost or cut audio signals in specific frequency regions. Bass tone control boosts or attenuates signals below ~300 Hz (shelving filter). Treble tone control boosts or attenuates signals above ~3 kHz. Used in amplifiers, mixers, and consumer audio equipment.

#### Average power

The time-averaged instantaneous power over one complete cycle, also called real power or active power. For sinusoidal signals: \(P = V_{rms} I_{rms} \cos\theta\), where \(\theta\) is the phase angle between voltage and current. Measured in watts (W). This is the power that does useful work.

#### Average value

The area of a periodic signal over one period divided by the period: \(V_{avg} = \frac{1}{T}\int_0^T v(t)\,dt\). It is the DC component, and is zero for a sinusoid centered on zero.

#### Band-pass filter

A filter that passes signals within a range of frequencies (the passband) and attenuates signals outside it. Characterized by center frequency \(f_0\), bandwidth BW, and quality factor \(Q = f_0/\text{BW}\). Requires at least second-order (two reactive elements). Used in radio receivers, audio equalizers, and communications.

#### Band-reject filter

A filter that attenuates frequencies between a lower and an upper cutoff and passes frequencies outside that band. Also called a band-stop filter.

#### Bandwidth

The width, in hertz, of the range of frequencies over which a circuit responds effectively. For a band-pass response it is \(f_2 - f_1\), the distance between the two cutoff frequencies where the magnitude is \(1/\sqrt{2} \approx 0.707\) of its peak (−3 dB).

#### Bass filter

The part of a tone control that boosts or cuts frequencies below about 300 Hz while leaving treble nearly unaffected. It is a low-frequency shelving filter, not a low-pass filter.

#### Blooms Taxonomy

A hierarchical model used to classify educational learning objectives into levels of complexity and specificity.

We use Blooms Taxonomy to encourage generative AI to create high-quality lesson plans.

It is divided into three domains:

1. cognitive (knowledge-based)
2. affective (emotion-based)
3. and psychomotor (action-based)

In the cognitive domain, the taxonomy is often depicted as a pyramid with six levels, ranging from basic knowledge recall to higher-order skills such as evaluation and creation. These levels, in ascending order, are:

1. Remember
2. Understand
3. Apply
4. Analyze
5. Evaluate
6. Create

**Example:** A teacher designing a lesson plan on circuits might use Bloom's Taxonomy to structure activities, starting with "Remember" (e.g., recalling Ohm's Law) and progressing to "Create" (e.g., designing a complex circuit).

#### Bode magnitude plot

The graph of \(20\log_{10}|H(j\omega)|\), in decibels, against frequency on a logarithmic axis.

#### Bode phase plot

The graph of the phase angle of \(H(j\omega)\), in degrees on a linear axis, against frequency on a logarithmic axis.

#### Bode plot

A pair of graphs on logarithmic frequency axes showing magnitude response (in dB) and phase response (in degrees) versus log frequency. Named after Bell Labs engineer Hendrik Bode. Uses logarithmic scaling to compress wide frequency ranges and straight-line (asymptotic) approximations to simplify sketching.

#### Branch

A single two-terminal component connected between two nodes. For a connected planar circuit, the numbers of branches \(b\), nodes \(n\) and meshes \(m\) are related by \(b = n - 1 + m\).

#### Breadboard

A solderless prototyping board whose spring clips connect component leads. Terminal strips are short rows of 5 connected holes on each side of a center gap; bus strips run along the long edges and are split at the middle on many boards. Stray capacitance, contact resistance and limited current rating (typically about 1 A) restrict its use; treat 10 MHz as a practical ceiling.

#### Buffer amplifier

An amplifier with high input impedance and low output impedance placed between two stages so that the second does not load the first. Voltage gain is optional; the voltage follower is the simplest example.

#### Calibration

The comparison of an instrument's readings with a more accurate reference, followed by recording or adjusting the difference. It removes systematic offset and gain error, not random noise.

#### Capacitance

A measure of a component's ability to store charge per unit voltage, defined as \(C = Q/V\) and measured in farads (F). For a parallel plate capacitor: \(C = \varepsilon_0 \varepsilon_r A/d\), where \(A\) is plate area, \(d\) is plate separation, and \(\varepsilon_r\) is the dielectric's relative permittivity. Practical values range from picofarads (pF) to millifarads (mF).

#### Capacitive reactance

The reactance of a capacitor: \(X_C = 1/(\omega C) = 1/(2\pi f C)\), measured in ohms. Decreases with increasing frequency — capacitors pass high-frequency signals and block low-frequency or DC signals. The capacitor impedance is \(Z_C = -jX_C = 1/(j\omega C)\).

#### Capacitor

A passive electrical component that stores energy in an electric field, characterized by its capacitance measured in farads (F).

#### Capacitor energy storage

A charged capacitor stores energy in its electric field: \(E_C = \frac{1}{2}CV^2\), where \(E\) is in joules, \(C\) in farads, and \(V\) in volts. Unlike a resistor, this energy is not dissipated but can be returned to the circuit. Analogous to kinetic energy \(\frac{1}{2}mv^2\) with capacitance as mass and voltage as velocity.

#### Capacitors in parallel

When capacitors are connected in parallel, the equivalent capacitance is the sum of individual values: \(C_{eq} = C_1 + C_2 + \cdots\). Parallel combination increases effective plate area and total charge storage capacity. Note: capacitors combine opposite to resistors — parallel capacitors add directly, series capacitors use the reciprocal formula.

#### Capacitors in series

When capacitors are connected in series, the equivalent capacitance is smaller than any individual value: \(1/C_{eq} = 1/C_1 + 1/C_2 + \cdots\). For two capacitors: \(C_{eq} = C_1 C_2/(C_1+C_2)\). Initially uncharged series capacitors carry the same charge and their voltages add, so the smallest capacitor takes the largest voltage. Voltage ratings therefore do not simply add unless the sharing is equal.

#### Characteristic equation

The algebraic equation derived from the second-order differential equation by assuming a solution of the form \(e^{st}\): \(s^2 + 2\alpha s + \omega_0^2 = 0\). Its two roots \(s_1, s_2 = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}\) determine the form and character of the response.

#### Circuit debugging

The systematic process of finding and correcting faults in a circuit that does not behave as designed. A structured approach: check power and ground first, then verify voltages at key nodes, compare measurements to calculated predictions, isolate the misbehaving section, and check components individually. Avoid random changes without a hypothesis.

#### Circuit schematic symbols

Standardized graphic marks that represent components and their connections in a circuit diagram.

#### Circuit simplification

The step-by-step replacement of parts of a circuit with simpler equivalents until the wanted quantity is easy to calculate.

#### Circuit topology

The pattern of how circuit components are interconnected, independent of their types and values. For a connected planar circuit with \(n\) nodes and \(m\) meshes, topology gives \(n-1\) independent KCL equations and \(m\) independent KVL equations.

#### CircuiTikZ

A [LaTeX](#latex) extension package which provides a set of macros for typesetting electrical and electronic networks.  You simply specify a
component type, a grid placement and some connections and CircuiTikZ
will transform this into a high-quality circuit diagram.

CircuiTikZ is pronounced "Circuit Ticks".

* See also: [LaTeX](#latex)
* See also: [TicZ](#tikz)
* See also: [Overleaf](#overleaf)

#### Claude Code Skill

A way of packaging rules for consistent generation of code by an intelligent agent.

#### Clipping

The flattening of waveform peaks that occurs when a stage is asked for more output voltage or current than it can deliver. Hard clipping is abrupt; soft clipping is gradual. Symmetric clipping produces odd harmonics, while asymmetric clipping also produces even harmonics.

#### Closed-loop gain

The overall gain \(V_{out}/V_{in}\) of a circuit once a feedback network connects the output back to an input. It is set mainly by the external resistors when the loop gain \(A_{OL}\beta\) is much greater than 1. Ideal values are \(A_{CL} = -R_f/R_1\) for an inverting amplifier and \(A_{CL} = 1 + R_f/R_1\) for a non-inverting amplifier.

#### CMRR

Common Mode Rejection Ratio — the ratio of the differential gain to the common-mode gain, expressed in dB: \(\text{CMRR} = 20\log_{10}(|A_{diff}|/|A_{cm}|)\). An ideal op-amp has infinite CMRR; data-sheet values of 80–120 dB are common. Higher CMRR means better rejection of voltage that appears equally on both inputs.

#### Common mode rejection

The ability of a differential amplifier to ignore voltage that appears equally on both inputs while amplifying the difference between them.

#### Complete response

The total response of a circuit, the sum of the forced and natural responses: \(x(t) = x_f(t) + x_n(t)\). For a first-order circuit with constant sources after switching: \(x(t) = x(\infty) + [x(0^+) - x(\infty)]e^{-t/\tau}\), for \(t > 0\).

#### Complex impedance

Impedance written as a complex quantity, \(\mathbf{Z} = R + jX = |\mathbf{Z}|\angle\theta\), where \(R\) is resistance, \(X\) is reactance and \(\theta\) is the angle by which voltage leads current. It lets DC methods (Ohm's law, KCL, KVL, series/parallel, mesh and node analysis) be applied to linear circuits in sinusoidal steady state.

#### Complex number

A number with real and imaginary parts, written \(z = a + jb\) (rectangular form) or \(r\angle\theta\) (polar form), where \(j = \sqrt{-1}\). Essential for phasor analysis: the imaginary unit captures the 90° phase shifts introduced by capacitors and inductors. Euler's formula links the two forms: \(e^{j\theta} = \cos\theta + j\sin\theta\).

#### Complex power

A complex number that unifies real and reactive power: \(\mathbf{S} = P + jQ = \mathbf{V}_{rms} \mathbf{I}_{rms}^*\), where \(\mathbf{I}^*\) is the complex conjugate of the current phasor. The magnitude \(|\mathbf{S}| = S\) is the apparent power. Complex power makes AC power calculations as elegant as DC calculations.

#### Component power rating

The maximum power a component can safely dissipate as heat without damage, measured in watts. Common resistor ratings are 1/8 W, 1/4 W, 1/2 W, and 1 W. Exceeding the power rating causes overheating, discoloration, and failure.

#### Conductance

The reciprocal of resistance, \(G = 1/R\), measuring how easily current flows through an element. The SI unit is the siemens (S). Conductances in parallel add directly, which can simplify analysis of parallel networks.

#### Conjugate impedance matching

The AC form of maximum power transfer, in which the load impedance is the complex conjugate of the source impedance, \(Z_L = Z_s^*\), so the reactances cancel and the resistances are equal. It applies when both load resistance and reactance can be chosen, and the reactance match holds at only one frequency.

#### Conventional current

The agreed-upon convention in circuit analysis where positive current flows from the positive terminal of a source, through the external circuit, to the negative terminal — opposite to the physical direction of electron flow. Conventional current direction is used in all standard circuit laws.

#### Corner frequency

A frequency at which the straight-line Bode plot changes slope, set by a pole or zero of the transfer function; also called a break frequency. It equals the cutoff frequency for a first-order filter but not necessarily for more complicated circuits.

#### Coulomb

The SI unit of electric charge, symbol C. One coulomb is the amount of charge transported by a current of one ampere in one second. One coulomb equals approximately \(6.242 \times 10^{18}\) elementary charges (protons or electrons).

#### Coupling coefficient

The mutual inductance of two coils as a fraction of its largest possible value: \(k = M/\sqrt{L_1 L_2}\), with \(0 \le k \le 1\). A value of 0 means no shared flux, and 1 means all the flux from each coil links the other.

#### Crest factor

The ratio of the peak absolute value of a waveform to its RMS value: \(CF = V_{peak}/V_{rms}\). For a sinusoid centered on zero, \(CF = \sqrt{2} \approx 1.414\). High values mean tall, brief peaks that components and amplifiers must withstand.

#### Critically damped response

The response of a second-order circuit with \(\zeta = 1\) (\(\alpha = \omega_0\)). The characteristic root \(s = -\alpha\) is repeated, and the natural response is \(x(t) = (A_1 + A_2 t)e^{-\alpha t}\); add \(x(\infty)\) for a step response. Starting from rest, it reaches the final value faster than any overdamped circuit with the same \(\omega_0\), without overshoot.

#### Current

The flow of electric charge through a conductor, measured in amperes (A).

#### Current divider

Two resistors in parallel connected to a current source, where the current splits inversely proportional to resistance. For two parallel resistors: \(I_1 = I_{total} \cdot R_2/(R_1 + R_2)\). More current flows through the lower resistance.

#### Current gain

The ratio of output current to input current, \(A_I = I_{out}/I_{in}\), for stated reference directions. In decibels: \(A_I(\text{dB}) = 20\log_{10}|A_I|\).

#### Current measurement

The determination of the current in a branch, either with an ammeter inserted in series after breaking the circuit or indirectly from the voltage across a known sense resistor, \(I = V_{sense}/R_{sense}\). An ammeter must never be connected in parallel.

#### Current source

An ideal circuit element that maintains a constant current through itself regardless of the voltage across its terminals. Schematically represented as a circle with an arrow. Used to model transistor behavior and certain biasing configurations.

#### Cutoff frequency

The frequency \(f_c\) at which the magnitude response has fallen to \(1/\sqrt{2} \approx 0.707\) of its passband maximum, 3 dB below the passband level. For an ideal, unloaded first-order RC filter, \(f_c = 1/(2\pi RC)\); for first-order RL, \(f_c = R/(2\pi L)\).

#### Damped natural frequency

The actual oscillation frequency in an underdamped circuit: \(\omega_d = \sqrt{\omega_0^2 - \alpha^2}\). Always less than the undamped natural frequency \(\omega_0\). The circuit oscillates at \(\omega_d\) while decaying at rate \(\alpha\). As \(\alpha \to 0\), \(\omega_d \to \omega_0\).

#### Damping coefficient

The parameter \(\alpha\) that represents the rate at which oscillations decay. For series RLC: \(\alpha = R/(2L)\). For parallel RLC: \(\alpha = 1/(2RC)\). Higher \(\alpha\) means faster decay. When \(\alpha > \omega_0\), the circuit is overdamped; when \(\alpha < \omega_0\), it is underdamped.

#### Damping ratio

The dimensionless parameter \(\zeta = \alpha/\omega_0\) that classifies the circuit's response type. Overdamped: \(\zeta > 1\). Critically damped: \(\zeta = 1\). Underdamped: \(\zeta < 1\). The damping ratio relates to quality factor as \(\zeta = 1/(2Q)\).

#### dBu

A logarithmic voltage level measured relative to 0.7746 V RMS (the voltage that produces 1 mW in 600 Ω): \(L_{dBu} = 20\log_{10}(V/0.7746)\). Professional audio standard. Nominal line level in professional equipment is +4 dBu. Used in studio consoles, outboard gear, and professional amplifiers.

#### dBV

A logarithmic voltage level measured relative to 1 V RMS: \(L_{dBV} = 20\log_{10}(V/1\text{ V})\). Consumer audio standard. A CD player output of 2 V RMS = +6 dBV. A microphone at 1 mV = −60 dBV. Used in consumer equipment datasheets and specifications.

#### DC (Direct Current)

An electric current flowing in one constant direction, without periodic reversal.

#### DC component

The constant average value of a signal, equal to the zero-frequency component in its Fourier spectrum. A signal with non-zero DC component has \(a_0 \neq 0\) in its Fourier series. Capacitors block DC; inductors pass DC freely.

#### DC coupling

An oscilloscope or amplifier input mode that passes both DC and AC components of a signal. Required for measuring DC voltages, slow signals, or signals where the absolute DC level is important. Cannot observe small AC signals riding on a large DC offset without the signal going off-screen.

#### DC power supply

An instrument that provides stable, adjustable DC voltage and current for powering circuits on the bench. Key specifications: output voltage range, maximum current, voltage regulation (how much voltage changes with load), and current limiting (protects the circuit under test from fault currents).

#### Decade

A tenfold change in frequency. Bode plots are typically drawn on a log frequency axis where each decade spans one unit of log scale. Roll-off rates are expressed per decade: a first-order filter rolls off at −20 dB/decade; a second-order filter at −40 dB/decade.

#### Decibel

A logarithmic unit for expressing power or amplitude ratios. Power ratio: \(dB = 10\log_{10}(P_2/P_1)\). Voltage ratio: \(dB = 20\log_{10}(V_2/V_1)\), which equals the power ratio in dB only when both voltages are across equal resistances. −3 dB is half power (0.707 times voltage) and −6 dB is about half voltage.

#### Decibels in audio

The standard unit for expressing audio signal levels, gains, and losses. \(0\text{ dBV} = 1\text{ V RMS}\) is the consumer reference. \(0\text{ dBu} = 0.775\text{ V RMS}\) (\(= 1\text{ mW}\) into 600 Ω) is the professional reference. Voltage ratios: \(20\log_{10}(V_2/V_1)\). 6 dB ≈ double voltage; 20 dB = 10× voltage; 40 dB = 100× voltage.

#### Delta configuration

A three-terminal resistor arrangement in which three resistors are connected end-to-end in a triangle (Δ shape). Used in three-phase power systems and as an intermediate form in delta-wye transformation.

#### Delta-wye transformation

A technique that replaces a delta (Δ) resistor network with a wye (Y) network, or the reverse, so that the resistance between every pair of terminals is unchanged. Delta to wye: \(R_a = R_{ab}R_{ca}/(R_{ab}+R_{bc}+R_{ca})\). Wye to delta: \(R_{ab} = (R_aR_b + R_bR_c + R_cR_a)/R_c\). The other resistors follow by rotating the subscripts. It simplifies networks, such as bridges, that series and parallel rules cannot reduce.

#### Dependency Graph

A directed graph representing dependencies of several objects towards each other. Items such as Concepts are represented as nodes and the items they depend upon are represented by arcs between the nodes.

#### Dependent source

A voltage or current source whose output is controlled by a voltage or current elsewhere in the circuit. Drawn as a diamond shape. There are four types: VCVS, VCCS, CCVS, and CCCS. Models transistor and op-amp behavior in circuit analysis.

#### Derating

The engineering practice of operating a component at a fraction of its maximum rated value to improve reliability and extend lifespan. A common rule is to derate to 50–70% of the rated maximum. If a calculation shows 0.4 W dissipation, a 1 W resistor should be used instead of a 0.5 W unit.

#### Dielectric material

The insulator between the plates of a capacitor, which polarizes in an electric field and raises the capacitance by its relative permittivity \(\varepsilon_r\). It breaks down and conducts above a maximum electric field, which limits the voltage rating.

#### Difference amplifier

A four-resistor op-amp circuit that amplifies the difference between two input signals while rejecting common-mode signals. With matched resistors: \(V_{out} = (R_f/R_1)(V_2 - V_1)\). Used for differential signal amplification and common-mode interference rejection.

#### Differentiator circuit

An inverting op-amp circuit with input capacitor \(C\) and feedback resistor \(R\), whose ideal output is \(V_{out} = -RC\,dV_{in}/dt\). Practical versions add a small resistor in series with \(C\) to limit high-frequency gain and noise.

#### Diode

A semiconductor device that allows current to flow in one direction only, exhibiting low resistance in one direction and high resistance in the opposite.

#### Dynamic range

The ratio in decibels between the loudest undistorted signal and the noise floor of a system. \(DR = \text{Max level} - \text{Noise floor}\). CD audio: ~96 dB. Professional digital audio: ~120–130 dB. Determines the fidelity with which a system can reproduce both loud and quiet signals simultaneously.

#### Efficiency

The ratio of output power to input power: \(\eta = P_{out}/P_{in} \times 100\%\). In power transmission, losses occur in line resistance; in amplifiers, losses occur in transistor dissipation. For maximum power transfer (conjugate match), efficiency is exactly 50% — desirable for maximum signal transfer but not for energy systems.

#### Electric charge

A fundamental property of matter that causes it to experience a force when placed in an electromagnetic field. Charge comes in two polarities (positive and negative) and is quantized in integer multiples of the elementary charge \(e = 1.602 \times 10^{-19}\) C. Like charges repel; unlike charges attract.

#### Electrical ground

The reference node in a circuit assigned a potential of 0 V, relative to which all other node voltages are measured. Ground does not need to be connected to physical earth; it is a mathematical reference datum chosen for analytical convenience.

#### Electromotive force

The energy per unit charge supplied by a source (battery, generator) that drives current around a circuit. EMF, measured in volts, is not literally a force but describes the source's ability to do work on charges. A real source has internal resistance that reduces the terminal voltage under load.

#### Energy

The capacity to do work, measured in joules (J) in SI units. In electric circuits, energy consumed or stored is \(W = Pt\) for constant power, or the integral \(W = \int p\, dt\) for time-varying power. Energy is also commonly expressed in watt-hours (Wh) or kilowatt-hours (kWh) for utility billing.

#### Energy conservation

The principle that energy is neither created nor destroyed, only transferred or converted. In a circuit, the energy supplied by sources equals the energy absorbed by the other elements, which is the basis of Kirchhoff's Voltage Law.

#### Equivalent resistance

The single resistance value that, when substituted for a network, produces the same terminal voltage-current relationship as the original network. Found by combining resistors using series/parallel rules, delta-wye transformations, or by applying a test source to the terminals.

#### Euler's formula

The fundamental relationship linking exponential and trigonometric functions: \(e^{j\theta} = \cos\theta + j\sin\theta\). Allows sinusoidal functions to be represented as the real part of complex exponentials, which is the mathematical foundation for phasor analysis.

#### Even symmetry

A waveform property where \(f(-t) = f(t)\), so the graph is a mirror image about the vertical axis. All sine coefficients \(b_n\) are zero, leaving only the DC term and cosine terms. It depends on where \(t = 0\) is placed; a cosine wave is the classic example.

#### Exponential response

A voltage or current whose distance from its final value changes by the same factor in every equal time interval. In a first-order circuit with constant sources after switching: \(x(t) = x(\infty) + [x(0^+) - x(\infty)]e^{-t/\tau}\), where \(x(0^+)\) is the value just after switching, \(x(\infty)\) the final value and \(\tau\) the time constant.

#### Falstad

An open-source circuit editor and simulator that runs within a web browser.

Falstad was originally written in Java and converted to run in JavaScript.
Although Falstad has a rich functionality, it is a large and complex system
that can be difficult to integrate with our prompt enrichment architecture.

* [Falstad CircuitJS Website](https://falstad.com/circuit/circuitjs.html)
* [Sharpie 7 CircuitJS1 Github Repo](https://github.com/sharpie7/circuitjs1) - current GitHub rep

#### Field Effect Transistor

A transistor that controls the flow of current through a semiconductor channel between source and drain terminals by using an electric field generated by a voltage applied to a gate terminal.

#### Filter

A circuit designed to pass signals in some frequency ranges (the passband) while attenuating signals in other ranges (the stopband).

#### Filter design

The process of turning a frequency-response requirement into a circuit: specify type, cutoff or center frequency, attenuation and source and load resistance; choose order and topology; calculate component values; round to standard values; and verify by analysis and measurement.

#### Filter order

The degree of the transfer function's denominator, that is, the number of poles; it equals the number of independent energy-storing elements (capacitors and inductors). A low-pass filter of order \(n\) with no finite zeros rolls off at \(-20n\) dB/decade well above its corners.

#### Final conditions

The values that voltages and currents approach as \(t \to \infty\) in the circuit as it exists after switching. For DC sources, treat each capacitor as an open circuit and each ideal inductor as a short circuit.

#### First-order circuit

A circuit whose behavior is described by a first-order differential equation. It contains one independent energy storage element, a capacitor or an inductor, together with resistors and sources.

#### First-order filter

A filter with one independent reactive element (one capacitor or one inductor) and one or more resistors, giving a transfer function with a single pole. Its stopband slope approaches 20 dB/decade and its total phase shift is at most 90°. Examples are RC and RL low-pass and high-pass filters.

#### Forced response

The part of a circuit response that the external sources sustain, with the same kind of behavior as the source: a constant equal to \(x(\infty)\) for a DC source, or a sinusoid of the same frequency for a sinusoidal source. It is zero when there is no source. It differs from the zero-state response, which also includes a decaying term.

#### Form factor

The ratio of the RMS value to the average (rectified) value of a waveform: \(FF = V_{rms}/V_{avg}\). For a sinusoid: \(FF = \pi/(2\sqrt{2}) \approx 1.11\). Used in instrumentation to relate average-responding and RMS-responding meter readings.

#### Fourier series

The representation of any periodic signal as a DC offset plus an infinite sum of sinusoids at integer multiples of the fundamental frequency: \(f(t) = a_0 + \sum_{n=1}^{\infty}[a_n\cos(n\omega_0 t) + b_n\sin(n\omega_0 t)]\). Named for Jean-Baptiste Joseph Fourier (1807). Allows filter analysis of complex periodic signals using phasor techniques.

#### Fourier Transform

A mathematical transformation that converts a time-domain function into its frequency-domain representation, revealing the frequency components present in a signal.

#### Frequency

The number of cycles per unit time of a periodic waveform, measured in hertz (Hz).

Most alternating current circuits have a fixed frequency.  For example, in the United States, household electrical power is supplied as alternating current (AC) at a frequency of 60 Hertz (Hz).

#### Frequency domain

A way of representing signals as a function of frequency rather than time, showing which frequencies are present and at what amplitudes and phases. The Fourier transform moves between time and frequency domains. Frequency-domain analysis simplifies the study of how circuits respond to complex inputs.

#### Frequency measurement

The determination of the number of cycles per second of a signal, either with a frequency counter or from the period on an oscilloscope, \(f = 1/T\).

#### Frequency response

The description of how the amplitude ratio and phase difference between the sinusoidal output and input of a linear circuit vary with input frequency, measured after start-up transients have died away. It is captured by the transfer function \(H(j\omega)\).

#### Frequency spectrum

A plot of the Fourier components of a signal against frequency. For a periodic signal, the amplitude spectrum plots the peak amplitude \(c_n\) against \(nf_0\) (with the DC value at zero frequency), and the phase spectrum plots the phase \(\phi_n\) against \(nf_0\).

#### Frequently Asked Question

A Frequently Asked Question (FAQ) is a commonly raised inquiry about a specific topic, usually compiled in a list, with the goal of providing clear and accessible answers. FAQs help address recurring concerns or misunderstandings and streamline communication by preemptively answering common questions.

**Example:** In a circuits course, analyzing FAQs can help instructors determine which topics need additional emphasis or clarification. If a majority of FAQs revolve around "How to calculate total resistance in a parallel circuit?", this indicates that students are struggling with that concept, and the instructor might prioritize additional lessons, examples, or tutorials on parallel circuits to improve understanding.

In this course, we use a variety of LLM and statistical tools such as log-file access and search logs to find out what the most frequently asked questions are.

#### Function generator

A signal source that produces repetitive test voltages (sine, square, triangle, ramp, pulse) with adjustable frequency, amplitude and DC offset. Its output resistance is typically 50 Ω, so the delivered voltage depends on the load. Many displays assume a 50 Ω load, so a high-impedance input receives about twice the shown amplitude.

#### Fundamental frequency

The reciprocal of the shortest period \(T\) of a periodic signal: \(f_0 = 1/T\), \(\omega_0 = 2\pi f_0\). All harmonics are integer multiples of \(f_0\). It usually sets the perceived pitch, but it need not be the largest component and its amplitude can even be zero.

#### Gain-bandwidth product

The nearly constant product of closed-loop noise gain and bandwidth for a single-pole op-amp, equal to its unity-gain frequency: \(\text{GBW} \approx (1 + R_f/R_i) \times BW\). The noise gain equals the signal gain of a non-inverting amplifier and is one more than \(|A_V|\) for an inverting amplifier. With GBW = 1 MHz, a non-inverting gain of 100 limits the bandwidth to about 10 kHz.

#### GraphRAG

A knowledge management architecture that combines graph-based data structures such as knowledge graphs and [Retrieval-Augmented Generation](#retrieval-augmented-generation) (RAG) techniques to enhance information retrieval and content generation tasks and minimize hallucination errors.

GraphRAG is particularly effective in applications requiring the synthesis of complex, interconnected information, such as knowledge graphs, semantic networks, and relational databases. GraphRAG facilitates more nuanced and informed generation by utilizing the underlying graph-structured information during the retrieval process, enabling more sophisticated and contextually appropriate outcomes in areas like natural language processing, data analysis, and artificial intelligence-driven applications.

In our circuits course, we combine retrieval of similar concepts from our circuits knowledge graph with generative AI to create customized artifacts such as lesson plans and custom circuits.

#### Ground

A reference point in an electrical circuit with zero voltage potential, serving as the common return path for electric current and the baseline for voltage measurements.

In general, voltage to a point in a circuit is measured relative to the ground.

#### Half-power point

A frequency at which the average power delivered to a resistive output is half that at the passband maximum, for the same input amplitude. The voltage there is \(1/\sqrt{2}\) of the passband maximum (−3 dB). A band-pass filter has two such points, and their separation is its bandwidth.

#### Half-wave symmetry

A waveform property where \(f(t + T/2) = -f(t)\): the second half of each period is the first half turned upside down. The DC term and all even harmonics are zero, leaving only odd harmonics. It does not depend on the time origin; zero-centered 50% duty square waves and triangle waves have it.

#### Harmonic content

The set of harmonic amplitudes and phases that characterize a periodic waveform's frequency composition. Determined by computing the Fourier coefficients \(a_n\) and \(b_n\). Rich harmonic content produces complex, colorful timbres (saxophone, violin); sparse harmonic content produces pure, simple tones (flute, tuning fork).

#### Harmonic distortion

Distortion produced when a circuit's nonlinearity creates output components at harmonics of the input frequency (2f, 3f, 4f, ...). A pure sine wave input produces a distorted output containing harmonics. Total harmonic distortion (THD) is the RMS sum of all harmonic amplitudes divided by the fundamental amplitude, expressed as a percentage.

#### Harmonics

Sinusoidal frequency components at integer multiples of the fundamental frequency: \(2f_0\) (2nd harmonic), \(3f_0\) (3rd harmonic), etc. The relative amplitudes of harmonics determine the timbre (tonal color) of a sound. A pure sine wave has only the fundamental; a square wave contains odd harmonics only; a sawtooth wave contains all harmonics.

#### Headroom

The margin in decibels between the nominal operating level and the maximum level before clipping. For example, a +4 dBu nominal level with a +24 dBu maximum gives 20 dB of headroom.

#### High-pass filter

A filter that passes signals above the cutoff frequency and attenuates signals below it. Transfer function approaches unity at high frequency and falls off below \(f_c\). An RC high-pass filter takes output across the resistor: \(H(j\omega) = j\omega RC/(1 + j\omega RC)\). Used to remove DC offset and low-frequency hum.

#### Human hearing range

The span of sound frequencies and levels that people can detect, conventionally about 20 Hz to 20 kHz for a healthy young listener, and about 120 dB from the threshold of hearing to the threshold of pain.

#### Hyperpersonalization

Hyperpersonalization is the process of using advanced data analytics and AI technologies to create highly individualized content or experiences by analyzing real-time and historical user data. In the context of educational content generation, hyperpersonalization adapts lessons, materials, and assessments based on the unique needs, performance, and preferences of each student, enhancing the learning process.

**Example:** If a student in a circuits course struggles with questions on "series circuits" in a prior week's quiz, hyperpersonalization can automatically generate a custom lesson plan focusing on this topic. The lesson could include targeted tutorials, interactive simulations, and additional practice problems that address the student's specific areas of difficulty, ensuring more focused and effective learning.

#### Ideal op-amp

A model with infinite open-loop gain (\(A \to \infty\)), infinite input impedance (\(Z_{in} \to \infty\)) and zero output impedance (\(Z_{out} \to 0\)). With negative feedback and an unsaturated output, it gives the two golden rules: virtual short (\(V_+ = V_-\)) and no input current.

#### Impedance

The ratio of the voltage phasor across a two-terminal element or network to the current phasor through it, \(\mathbf{Z} = \mathbf{V}/\mathbf{I}\), measured in ohms (Ω), with current entering the positive voltage terminal. Its magnitude is the voltage-to-current amplitude ratio and its angle is how far voltage leads current. It usually depends on frequency.

#### Impedance triangle

A right triangle relating resistance, reactance, and impedance magnitude: \(|Z|^2 = R^2 + X^2\). The angle \(\theta = \arctan(X/R)\) is the phase angle between current and voltage. Positive \(\theta\) indicates inductive; negative indicates capacitive.

#### Inductance

The flux linkage a coil produces per ampere of its own current, measured in henrys (H). It sets the voltage for a given rate of current change: \(v_L = L\, di_L/dt\), with current entering the positive terminal. For a long solenoid: \(L \approx \mu_0 \mu_r N^2 A / \ell\). An ideal inductor has no voltage across it at constant current, and its current cannot change instantaneously.

#### Inductive reactance

The reactance of an inductor: \(X_L = \omega L = 2\pi f L\), measured in ohms. Increases with increasing frequency — inductors block high-frequency signals and pass low-frequency or DC signals. The inductor impedance is \(Z_L = jX_L = j\omega L\).

#### Inductor

A passive electrical component that stores energy in a magnetic field when current flows through it, characterized by its inductance measured in henrys (H).

#### Inductor energy storage

An inductor carrying current stores energy in its magnetic field: \(E_L = \frac{1}{2}LI^2\), where \(E\) is in joules, \(L\) in henrys, and \(I\) in amperes. Analogous to kinetic energy with inductance as mass and current as velocity. Current through an inductor cannot change instantaneously.

#### Inductors in parallel

Parallel inductors follow the reciprocal formula: \(1/L_{eq} = 1/L_1 + 1/L_2 + \cdots\), assuming no mutual coupling. The equivalent inductance is less than the smallest individual inductor. Same rule as parallel resistors.

#### Inductors in series

Series inductors add directly: \(L_{eq} = L_1 + L_2 + \cdots\), assuming no mutual coupling. This is the same rule as resistors in series. The total inductance is larger than any individual inductor.

#### Initial conditions

The values of voltages and currents at \(t = 0^+\), immediately after switching. They follow from the stored quantities, which cannot jump when currents and voltages stay finite: \(v_C(0^+) = v_C(0^-)\) and \(i_L(0^+) = i_L(0^-)\). Other quantities, such as capacitor current and inductor voltage, may jump.

#### Input bias current

The small DC current that each input of a real op-amp needs, usually quoted as the average of the two. It requires a DC path and creates error voltages when it flows through resistance.

#### Input offset voltage

The small DC voltage \(V_{OS}\) that must be applied between the op-amp inputs to make the output zero. Its sign varies between chips, and it appears at the output multiplied by the noise gain: \(V_{OS}(1 + R_f/R_i)\).

#### Input resistance

The resistance \(R_{in} = V_{in}/I_{in}\) seen looking into a circuit's input port, where \(I_{in}\) flows into the positive input terminal. It can depend on the load connected to the output. A voltage input should have a high input resistance and a current input a low one.

#### Instantaneous power

The power at any specific instant in an AC circuit: \(p(t) = v(t) \cdot i(t)\). For sinusoidal signals, instantaneous power has two components: a constant term (average power) and an oscillating term at twice the signal frequency. The instantaneous power can go negative, meaning energy flows back to the source from reactive elements.

#### Instrumentation amplifier

A precision differential amplifier with very high input impedance on both inputs and high common-mode rejection. In the classic three-op-amp design with a unity-gain output stage, one resistor \(R_G\) sets the gain: \(V_{out} = (1 + 2R/R_G)(V_2 - V_1)\).

#### Integrator circuit

An inverting op-amp circuit with input resistor \(R\) and feedback capacitor \(C\), whose ideal output is \(V_{out}(t) = -\frac{1}{RC}\int_0^t V_{in}\,d\tau + V_{out}(0)\). Practical versions add a large resistor across \(C\) to limit DC error, which makes integration inaccurate at low frequencies.

#### Intermodulation distortion

The creation, by a nonlinear system, of new frequencies at sums and differences of multiples of two or more input frequencies (\(f_1 + f_2\), \(|f_2 - f_1|\), \(2f_1 - f_2\), etc.). These products are usually not harmonically related to the inputs, so they can sound discordant.

#### Inverting amplifier

A fundamental op-amp configuration with input through \(R_1\) and feedback through \(R_f\), with the non-inverting input at ground. Closed-loop gain: \(A_{CL} = -R_f/R_1\). The negative sign indicates phase inversion. Input impedance is \(R_1\). Versatile and commonly used in audio signal processing.

#### Inverting input

The op-amp input marked (−). With the other input held fixed, a signal applied to it appears at the output with the opposite sign. The name does not describe the polarity of the voltage on the terminal.

#### Kirchhoff's Current Law

A principle stating that the algebraic sum of currents entering a node equals zero, implying conservation of electric charge at a junction.

#### Kirchhoff's Voltage Law

A principle stating that the algebraic sum of voltages around any closed loop in a circuit equals zero, reflecting energy conservation.

#### Knowledge Graph Concept

A Knowledge Graph Concept is a distinct, identifiable unit of knowledge represented as a node in a knowledge graph. It denotes a real-world entity, idea, or category and is linked to other concepts through defined relationships, enabling the organization and interconnection of information.

**Example:** In a circuits course, "Ohm's Law" can be a Knowledge Graph Concept, with dependencies on related concepts like "Voltage," "Current," and "Resistance." For instance, understanding Ohm's Law requires knowledge of these three concepts and how they are mathematically related: Voltage = Current × Resistance. Similarly, concepts like "Series Circuit" and "Parallel Circuit" could also depend on understanding Ohm's Law to determine total resistance and current behavior.

#### Lagging power factor

A power factor condition where the current lags the voltage (phase angle \(\theta > 0\)), characteristic of inductive loads such as motors and transformers. Reactive power is positive (\(Q > 0\)). Most industrial loads have lagging power factors. Utilities prefer unity or near-unity power factor.

#### Laplace Transform

A mathematical transformation that converts a time-domain function into a complex frequency-domain function, simplifying the analysis of linear time-invariant systems.

#### Large-language model

A Large-language model (LLM) is an advanced machine learning model trained on vast amounts of text data to understand, generate, and manipulate natural language. In the context of generative AI, LLMs are capable of producing human-like text, answering questions, summarizing information, and assisting in various search and content creation tasks by leveraging patterns learned from their training data.

**Example:** In a circuits course, an LLM can be used to create personalized learning experiences by generating tailored explanations for students based on their questions. For instance, if a student asks, "How does a capacitor work in an AC circuit?", the LLM can generate a detailed response, offer diagrams, and even suggest further reading based on the student's current understanding. This enhances the learning process by providing real-time, adaptive feedback.

#### LaTeX

A typesetting system and a markup language used for creating documents with a focus on content rather than appearance.

In this course we use the [CircuiTikZ](#circuitikz) library to generate images
of circuits from generative AI created circuit descriptions.

* See also: [CircuiTikZ](#circuitikz)
* See also: [TicZ](#tikz)
* See also: [Overleaf](#overleaf)

#### Leading power factor

A power factor condition where the current leads the voltage (phase angle \(\theta < 0\)), characteristic of capacitive loads. Reactive power is negative (\(Q < 0\)). Occurs in circuits with more capacitive than inductive elements. Power factor correction capacitors are added to counteract inductive loads.

#### Linearity

A property of a circuit or component where the output is directly proportional to the input; doubling the input doubles the output. Resistors and linear networks obey superposition, meaning responses to multiple sources can be analyzed separately and summed. Non-linear components like diodes and transistors do not obey this principle.

#### LLM Prompt

An LLM (Large Language Model) Prompt is a structured input provided to a large language model to guide its output. It typically consists of instructions, questions, or specific context designed to generate a relevant and coherent response from the model.

**Example:** A prompt for a circuits course could be: "Explain Ohm's Law in simple terms and provide a real-world example of its application." This prompt guides the LLM to focus on explaining a fundamental concept in electrical circuits and offering a practical example.

#### Load resistance

The resistance \(R_L\) presented by the component or subsystem that a circuit delivers power to. A smaller load resistance draws more current from a voltage source and is called a heavier load.

#### Loading effect

The change in a circuit's voltage or current caused by connecting a load or measuring instrument to it. A source of output resistance \(R_{out}\) driving a load \(R_L\) delivers \(V_{load} = V_S R_L/(R_{out} + R_L)\), so voltage loading is small when \(R_{out} \ll R_L\).

#### Loading error

The systematic measurement error that occurs when the measuring instrument's impedance is not much greater than the source impedance being measured. A voltmeter with 10 MΩ input impedance connected across a 1 MΩ resistor in a voltage divider loads the circuit and reduces the measured voltage below its true value. Always consider the measurement instrument's impedance.

#### Loop

A closed path through a circuit that starts and ends at the same node without passing through any other node more than once. KVL applies to every loop, but only some loop equations are independent.

#### Low-pass filter

A filter that passes signals below the cutoff frequency and attenuates signals above it. Transfer function approaches unity at DC and falls off above \(f_c\). An RC low-pass filter has the output taken across the capacitor: \(H(j\omega) = 1/(1 + j\omega RC)\). Used to remove high-frequency noise and interference.

#### Magnetic field

The field, produced by moving charges and magnets, that exerts force on other moving charges and magnets. Its flux density \(B\) is measured in teslas (T).

#### Magnitude response

The absolute value of the transfer function \(|H(j\omega)|\) as a function of frequency, indicating how much the circuit amplifies or attenuates signals at each frequency. Usually expressed in decibels: \(|H|_{dB} = 20\log_{10}|H|\). Values above 0 dB represent gain; below 0 dB represent attenuation.

#### Maximum power transfer

The condition under which a load receives maximum average power from a source. For DC, \(R_L = R_{Th}\) and \(P_{max} = V_{Th}^2/(4R_{Th})\). For sinusoidal AC with a freely chosen load, \(Z_L = Z_s^*\) and \(P_{max} = |\mathbf{V}_s|^2/(4R_s)\), with \(\mathbf{V}_s\) in RMS. In either case only 50% of the source's real power reaches the load.

#### Measurement error

The difference between a measured value and the true value of the quantity. Systematic errors repeat in the same direction; random errors scatter from reading to reading.

#### Mesh

A loop that contains no smaller loops within it — the minimal loop of a planar circuit. Mesh analysis assigns one unknown current to each mesh, making it the basis of the mesh current method.

#### Mesh Analysis

A circuit analysis technique using Kirchhoff's Voltage Law to determine unknown currents in the meshes (loops) of a planar circuit.

#### Mesh current method

A systematic analysis technique that assigns a circulating current variable to each mesh and writes KVL equations in terms of those mesh currents. Requires \(m\) equations for a circuit with \(m\) meshes. Preferred when there are few meshes relative to nodes.

#### Metaphors and Stories

An approach to teaching that leverages the storytelling part of our brains.

#### Microphone

A transducer that converts sound pressure into a voltage, characterized for circuit design by its sensitivity and source impedance.

#### MOSFET

A type of [field-effect transistor](#field-effect-transistor) in which the conductivity of a semiconductor channel is controlled by the voltage applied to a gate electrode that is insulated from the channel by a thin oxide layer.

MOSFET is an abbreviation for a Metal Oxide Semiconductor Field Effect Transistor.

#### Multimeter

A multi-function test instrument (DMM — digital multimeter) that measures voltage, current, resistance, and often capacitance, frequency, diode voltage, and continuity. Voltage measurement: connected in parallel with high impedance (~10 MΩ). Current measurement: inserted in series with low impedance. Resistance: measured with power off.

#### Mutual inductance

The property by which changing current in one coil induces a voltage in another through shared magnetic flux, quantified by \(M\) in henrys. The open-circuit voltage of coil 2 is \(v_2 = M\, di_1/dt\), with polarity set by the dot convention. The coupling coefficient \(k = M / \sqrt{L_1 L_2}\) ranges from 0 (no coupling) to 1 (perfect coupling).

#### Natural frequency

The undamped natural frequency \(\omega_0 = 1/\sqrt{LC}\) in radians per second. It depends only on the inductance and capacitance, not on resistance. It represents the frequency at which the circuit would oscillate with no energy loss (zero resistance). Equal for both series and parallel RLC configurations.

#### Natural response

The part of a circuit response that has the form the circuit follows with its independent sources turned off. In a first-order circuit \(x_n(t) = A e^{-t/\tau}\), where \(A = x(0^+) - x(\infty)\) for constant sources. It differs from the zero-input response, which is due to stored energy alone.

#### Negative feedback

The return of a fraction of the output to the inverting input (−) so that it opposes changes in the difference \(V_+ - V_-\). It reduces the gain but makes it stable and predictable. While the output is not saturated, it holds \(V_+ \approx V_-\) (virtual short).

#### Nodal Analysis

A circuit analysis method using Kirchhoff's Current Law to determine the voltage at various nodes relative to a common reference point.

#### Node

A connection point shared by two or more components, including all the ideal wire joined to it. Points connected by ideal wire are a single node, even if they are drawn apart on a schematic.

#### Node voltage method

A systematic analysis technique that takes the voltages of the nodes, measured from a reference node, as unknowns and writes KCL equations in terms of them. A circuit with \(n\) nodes needs at most \(n-1\) equations, and each voltage fixed by a source reduces the number of unknowns.

#### Noise floor

The RMS noise level that remains in a system, within a stated bandwidth, when no signal is applied. Signals well below it are masked by the noise. Often expressed in dBV.

#### Non-inverting amplifier

A fundamental op-amp configuration where the signal is applied to the non-inverting (+) input and a voltage divider returns part of the output to the inverting input. Ideal closed-loop gain: \(A_{CL} = 1 + R_f/R_1\), never less than 1. Input impedance is very high (ideally infinite). No phase inversion.

#### Non-Inverting input

The op-amp input marked (+). With the other input held fixed, a signal applied to it appears at the output with the same sign. It is not a power connection and need not be at a positive voltage.

#### Norton equivalent

The simplified representation of a linear circuit as \(I_N\) in parallel with \(R_N\), where \(I_N = V_{Th}/R_{Th}\) is the short-circuit current and \(R_N = R_{Th}\). Preferred form when the load is in parallel with the source network.

#### Norton's theorem

Any linear circuit viewed from two terminals is equivalent to a current source \(I_N\) in parallel with a resistance \(R_N\). \(I_N = I_{sc}\) is the short-circuit current, and \(R_N = R_{Th}\). Norton and Thevenin equivalents are duals related by source transformation.

#### Notch filter

A band-reject filter with a very narrow rejected band (high Q), used to remove one interfering tone such as 60 Hz hum.

#### Octave

A frequency interval whose upper end is twice its lower end; the number of octaves between \(f_1\) and \(f_2\) is \(\log_2(f_2/f_1)\). A slope of −20 dB/decade is approximately −6 dB/octave. The term comes from music.

#### Odd symmetry

A waveform property where \(f(-t) = -f(t)\) — the function has 180° rotational symmetry about the origin. Consequences: DC term \(a_0 = 0\), and all cosine coefficients \(a_n = 0\). Only sine terms remain. A sine wave is the classic odd function. Triangle waves and sawtooth waves passing through zero can exhibit odd symmetry.

#### Ohm's Law

A relationship stating that the voltage across an ohmic (linear) component is directly proportional to the current through it, with the resistance as the constant of proportionality. It does not describe non-ohmic devices, such as diodes, with a single constant resistance. The formula for Ohm's Law is:

\[V = IR\]

where:

- \(V\) is the voltage measured in volts
- \(I\) is the current measured in amps
- \(R\) is the resistance measured in ohms

#### Op-amp bandwidth

The range of frequencies from DC up to the point where the gain has fallen 3 dB, to 70.7% of its low-frequency value. It narrows as the closed-loop gain is increased.

#### Op-amp output

The single op-amp terminal that delivers the amplified voltage, measured from ground. It can source or sink load current, within the output voltage swing and current limits set by the supplies and output stage.

#### Op-amp saturation

The condition in which a circuit asks for more voltage than the op-amp output can supply, so the output stays at its limit. The waveform is clipped and the virtual short no longer holds.

#### Op-amp symbol

A triangle that points toward the output, with an inverting input marked (−), a non-inverting input marked (+) and two power supply terminals. The supply connections are often omitted from schematics but must always be wired.

#### Open circuit

A break in a circuit path that presents theoretically infinite resistance between two points, so no current can flow through that path. A voltage may appear across the open terminals, but the current is zero.

#### Open-loop gain

The gain of the op-amp without any feedback: \(A = V_{out}/(V_+ - V_-)\). Typically 100 dB (100,000×) to 120 dB (1,000,000×) at DC, decreasing with frequency. So large that any input imbalance drives the output to the supply rail — this enormous gain is the raw material that negative feedback tames into precise amplification.

#### Operating Point

The steady-state condition of an electronic device or circuit characterized by specific values of voltage, current, or other relevant parameters under normal operating conditions.

The operating point represents the point on the device's characteristic curve where it functions as intended without any input signal or external influence.

#### Operational Amplifier

A high-gain electronic voltage amplifier with differential inputs and usually a single-ended output, used in various signal processing applications.

#### Oscilloscope

An instrument that displays voltage as a function of time, allowing waveform shape, amplitude, frequency, rise time, and phase relationships to be observed. Essential for dynamic circuit analysis. Modern digital oscilloscopes provide automatic measurements, cursor readouts, and FFT spectrum analysis.

#### Oscilloscope probe

The cable, tip and ground lead that carry a signal from the circuit to the oscilloscope input, adding resistance and capacitance to ground. A 10X probe places 9 MΩ in series with the scope's 1 MΩ input, passing one tenth of the signal and loading the circuit much less than a 1X probe. The channel's attenuation setting must match the probe.

#### Output resistance

The Thevenin resistance \(R_{out}\) seen looking back into a circuit's output port, with independent sources deactivated and dependent sources left active. It can be measured as \(R_{out} = R_L(V_{oc}/V_L - 1)\) if the output behaves linearly. A voltage source should have a low output resistance and a current source a very high one.

#### Overdamped response

The response of a second-order circuit with \(\zeta > 1\) (\(\alpha > \omega_0\)). The characteristic roots are distinct negative real numbers, and the natural response is \(x(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}\); add \(x(\infty)\) for a step response. It approaches the final value slowly, without oscillating.

#### Overleaf

An online LaTeX editor that allows us to write and compile LaTeX documents in a web browser.

In this course, we use Overleaf to convert [CircuiTekZ](#circuitikz) formatted text
to images.

* [Overleaf website](https://www.overleaf.com/)
* See also: [TekZ](#tikz)

#### Parallel Circuit

A circuit configuration where components share the same voltage across them but may carry different currents.

#### Parallel plate capacitor

Two flat, facing conductors of overlap area \(A\), separated by a distance \(d\) with a dielectric between them. When the plates are wide compared with their spacing, \(C = \varepsilon_0 \varepsilon_r A/d\).

#### Parallel resonance

Resonance in a parallel circuit, often called a tank. In the ideal parallel RLC circuit the susceptances of L and C cancel, so the admittance is minimum (equals 1/R), the impedance is maximum and the source current is minimum, while a larger current circulates between L and C. A real coil's winding resistance limits how high the impedance rises.

#### Parallel RLC circuit

An RLC circuit in which the resistor, inductor and capacitor have the same voltage, with damping coefficient \(\alpha = 1/(2RC)\) and natural frequency \(\omega_0 = 1/\sqrt{LC}\). Increasing \(R\) reduces the damping.

#### Parasitic capacitance

Unintended capacitance between any two conductors at different voltages, such as neighboring coil turns, circuit traces or breadboard rows. Usually a few picofarads, it matters when voltages change quickly.

#### Parasitic elements

Unintended electrical characteristics inherent in real components. Capacitors have equivalent series resistance (ESR) and equivalent series inductance (ESL). Inductors have winding resistance and inter-winding capacitance. These parasitics limit high-frequency performance and cause real components to deviate from ideal behavior.

#### Parasitic inductance

The unintended inductance of any current path, including component leads, wires and circuit board traces; roughly 1 nH per millimeter of thin wire. It matters when currents change quickly.

#### Pareto Analysis

Pareto Analysis is a decision-making technique used to prioritize tasks or issues based on the principle that 80% of effects come from 20% of causes. It focuses on identifying the most significant factors in a dataset to optimize resources and efforts.

**Example:** In a circuits course, Pareto Analysis can be applied to FAQs by categorizing the types of questions students frequently ask. For instance, if 80% of the questions come from 20% of the topics---such as Ohm's Law, Kirchhoff's Laws, and Thevenin's Theorem---the instructor could prioritize creating additional resources or tutorials on those key topics to address the majority of student inquiries efficiently.

#### Passband

The range of frequencies that a circuit transmits with little attenuation, usually bounded by the −3 dB points. Signals at its edges are reduced to 70.7% of the peak passband amplitude.

#### Passive filter

A filter built only from resistors, capacitors and inductors, which takes all of its output power from the input signal. It needs no power supply and cannot provide power gain. A first-order RC or RL filter never exceeds a voltage gain of 1 (0 dB), but a lightly damped LC circuit can step voltage up near resonance. Its response is sensitive to source and load resistance.

#### Peak value

The largest magnitude a signal reaches, measured from zero. For a sinusoid centered on zero it equals the amplitude \(V_m\); with a DC offset the two differ.

#### Peak-to-peak value

The difference between the maximum and minimum of a signal, \(V_{pp} = v_{max} - v_{min}\). For any sinusoid \(V_{pp} = 2V_m\), where \(V_m\) is the amplitude; a DC offset does not change it.

#### Percent overshoot

The amount by which an underdamped step response exceeds its final value, as a percentage of that value. For the standard second-order case, such as the series RLC capacitor voltage starting from rest: \(PO = 100\, e^{-\pi\zeta/\sqrt{1-\zeta^2}}\%\), for \(0 < \zeta < 1\). A damping ratio of 0.707 gives about 4.3% overshoot.

#### Period

The shortest time \(T\) after which a periodic signal repeats exactly: \(v(t+T) = v(t)\). Measured in seconds, with \(T = 1/f\).

#### Periodic signal

A signal that repeats exactly after a fixed interval: \(x(t+T) = x(t)\) for all \(t\). The smallest positive such \(T\) is the period, and \(f_0 = 1/T\) is the fundamental frequency. Its spectrum consists of discrete lines at DC and integer multiples of \(f_0\).

#### Phase angle

The angle \(\phi\) in \(V_m\sin(\omega t + \phi)\) that states where in its cycle a sinusoid is at \(t = 0\), relative to the reference \(\sin\omega t\), in degrees or radians. A positive \(\phi\) leads the reference and a negative \(\phi\) lags it; the equivalent time shift is \(\Delta t = (\phi/360^\circ)T\).

#### Phase measurement

The determination of the timing offset between two sinusoids of the same frequency as an angle, \(\phi = (\Delta t / T) \times 360^\circ\). The signal that crosses later lags the reference.

#### Phase response

The angle \(\phi(\omega) = \angle H(j\omega)\) as a function of frequency, indicating the phase shift introduced by the circuit at each frequency. Measured in degrees or radians. Phase shift is important for timing, signal integrity, and stability in feedback systems.

#### Phase shift

The difference in phase between two sinusoids of the same frequency, such as a circuit's output and input: \(\Delta\phi = \phi_{out} - \phi_{in}\). A negative value means the output lags.

#### Phasor

A complex number representing the magnitude and phase angle of a sinusoid of known frequency. For \(v(t) = V_m\cos(\omega t + \phi)\), the phasor is \(\mathbf{V} = V_m\angle\phi = V_m e^{j\phi}\). The angle is referred to a cosine, and the magnitude is the peak value unless marked RMS.

#### Phasor addition

The addition of two sinusoidal signals at the same frequency is accomplished by adding their phasors as complex numbers. Rectangular form: add real and imaginary parts. Polar form: convert to rectangular first. The result gives the amplitude and phase of the combined signal.

#### Phasor diagram

A drawing of several phasors of the same frequency on one complex plane, in which arrow lengths show magnitudes and the angles between arrows show phase differences. Voltage and current arrows use separate length scales. Phasor diagrams can illustrate KVL (voltage phasors around a loop sum to zero) and KCL (current phasors at a node sum to zero).

#### Phasor domain

The algebraic description, also called the frequency domain, in which each sinusoid is replaced by a phasor and component relationships become \(\mathbf{V} = \mathbf{Z}\mathbf{I}\). It applies to linear circuits in sinusoidal steady state at one frequency. A peak phasor \(V_m\angle\phi\) converts back to \(V_m\cos(\omega t + \phi)\).

#### Polar form

Representation of a complex number \(a + jb\) by its magnitude \(r = \sqrt{a^2+b^2}\) and angle \(\theta = \text{atan2}(b, a)\), written \(r\angle\theta\). Useful for multiplication and division: magnitudes multiply or divide, angles add or subtract. Corresponds directly to phasor notation.

#### Poles and zeros

The values of the complex frequency \(s\) at which a transfer function \(H(s)\) grows without bound (poles) or equals zero (zeros). A real left-half-plane pole at \(s = -\omega_p\) lowers the magnitude slope by 20 dB/decade above \(\omega_p\) and contributes −90° of phase; a real left-half-plane zero raises the slope by 20 dB/decade and contributes +90°.

#### Positive feedback

The return of part of the output to the non-inverting (+) input, so that a change in the output pushes the input difference further in the same direction. It is used in oscillators and Schmitt triggers, not to set the gain of a linear amplifier.

#### Potentiometer

A three-terminal variable resistor with an adjustable wiper contact that divides the total resistance. Functions as an adjustable voltage divider. Common uses include volume controls in audio equipment, brightness adjustments, and position sensing.

#### Power

The rate at which electrical energy is transferred or converted, measured in watts (W).

#### Power amplifier

The final stage in an audio signal chain, which takes a line-level signal and delivers the voltage swing and current needed to drive a low-impedance loudspeaker. It provides voltage gain (often 20–30 dB) as well as a very large current gain. Characterized by output power, efficiency, distortion and class (A, B, AB, D).

#### Power dissipation

The conversion of electrical energy into heat in a resistance, at a rate \(P = I^2R = V^2/R\) measured in watts, where \(V\) is the voltage across and \(I\) the current through the resistance.

#### Power factor

The ratio of real power to apparent power, \(PF = P/S\), equal to \(\cos\theta\) for sinusoidal voltage and current, where \(\theta\) is the phase angle between them. Dimensionless, ranging from 0 (purely reactive) to 1 (unity, purely resistive) for passive loads. It is stated as lagging or leading according to whether the current lags or leads the voltage.

#### Power factor correction

The practice of adding reactive elements (usually capacitors) in parallel with inductive loads to bring the power factor closer to unity. Reduces line current and transmission losses without changing the real power delivered. Capacitors supply the reactive power locally, so the utility supply sees a smaller, more resistive load.

#### Power gain

The ratio of the signal power a circuit delivers to its load to the signal power entering its input, \(A_P = P_{out}/P_{in}\), expressed in decibels as \(10\log_{10}(P_{out}/P_{in})\).

#### Power in capacitors

For an ideal capacitor, purely reactive power: current leads voltage by 90°, average power is zero and \(Q = -V_{rms}^2/X_C\). A real capacitor also dissipates \(I_{rms}^2 \times \text{ESR}\) as heat.

#### Power in inductors

For an ideal inductor, purely reactive power: current lags voltage by 90°, average power is zero and \(Q = +V_{rms}^2/X_L\). A real inductor also dissipates power in its winding resistance and core.

#### Power in resistors

The power absorbed by a resistor, which is entirely real. For an ideal resistor on sinusoidal AC it pulses between zero and \(2P\) and averages \(P = V_{rms}^2/R = I_{rms}^2 R\), with \(Q = 0\).

#### Power triangle

A right triangle relating apparent power (hypotenuse), real power (adjacent), and reactive power (opposite): \(S^2 = P^2 + Q^2\). The angle is the power factor angle \(\theta\). Used as a visual aid for power factor correction, showing how adding capacitive power reduces the reactive component.

#### Preamplifier

The first amplifying stage of an audio chain, which raises a weak source signal to line level while adding as little noise and distortion as possible. Its input impedance must be much larger than the source impedance. Microphone preamplifiers commonly offer about 20–60 dB of adjustable gain.

#### Probe compensation

The adjustment of a small trimmer capacitor so that the probe divides all frequencies by the same factor, which requires \(R_{tip}C_{tip} = R_{scope}C_{scope}\). With a square wave, a correct probe shows flat tops, under-compensation rounds the leading corners and over-compensation overshoots. Re-check it when the probe moves to another channel or instrument.

#### Prototyping

The building of a working trial version of a design so that it can be measured and changed before committing to a permanent form.

#### Pulse response

The output of a circuit when its input switches from one level to another, stays there for a duration \(T_p\), and switches back. For a linear circuit starting from rest and a pulse rising from zero: \(y_{pulse}(t) = y_{step}(t) - y_{step}(t - T_p)\).

#### Quality factor

A dimensionless measure of how sharply a circuit resonates, equal to \(2\pi\) times the peak stored energy divided by the energy lost per cycle at resonance. For series RLC, \(Q = \omega_0 L/R\), with \(R\) the total series resistance; for parallel RLC, \(Q = R/(\omega_0 L)\). Also \(Q = f_0/\text{BW} = 1/(2\zeta)\), so higher Q means a narrower bandwidth and less damping.

#### Rail-to-Rail op-amp

An op-amp that operates with input voltages, output voltages or both very close to the two supply rails. Output swing falls farther short of the rails as the load gets heavier.

#### RC charging

The process by which a capacitor's voltage rises toward the source voltage \(V_S\) through a series resistance. Starting uncharged, \(v_C = V_S(1 - e^{-t/RC})\) and the current starts at \(V_S/R\) (capacitor acting as a short circuit), then decays to zero.

#### RC circuit

A circuit containing resistance and capacitance. A first-order RC circuit reduces to one equivalent resistance and one equivalent capacitance, with \(\tau = RC\). In a series circuit charging from zero, \(v_C(t) = V_S(1 - e^{-t/\tau})\); in a source-free discharge, \(v_C(t) = V_0 e^{-t/\tau}\).

#### RC discharging

The process by which a charged capacitor releases its stored energy through a resistance. Voltage decays exponentially: \(V_C(t) = V_0 e^{-t/\tau}\). All energy originally stored in the capacitor is dissipated as heat in the resistor.

#### RC high-pass filter

An RC circuit with series capacitor C and shunt resistor R, with output across the resistor. With an ideal source and no load, \(H(j\omega) = j\omega RC/(1 + j\omega RC)\) and \(f_c = 1/(2\pi RC)\). Used to block DC and reduce low-frequency rumble and hum.

#### RC low-pass filter

An RC circuit with series resistor R and shunt capacitor C, with output across the capacitor. With an ideal source and no load, \(H(j\omega) = 1/(1 + j\omega RC)\) and \(f_c = 1/(2\pi RC)\). A load across the capacitor raises the cutoff and lowers the passband level. Used for anti-aliasing and noise removal.

#### Reactance

The imaginary part \(X\) of impedance \(\mathbf{Z} = R + jX\), measured in ohms, arising from energy stored in electric or magnetic fields and returned to the circuit. Positive \(X\) is inductive (voltage leads current) and negative \(X\) is capacitive (voltage lags). Its value holds only at a stated frequency.

#### Reactive power

The peak rate of the back-and-forth energy exchange between a source and the energy stored in a load: \(Q = V_{rms} I_{rms} \sin\theta\), equal to \(I_{rms}^2 X\) for a series load with net reactance \(X\). Measured in volt-amperes reactive (VAR). Positive for inductive (lagging) loads and negative for capacitive (leading) loads; it does no net work.

#### Real power

The average rate at which energy leaves an electrical circuit as heat, light or mechanical work: \(P = V_{rms} I_{rms} \cos\theta\), measured in watts (W). In a passive circuit it is absorbed only by resistance, including the effective resistance that represents useful work. Residential electric bills are based on real energy in kilowatt-hours.

#### Real vs ideal components

An ideal component has exactly one property, such as pure capacitance. A real component is modeled as that ideal element plus smaller elements representing losses and stray fields, and is limited by voltage, current and temperature ratings.

#### Rectangular form

Representation of a complex number by its real and imaginary parts, \(z = a + jb\); also called Cartesian form. It is convenient for addition and subtraction.

#### Reference node

The node assigned zero potential (ground) in the node voltage method, against which all other node voltages are measured. The choice is arbitrary but conventionally placed at the most connected node or at a marked ground symbol.

#### Resistance

A property of a material or device that opposes the flow of electric current, converting electrical energy into heat. Resistance \(R\) is measured in ohms (Ω), defined by \(R = V/I\). For a cylindrical conductor it depends on resistivity, length, and cross-sectional area.

#### Resistance measurement

The determination of resistance with an ohmmeter, which passes a small known current through the part and reads the resulting voltage. Power must be off, capacitors discharged and parallel paths removed.

#### Resistor

A passive electrical component that opposes the flow of electric current, characterized by its resistance measured in ohms (Ω).

#### Resistor color code

A system of colored bands printed on through-hole resistors that encodes resistance value and tolerance. For a four-band resistor: bands 1 and 2 are the first two digits, band 3 is the multiplier, and band 4 is the tolerance. Gold tolerance band means ±5%, silver means ±10%, brown means ±1%.

#### Resistor tolerance

The allowed deviation of a resistor's actual value from its nominal value, expressed as a percentage. A 1 kΩ resistor with ±5% tolerance has an actual value between 950 Ω and 1050 Ω. Precision circuits require ±1% or better; general-purpose circuits usually accept ±5%.

#### Resonance

The condition in which the inductive and capacitive effects in a circuit cancel, so that its terminals look purely resistive. In an ideal series or parallel RLC circuit this occurs when \(X_L = X_C\), at \(f_0 = 1/(2\pi\sqrt{LC})\).

#### Resonant frequency

The frequency at which the inductive and capacitive reactances are equal, \(f_0 = \omega_0/(2\pi) = 1/(2\pi\sqrt{LC})\) in hertz. There the ideal series RLC impedance is minimum (equals R) and the ideal parallel RLC impedance is maximum. In practical networks with loss inside one branch, the resonant frequency shifts somewhat.

#### Retrieval-Augmented Generation

Retrieval-Augmented Generation (RAG) is a computational methodology that integrates information retrieval mechanisms with generative models to produce content by dynamically accessing and incorporating relevant external data from designated knowledge sources during the generation process.

RAG is an application of the Content Enrichment enterprise integration pattern.

This approach enhances the accuracy, relevance, and contextual appropriateness of the generated output by leveraging retrieved information to inform and guide the generation process.

#### RL circuit

A circuit containing resistance and inductance. A first-order RL circuit reduces to one equivalent resistance and one equivalent inductance, with \(\tau = L/R\). In a series circuit energizing from zero current, \(i_L(t) = (V_S/R)(1-e^{-t/\tau})\); in a source-free decay through a closed path, \(i_L(t) = I_0 e^{-t/\tau}\).

#### RL de-energizing

The decay of inductor current as stored magnetic energy is released into a resistance: \(i_L(t) = I_0 e^{-t/\tau}\), with \(\tau = L/R\) for the total resistance of the decay path. The current keeps its direction and the inductor voltage reverses. Without a path, interrupting the current produces a large voltage spike, so switched coils need a flyback diode or other clamp.

#### RL energizing

The process by which inductor current rises toward its final value \(V_S/R\) when a voltage source is connected. Current starts at 0 (inductor initially open circuit) and rises exponentially. The inductor voltage starts at \(V_S\) and decays to zero.

#### RL high-pass filter

A circuit with a series resistor R and the output taken across an inductor L to ground. With ideal parts and no load, \(H(j\omega) = (j\omega L/R)/(1 + j\omega L/R)\) and \(f_c = R/(2\pi L)\).

#### RL low-pass filter

A circuit with a series inductor L and the output taken across a resistor R to ground. With ideal parts and no load, \(H(j\omega) = 1/(1 + j\omega L/R)\) and \(f_c = R/(2\pi L)\).

#### RLC band-pass filter

A second-order filter using a series or parallel RLC combination that passes a band of frequencies centered on the resonant frequency \(f_0 = 1/(2\pi\sqrt{LC})\). The bandwidth BW = \(f_0/Q = R/(2\pi L)\) for series RLC. Used in radio tuners, audio equalizers, and communications channel selection.

#### RLC circuit

A circuit containing a resistor, inductor, and capacitor. May be arranged in series (same current) or parallel (same voltage). The interplay between L and C causes energy to exchange between magnetic and electric fields, producing potentially oscillatory behavior.

#### RMS power calculation

The use of root-mean-square values to find the average power in a resistor on AC, \(P = I_{rms}^2 R = V_{rms}^2/R\), where \(V_{rms}\) is the voltage across the resistor itself. For a sine wave only, \(V_{rms} = V_m/\sqrt{2}\).

#### RMS value

The root mean square of a periodic signal: the DC value that delivers the same average power to the same resistor. For a sinusoid centered on zero, \(V_{rms} = V_m / \sqrt{2} \approx 0.707 V_m\); with a DC offset, \(V_{rms} = \sqrt{V_{DC}^2 + V_m^2/2}\). Average power: \(P = V_{rms}^2 / R = I_{rms}^2 R\).

#### Roll-off rate

The rate at which the filter magnitude response decreases in the stopband, expressed in dB/decade or dB/octave. Each pole in the transfer function contributes −20 dB/decade; each zero contributes +20 dB/decade. A first-order filter has −20 dB/decade roll-off; a second-order filter has −40 dB/decade.

#### Safety practices

Essential precautions when working with electrical circuits. Key rules: always power off before making connections; use the one-hand rule near live circuits (keep one hand in pocket to prevent chest-crossing current); discharge capacitors before touching; never measure mains voltage without proper high-voltage probes; know the location of the power-off switch before energizing.

#### Second-order circuit

A circuit described by a second-order differential equation, arising when two independent energy storage elements (typically an inductor and a capacitor) are both present. The general form is \(\ddot{x} + 2\alpha\dot{x} + \omega_0^2 x = f(t)\). Solutions can be oscillatory, unlike first-order circuits.

#### Second-order filter

A filter with two independent energy-storing elements, giving a transfer function with two poles. A low-pass or high-pass version approaches 40 dB/decade in its stopband; a band-pass version has skirts that each approach 20 dB/decade. It can exhibit resonance and peaking.

#### Selectivity

The ability of a resonant circuit to distinguish between signals at nearby frequencies. A highly selective circuit has a narrow bandwidth relative to its resonant frequency. Quantified by the quality factor Q: higher Q means greater selectivity. Critical in radio receiver design to separate adjacent stations.

#### Series Circuit

A circuit configuration where components are connected end-to-end, so the same current flows sequentially through each component.

#### Series resonance

Resonance in a series RLC circuit, where \(X_L = X_C\) at \(\omega_0 = 1/\sqrt{LC}\). The impedance is minimum (equals R), the current is maximum and in phase with the source, and the L and C voltages are each \(Q\) times the source voltage and cancel. Whether the circuit passes or rejects \(f_0\) depends on where the output is taken.

#### Series RLC circuit

An RLC circuit in which the resistor, inductor and capacitor carry the same current, with damping coefficient \(\alpha = R/(2L)\) and natural frequency \(\omega_0 = 1/\sqrt{LC}\). Here \(R\) is the total loop resistance.

#### Series-Parallel circuits

A circuit that combines series and parallel connections and is analyzed by replacing each purely series or purely parallel group with its equivalent resistance, then working backward to find individual voltages and currents.

#### Settling time

The time after which a transient response stays within a stated band, typically ±2% or ±5%, of its final value. For a lightly damped second-order step response, \(t_s \approx 4/\alpha = 4/(\zeta\omega_0)\) for the 2% band.

#### Short circuit

A connection of ideally zero resistance between two circuit points, which forces the voltage between them to zero. The current through it is limited only by the rest of the circuit and can be dangerously high. Short circuits can be intentional (as in circuit analysis) or accidental (as in faults).

#### SI units for circuits

The units of the International System of Units used for electrical quantities, including the coulomb (C), ampere (A), volt (V), ohm (Ω), siemens (S), watt (W), joule (J), farad (F) and henry (H).

#### Signal

A function representing the variation of a physical quantity over time or space, conveying information.

#### Signal amplitude

The maximum departure of a periodic signal from its zero or DC reference level; never negative. For a sinusoid it equals \(V_m\) in \(V_{DC} + V_m\sin(\omega t + \phi)\). It differs from the peak value measured from zero when a DC offset is present, and from the peak-to-peak and RMS values.

#### Signal-to-noise ratio

The ratio of the wanted signal power to the noise power, in decibels: \(\text{SNR} = 10\log_{10}(P_{signal}/P_{noise})\). When both RMS voltages are measured at the same point across the same resistance, \(\text{SNR} = 20\log_{10}(V_{signal}/V_{noise})\). A figure is meaningful only with its reference signal level and noise bandwidth.

#### Sinusoidal waveform

A signal that follows a sine or cosine curve: \(v(t) = V_m\sin(\omega t + \phi)\). In steady state, a linear circuit driven by a sinusoid produces sinusoids of the same frequency, changing only amplitude and phase. Practical periodic waveforms can be expressed as sums of sinusoids (Fourier series).

#### Slew rate

The maximum rate at which the op-amp output voltage can change, usually given in V/μs. A sine wave of peak \(V_{peak}\) avoids slew distortion only up to \(f_{max} = SR/(2\pi V_{peak})\). Typical values: 0.5 V/μs for a 741 and 13 V/μs for a TL071.

#### Soldering

The joining of metals with a low-melting alloy that wets both surfaces without melting them, making a permanent electrical and mechanical connection.

#### Source transformation

The replacement of a voltage source in series with a resistance by a current source in parallel with the same resistance, or the reverse, without changing behavior at the terminals. Voltage to current: \(I_N = V_S/R\). Current to voltage: \(V_{Th} = I_N R\). The current arrow points toward the terminal connected to the + side of the voltage source. The two forms differ internally, including in power dissipated.

#### Speaker

A transducer that converts current through a voice coil into cone motion that radiates sound. Its nominal impedance (typically 4, 8 or 16 Ω) varies considerably with frequency. Also called a loudspeaker.

#### Spectrum

A description of a signal by the frequencies it contains, giving the amplitude and phase of each. A periodic signal has a discrete line spectrum at \(0, f_0, 2f_0, 3f_0, \ldots\); a one-time pulse has a continuous spectrum.

#### Spectrum analyzer

An instrument that displays signal amplitude against frequency. Its key settings are center frequency, span, resolution bandwidth and reference level.

#### Steady-State Response

The behavior of a circuit long after an input has been applied, when transient effects have subsided and the response becomes constant or periodic.

#### Step response

A circuit's response to a source that changes suddenly from one constant level to another, usually with no energy stored beforehand.

#### Stopband

A range of frequencies that a circuit attenuates by at least an amount specified by the design, such as 20 dB or 40 dB below the passband. The transition band separates it from the passband.

#### Summing amplifier

An inverting amplifier with multiple input resistors connecting to the summing node at the inverting input. Output: \(V_{out} = -R_f(V_1/R_1 + V_2/R_2 + \cdots)\). If all resistors are equal: \(V_{out} = -(V_1 + V_2 + \cdots)\). Used in audio mixers to combine multiple signals.

#### Supermesh

A technique used in the mesh current method when a current source appears in a branch shared between two meshes. A supermesh bypasses the current source by writing one KVL equation around the outer perimeter of the two meshes, plus a constraint equation from the source current.

#### Supernode

A technique used in the node voltage method when a voltage source connects two non-reference nodes. A supernode encloses both nodes and the source in a single boundary, writing one KCL equation for the combined surface plus a constraint equation from the source voltage.

#### Superposition

A principle stating that in a linear circuit, any voltage or current equals the algebraic sum of the values produced by each independent source acting alone, with dependent sources left active. It does not apply directly to power.

#### Superposition principle

A property of linear circuits stating that any voltage or current is the algebraic sum of the values produced by each independent source acting alone. The other independent sources are deactivated (voltage sources replaced by short circuits, current sources by open circuits), while dependent sources stay active. It does not apply to nonlinear circuits, and powers cannot be superposed.

#### Susceptance

The imaginary part of admittance \(\mathbf{Y} = G + jB\), defined as \(B = -X/|Z|^2\). Capacitive susceptance is positive; inductive susceptance is negative. Susceptance represents the reactive (energy-storage) component of admittance.

#### THD

Total Harmonic Distortion — the RMS sum of all harmonic voltages divided by the RMS voltage of the fundamental: \(\text{THD} = \sqrt{V_2^2 + V_3^2 + V_4^2 + \cdots}/V_1 \times 100\%\). A value depends on the test frequency, output level and load. Whether a given amount is audible depends on the harmonics present and the program material.

#### Thermal noise

Noise generated by random thermal motion of electrons in any resistor at temperature above absolute zero. Also called Johnson-Nyquist noise. RMS noise voltage: \(V_n = \sqrt{4kTRB}\), where k = 1.38×10⁻²³ J/K, T is absolute temperature in kelvin, R is resistance in ohms, and B is bandwidth in Hz. Unavoidable — sets the fundamental noise limit.

#### Thevenin equivalent

The two-element circuit of \(V_{Th}\) in series with \(R_{Th}\) that matches a linear circuit at two terminals, where \(V_{Th} = V_{oc}\), the open-circuit voltage, and \(R_{Th}\) is the resistance seen at the terminals with independent sources deactivated and dependent sources left active. When \(V_{oc}\) and \(I_{sc}\) are not zero, \(R_{Th} = V_{oc}/I_{sc}\).

#### Thevenin's Theorem

A theorem stating that any linear two-terminal circuit of sources and resistances can be replaced by a single voltage source \(V_{Th}\) in series with a single resistance \(R_{Th}\), giving the same terminal voltage and current for any load. It does not describe voltages, currents or power inside the replaced circuit.

#### TikZ

A declarative graphics line-oriented drawing vocabulary for creating vector-based illustrations directly within [LaTeX](#latex) documents.

TikZ (pronounced "tic") provides a syntax for specifying graphics in a programmatic way, allowing for the creation of complex diagrams, plots, and figures that integrate seamlessly with LaTeX's typesetting.

We use the [CircuiTikZ](#circuitikz) package for drawing circuit diagrams in this course.  CircuiTikZ is an extension of the TikZ drawing system that includes
electronic components.

* See also: [LaTeX](#latex)
* See also: [CircuiTikZ](#circuitikz)
* See also: [Overleaf](#overleaf)

#### Time base

The oscilloscope horizontal axis control that sets the time per division (s/div). Setting the time base so that 1–3 complete cycles are visible allows clear period measurement. For a 1 kHz signal (T = 1 ms), a time base of 200 μs/div shows two cycles.

#### Time constant

The parameter \(\tau\), in seconds, that sets the rate of a first-order exponential transient. \(\tau = R_{Th}C\) for RC circuits and \(\tau = L/R_{Th}\) for RL circuits, where \(R_{Th}\) is the resistance seen by the storage element after switching. At \(t = \tau\) the change from initial to final value is 63.2% complete; at \(5\tau\) it is 99.3% complete.

#### Time domain

A way of representing signals as a function of time, showing instantaneous values at each moment. The natural representation for oscilloscope measurements and transient analysis. Complementary to frequency-domain representation via the Fourier transform.

#### Transfer Function

The ratio of the output phasor to the input phasor of a linear circuit, written as a function of angular frequency: \(H(j\omega) = \mathbf{V}_{out}/\mathbf{V}_{in}\). Its magnitude is the gain and its angle is the phase shift. It depends on the source and load connected to the circuit.

#### Transformer

An electrical device that transfers electrical energy between two or more circuits through electromagnetic induction, typically changing voltage levels.

#### Transient Response

The behavior of a circuit immediately after a change in its inputs or conditions, before reaching steady-state.

#### Treble filter

The part of a tone control that boosts or cuts frequencies above roughly 2 to 5 kHz while leaving bass and midrange nearly unaffected. It is a high-frequency shelving filter, not a high-pass filter.

#### Triggering

The rule that tells the oscilloscope when to draw each sweep, so that traces of a repetitive waveform overlap and stand still. It is set by source, level, edge (rising or falling) and mode: Auto sweeps even without a trigger, Normal waits for one and Single captures once.

#### Two-port network

A circuit viewed through two pairs of terminals, an input port and an output port. Four parameters, such as Z-parameters or h-parameters, relate the port voltages \(V_1, V_2\) and currents \(I_1, I_2\), with both currents taken as flowing into the + terminals.

#### Underdamped response

The response of a second-order circuit with \(0 < \zeta < 1\) (\(\alpha < \omega_0\)). The characteristic roots are complex conjugates \(s_{1,2} = -\alpha \pm j\omega_d\), and the natural response \(e^{-\alpha t}(A_1\cos\omega_d t + A_2\sin\omega_d t)\) oscillates with decaying amplitude; add \(x(\infty)\) for a step response, which overshoots.

#### VAR

Volt-Ampere Reactive, the unit of reactive power \(Q\). The separate name shows that these volt-amperes are not converted into heat or work in the load, although the current they require causes losses in wiring and uses equipment capacity. Residential bills are based on kilowatt-hours, but some commercial and industrial tariffs charge for reactive energy or low power factor. Kilovars (kVAR) and megavars (MVAR) are common units.

#### Vector Store

A Vector Store is a specialized data structure used to store and manage high-dimensional vector representations of data, typically derived from large language models (LLMs). It allows for efficient similarity searches by comparing the vectors of different items, enabling the retrieval of the most relevant or semantically similar information based on proximity in vector space.

**Example:** In our circuits course, a vector store can be used to store vector representations of key concepts or questions from course materials. When a student searches for "how to solve for voltage in a parallel circuit," the system can retrieve similar items, such as related questions on current, resistance, or Kirchhoff's Laws, even if the exact terms are not matched. This helps students find conceptually similar resources or FAQs that are most relevant to their queries.

#### Vertical sensitivity

The oscilloscope vertical axis control that sets the voltage per division (V/div). It should be set so the waveform fills much of the screen height without going off it. A sine wave of 1 V peak (2 V peak-to-peak) spans 4 of 8 divisions at 500 mV/div.

#### Virtual ground

A special case of the virtual short where the non-inverting input is at 0 V (ground). The feedback forces the inverting input to also be at 0 V. Current flowing into the summing node at the inverting input must all flow through the feedback resistor, because no current enters the ideal op-amp terminal.

#### Virtual short

The condition \(V_+ = V_-\) that negative feedback maintains between the inputs of a high-gain op-amp while its output is not saturated. It is one of the two golden rules of ideal op-amp analysis. It is not a real short circuit, because no current flows from one input to the other.

#### Volt-ampere

The unit of apparent power, abbreviated VA, equal to one volt times one ampere (RMS). It states the capacity a source or conductor must have and equals watts only at unity power factor. Common multiples are kVA and MVA.

#### Voltage

The electric potential difference between two points, driving current through a circuit, measured in volts (V).

#### Voltage divider

Two resistors in series across a voltage source, with the output taken at their junction. With nothing connected to the output, \(V_{out} = V_{in} \cdot R_2/(R_1 + R_2)\), where \(R_2\) is the resistor connected to ground. A load appears in parallel with \(R_2\) and lowers the output, so the load resistance should be much larger than \(R_2\).

#### Voltage follower

A non-inverting amplifier with 100% feedback (\(R_f = 0\), \(R_1 = \infty\)). Gain = 1 (unity). Output equals input in amplitude and phase. Has very high input impedance and very low output impedance, making it ideal for impedance matching — connecting a high-impedance source to a low-impedance load without signal loss.

#### Voltage gain

The ratio of output voltage to input voltage, \(A_V = V_{out}/V_{in}\), with both measured the same way (peak or RMS). A negative value indicates inversion. In decibels: \(A_V(\text{dB}) = 20\log_{10}|A_V|\), positive for amplification and negative for attenuation.

#### Voltage measurement

The determination of the potential difference between two points, with the meter or probe connected in parallel with the element. For AC signals, state whether the value is peak, peak-to-peak or RMS.

#### Voltage source

An ideal circuit element that maintains a constant voltage across its terminals regardless of the current drawn. Schematically represented as a circle with + and − labels, or as the battery symbol. Real sources have internal resistance that causes terminal voltage to drop under load.

#### Watt

The unit of power in the International System of Units, equal to one joule per second (1 W = 1 J/s).

#### Waveform symmetry

Geometric properties of a periodic waveform that simplify Fourier analysis by eliminating entire classes of coefficients before computation. Even symmetry means \(f(-t) = f(t)\); odd symmetry means \(f(-t) = -f(t)\); half-wave symmetry means \(f(t + T/2) = -f(t)\). Symmetry reduces integration effort significantly.

#### Wire resistance

The resistance of a conductor, given by \(R_{wire} = \rho L / A\), where \(\rho\) is the material's resistivity (Ω·m), \(L\) is the wire length, and \(A\) is the cross-sectional area. Specified by AWG (American Wire Gauge) — lower AWG numbers indicate thicker wire with lower resistance.

#### Wye configuration

A three-terminal resistor arrangement in which three resistors share one common node, radiating outward like a Y or star. Common in three-phase power systems. Equivalent to a delta network through the delta-wye transformation.
