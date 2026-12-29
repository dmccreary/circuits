# Glossary of Terms

## About the Glossary

This glossary of terms is formatted to allow easy linking when a new term is used in a Markdown document.  By typing ```[Term Name](../glossary/#term)``` the
term will autocomplete in the VSCode editor.

We follow the ISO/IEC 11179 guidelines for creating terms and definitions

## List of Terms Used in Circuit Course

#### AC component

The time-varying portion of a signal, obtained by subtracting the DC average. A signal can be decomposed as \(v(t) = V_{DC} + v_{AC}(t)\). Coupling capacitors in amplifiers block the DC component and pass only the AC component to the next stage.

#### AC coupling

An oscilloscope or amplifier input mode that blocks the DC component of a signal, displaying only the AC variations. Achieved with a series capacitor. Useful for observing small AC signals riding on a large DC offset. The low-frequency cutoff is determined by the coupling capacitor and input resistance.

#### Active filter

A filter using op-amps (or other active devices) together with R and C components. Can achieve gains greater than unity, eliminates the need for inductors at audio frequencies, and cascades without loading because of low output impedance. Standard topology at audio frequencies.

#### Admittance

A measure of how easily a circuit or component allows current to flow, equal to the inverse of impedance.

#### Alternating Current

An electric current that periodically reverses direction, typically in a sinusoidal waveform.

* Abbreviation: AC

#### Amplifier gain

The ratio of output signal amplitude to input signal amplitude, expressed in decibels as \(A_v = 20\log_{10}(V_{out}/V_{in})\). For cascaded stages, gains in dB add: \(A_{total} = A_1 + A_2 + \cdots\). This additive property is a primary reason decibels are used throughout audio engineering.

#### Angular frequency

The rate of change of phase for a sinusoidal signal, \(\omega = 2\pi f\) in radians per second (rad/s). Appears naturally in the impedance formulas for capacitors (\(Z_C = 1/(j\omega C)\)) and inductors (\(Z_L = j\omega L\)). Related to period by \(\omega = 2\pi/T\).

#### Apparent power

The total volt-ampere demand seen by the source: \(S = V_{rms} I_{rms}\). Measured in volt-amperes (VA). This determines wire sizing, transformer ratings, and generator capacity, as equipment must carry the full current regardless of power factor. Related to real and reactive power by \(S^2 = P^2 + Q^2\).

#### Audio amplifier

A circuit that increases the power of an audio-frequency signal (approximately 20 Hz–20 kHz). The complete audio signal chain typically includes a preamplifier (voltage gain), signal processing stages (tone control, equalization), and a power amplifier (current gain for speaker drive). Each stage adds gain, potential noise, and potential distortion.

#### Audio distortion

Any unwanted alteration to an audio signal as it passes through a circuit. Causes include nonlinearity (harmonic and intermodulation distortion), clipping (amplitude limiting), frequency response errors (linear distortion), and noise. Distortion degrades audio fidelity and is measured as a percentage or in dB.

#### Audio tone control

A filter circuit that allows the user to boost or cut audio signals in specific frequency regions. Bass tone control boosts or attenuates signals below ~300 Hz (shelving filter). Treble tone control boosts or attenuates signals above ~3 kHz. Used in amplifiers, mixers, and consumer audio equipment.

#### Average power

The time-averaged instantaneous power over one complete cycle, also called real power or active power. For sinusoidal signals: \(P = V_{rms} I_{rms} \cos\theta\), where \(\theta\) is the phase angle between voltage and current. Measured in watts (W). This is the power that does useful work.

#### Band-pass filter

A filter that passes signals within a range of frequencies (the passband) and attenuates signals outside it. Characterized by center frequency \(f_0\), bandwidth BW, and quality factor \(Q = f_0/\text{BW}\). Requires at least second-order (two reactive elements). Used in radio receivers, audio equalizers, and communications.

#### Bandwidth

The range of frequencies over which a circuit or system operates effectively, usually defined by the frequencies at which performance drops below a certain level.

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

#### Bode plot

A pair of graphs on logarithmic frequency axes showing magnitude response (in dB) and phase response (in degrees) versus log frequency. Named after Bell Labs engineer Hendrik Bode. Uses logarithmic scaling to compress wide frequency ranges and straight-line (asymptotic) approximations to simplify sketching.

#### Branch

A single circuit element (or group of elements in series) connected between two nodes. The number of branches, nodes, and loops in a network are related by Euler's formula for planar graphs: \(b = l + n - 1\).

#### Breadboard

A solderless prototyping board with spring-clip contacts arranged in a grid. Components are inserted and connected by plugging leads into the holes. The horizontal rows are typically connected in groups of 5; the vertical bus rails run the full length. High-frequency performance is limited by parasitic capacitance (~2 pF/hole).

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

When capacitors are connected in series, the equivalent capacitance is smaller than any individual value, following the reciprocal formula: \(1/C_{eq} = 1/C_1 + 1/C_2 + \cdots\). For two capacitors: \(C_{eq} = C_1 C_2/(C_1+C_2)\). Series combination increases the effective plate separation and voltage rating.

#### Characteristic equation

The algebraic equation derived from the second-order differential equation by assuming a solution of the form \(e^{st}\): \(s^2 + 2\alpha s + \omega_0^2 = 0\). Its two roots \(s_1, s_2 = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}\) determine the form and character of the response.

#### Circuit debugging

The systematic process of finding and correcting faults in a circuit that does not behave as designed. A structured approach: check power and ground first, then verify voltages at key nodes, compare measurements to calculated predictions, isolate the misbehaving section, and check components individually. Avoid random changes without a hypothesis.

#### Circuit topology

The study of how circuit elements are interconnected, independent of component type or value. Topological properties determine the number of independent KCL and KVL equations: a circuit with \(n\) nodes and \(m\) meshes has \(n-1\) independent KCL equations and \(m\) independent KVL equations.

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

The distortion that occurs when a signal's amplitude exceeds the output voltage swing limit of an amplifier or system. The output waveform is "clipped" flat at the supply rails, converting smooth waveform peaks into flat plateaus. Clipping is severe nonlinear distortion that generates strong odd harmonics and is readily audible as harshness or buzzing.

#### Closed-loop gain

The actual gain of an op-amp circuit with negative feedback applied, determined by the external resistor network. For an inverting amplifier: \(A_{CL} = -R_f/R_1\). For a non-inverting amplifier: \(A_{CL} = 1 + R_f/R_1\). Independent of the open-loop gain, making circuits repeatable and stable.

#### CMRR

Common Mode Rejection Ratio — the ratio of the differential gain to the common-mode gain, expressed in dB. \(\text{CMRR} = 20\log_{10}(A_{diff}/A_{cm})\). Ideal op-amp has infinite CMRR; real op-amps have 60–100+ dB. Higher CMRR means better rejection of noise that appears equally on both inputs.

#### Complete response

The sum of the natural and forced responses: \(x(t) = x_n(t) + x_f(t)\). Equivalently, using the universal formula: \(x(t) = x(\infty) + [x(0) - x(\infty)]e^{-t/\tau}\). The complete response satisfies both the initial conditions and the final steady state.

#### Complex impedance

The full complex representation of impedance \(\mathbf{Z} = R + jX\), combining resistive dissipation (R) and reactive energy storage (X) in a single complex number. Allows all DC circuit analysis techniques (Ohm's law, KCL, KVL, series/parallel combinations, mesh and node analysis) to be applied directly to AC circuits.

#### Complex number

A number with real and imaginary parts, written \(z = a + jb\) (rectangular form) or \(r\angle\theta\) (polar form), where \(j = \sqrt{-1}\). Essential for phasor analysis: the imaginary unit captures the 90° phase shifts introduced by capacitors and inductors. Euler's formula links the two forms: \(e^{j\theta} = \cos\theta + j\sin\theta\).

#### Complex power

A complex number that unifies real and reactive power: \(\mathbf{S} = P + jQ = \mathbf{V}_{rms} \mathbf{I}_{rms}^*\), where \(\mathbf{I}^*\) is the complex conjugate of the current phasor. The magnitude \(|\mathbf{S}| = S\) is the apparent power. Complex power makes AC power calculations as elegant as DC calculations.

#### Component power rating

The maximum power a component can safely dissipate as heat without damage, measured in watts. Common resistor ratings are 1/8 W, 1/4 W, 1/2 W, and 1 W. Exceeding the power rating causes overheating, discoloration, and failure.

#### Conductance

The reciprocal of resistance, \(G = 1/R\), measuring how easily current flows through an element. The SI unit is the siemens (S). Conductances in parallel add directly, which can simplify analysis of parallel networks.

#### Conjugate impedance matching

The AC extension of maximum power transfer: maximum power delivered to a load when the load impedance is the complex conjugate of the source impedance, i.e., \(Z_L = Z_{Th}^*\). Ensures resistive parts are equal and reactive parts cancel, maximizing real power transfer.

#### Conventional current

The agreed-upon convention in circuit analysis where positive current flows from the positive terminal of a source, through the external circuit, to the negative terminal — opposite to the physical direction of electron flow. Conventional current direction is used in all standard circuit laws.

#### Corner frequency

Another term for cutoff frequency, named for its role as the "corner" in the asymptotic Bode approximation where the slope changes from 0 dB/decade to −20 dB/decade. Multiple poles and zeros produce multiple corners that progressively increase the roll-off slope.

#### Coulomb

The SI unit of electric charge, symbol C. One coulomb is the amount of charge transported by a current of one ampere in one second. One coulomb equals approximately \(6.242 \times 10^{18}\) elementary charges (protons or electrons).

#### Crest factor

The ratio of the peak value to the RMS value of a waveform: \(CF = V_m/V_{rms}\). For a pure sinusoid: \(CF = \sqrt{2} \approx 1.414\). Indicates how "peaky" a signal is relative to its average power. Important for amplifier and equipment headroom calculations.

#### Critically damped response

The response when \(\zeta = 1\) (or \(\alpha = \omega_0\)). The two characteristic roots are equal: \(s_{1,2} = -\alpha\). Response: \(x(t) = (A_1 + A_2 t)e^{-\alpha t}\). Settles to the final value faster than overdamped without oscillating — the fastest non-oscillatory response.

#### Current

The flow of electric charge through a conductor, measured in amperes (A).

#### Current divider

Two resistors in parallel connected to a current source, where the current splits inversely proportional to resistance. For two parallel resistors: \(I_1 = I_{total} \cdot R_2/(R_1 + R_2)\). More current flows through the lower resistance.

#### Current source

An ideal circuit element that maintains a constant current through itself regardless of the voltage across its terminals. Schematically represented as a circle with an arrow. Used to model transistor behavior and certain biasing configurations.

#### Cutoff frequency

The frequency at which the filter output power falls to half the passband power (−3 dB), or equivalently the output voltage falls to \(1/\sqrt{2} \approx 0.707\) of the passband value. Also called the half-power frequency or corner frequency. For a first-order RC filter: \(f_c = 1/(2\pi RC)\).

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

A logarithmic unit for expressing power or amplitude ratios. Power ratio: \(dB = 10\log_{10}(P_2/P_1)\). Voltage ratio: \(dB = 20\log_{10}(V_2/V_1)\). A 3 dB increase corresponds to doubling power; −3 dB means half power (0.707 times voltage). The logarithmic scale compresses large dynamic ranges into manageable numbers.

#### Decibels in audio

The standard unit for expressing audio signal levels, gains, and losses. \(0\text{ dBV} = 1\text{ V RMS}\) is the consumer reference. \(0\text{ dBu} = 0.775\text{ V RMS}\) (\(= 1\text{ mW}\) into 600 Ω) is the professional reference. Voltage ratios: \(20\log_{10}(V_2/V_1)\). 6 dB ≈ double voltage; 20 dB = 10× voltage; 40 dB = 100× voltage.

#### Delta configuration

A three-terminal resistor arrangement in which three resistors are connected end-to-end in a triangle (Δ shape). Used in three-phase power systems and as an intermediate form in delta-wye transformation.

#### Delta-wye transformation

A technique for converting a delta (Δ) resistor network to an equivalent wye (Y) network, or vice versa. The transformation formulas are \(R_Y = R_{\Delta,\text{adj}} \cdot R_{\Delta,\text{adj}} / \sum R_\Delta\) for delta-to-wye, enabling simplification of circuits that cannot be reduced by series/parallel rules alone.

#### Dependency Graph

A directed graph representing dependencies of several objects towards each other. Items such as Concepts are represented as nodes and the items they depend upon are represented by arcs between the nodes.

By convention, foundational

#### Dependent source

A voltage or current source whose output is controlled by a voltage or current elsewhere in the circuit. Drawn as a diamond shape. There are four types: VCVS, VCCS, CCVS, and CCCS. Models transistor and op-amp behavior in circuit analysis.

#### Derating

The engineering practice of operating a component at a fraction of its maximum rated value to improve reliability and extend lifespan. A common rule is to derate to 50–70% of the rated maximum. If a calculation shows 0.4 W dissipation, a 1 W resistor should be used instead of a 0.5 W unit.

#### Difference amplifier

A four-resistor op-amp circuit that amplifies the difference between two input signals while rejecting common-mode signals. With matched resistors: \(V_{out} = (R_f/R_1)(V_2 - V_1)\). Used for differential signal amplification and common-mode interference rejection.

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

#### Equivalent resistance

The single resistance value that, when substituted for a network, produces the same terminal voltage-current relationship as the original network. Found by combining resistors using series/parallel rules, delta-wye transformations, or by applying a test source to the terminals.

#### Euler's formula

The fundamental relationship linking exponential and trigonometric functions: \(e^{j\theta} = \cos\theta + j\sin\theta\). Allows sinusoidal functions to be represented as the real part of complex exponentials, which is the mathematical foundation for phasor analysis.

#### Even symmetry

A waveform property where \(f(-t) = f(t)\) — the function is a mirror image about the vertical axis. Consequence: all sine coefficients \(b_n = 0\). Only cosine terms remain in the Fourier series. A cosine wave is the classic even function. Waveforms symmetric about a peak exhibit even symmetry.

#### Exponential response

The universal form of the first-order transient: \(x(t) = x(\infty) + [x(0) - x(\infty)]e^{-t/\tau}\), where \(x(0)\) is the initial value, \(x(\infty)\) is the final value, and \(\tau\) is the time constant. This single equation describes charging, discharging, energizing, and de-energizing for any first-order circuit.

#### Falstad

An open-source circuit editor and simulator that runs within a web browser.

Falstad was originally written in Java and converted to run in JavaScript.
Although Falstad has a rich functionality, it is a large and complex system
that can be difficult to integrate with our prompt enrichment architecture.

* [Falstad CircuitJS Website](https://falstad.com/circuit/circuitjs.html)
* [Sharpie 7 CircuitJS1 Github Repo](https://github.com/sharpie7/circuitjs1) - current GitHub rep

#### Field Effect Transistor

A transistor that controls the flow of current through a semiconductor channel between source and drain terminals by using an electric field generated by a voltage applied to a gate terminal.

#### Filter design

The process of selecting topology and calculating component values to meet a frequency-response specification. Given a target cutoff frequency \(f_c\), resonant frequency \(f_0\), and quality factor Q, design equations yield R, L, C values: \(f_c = 1/(2\pi RC)\), \(Q = f_0/\text{BW} = \omega_0 L/R\).

#### Filter order

The number of poles in the transfer function's denominator, equal to the number of independent reactive elements (capacitors plus inductors). A first-order filter has one pole; a second-order filter has two poles. Higher-order filters have steeper roll-off: an nth-order filter rolls off at −20n dB/decade.

#### Final conditions

The values of voltages and currents as \(t \to \infty\) in the new steady state. For DC sources: capacitors are open circuits (no current), inductors are short circuits (no voltage). Final conditions define the target that the exponential response approaches asymptotically.

#### First-order filter

A filter with exactly one reactive element (one capacitor or one inductor), producing a transfer function with a single pole. Magnitude rolls off at −20 dB/decade in the stopband with a maximum phase shift of 90°. The simplest building blocks for audio and signal processing: RC low-pass, RC high-pass, RL low-pass, RL high-pass.

#### Forced response

The component of the circuit response due to the applied sources, with zero initial energy storage. For a DC source, the forced response is the constant DC steady-state value. It is the particular solution to the circuit differential equation.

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

#### Frequency response

The description of how a circuit's output amplitude and phase vary as a function of input frequency. For linear circuits, a sinusoidal input at frequency f always produces a sinusoidal output at the same frequency f — only the amplitude and phase differ. The complete frequency response is captured by the transfer function \(H(j\omega)\).

#### Frequency spectrum

The graphical or mathematical representation of a signal's Fourier components plotted versus frequency. The amplitude spectrum shows \(|c_n|\) vs. \(nf_0\); the phase spectrum shows \(\angle c_n\) vs. \(nf_0\). The frequency spectrum reveals which frequencies carry the signal's energy and at what relative strengths.

#### Frequently Asked Question

A Frequently Asked Question (FAQ) is a commonly raised inquiry about a specific topic, usually compiled in a list, with the goal of providing clear and accessible answers. FAQs help address recurring concerns or misunderstandings and streamline communication by preemptively answering common questions.

**Example:** In a circuits course, analyzing FAQs can help instructors determine which topics need additional emphasis or clarification. If a majority of FAQs revolve around "How to calculate total resistance in a parallel circuit?", this indicates that students are struggling with that concept, and the instructor might prioritize additional lessons, examples, or tutorials on parallel circuits to improve understanding.

In this course, we use a variety of LLM and statistical tools such as log-file access and search logs to find out what the most frequently asked questions are.

#### Function generator

An instrument that produces standard periodic waveforms (sine, square, triangle, sawtooth) at programmable frequencies, amplitudes, and offsets. Used to inject test signals into circuits. Frequency range typically covers DC to 1–100+ MHz. Sweep modes enable frequency response testing.

#### Fundamental frequency

The lowest frequency component in a periodic signal's Fourier series, equal to the reciprocal of the period: \(f_0 = 1/T\), \(\omega_0 = 2\pi f_0\). All other components (harmonics) are integer multiples of \(f_0\). Determines the perceived pitch of a musical tone.

#### Gain-bandwidth product

A constant for a given op-amp: \(\text{GBW} = A_{OL} \times f\). As closed-loop gain increases, bandwidth decreases proportionally. For a 741 op-amp with GBW = 1 MHz, a closed-loop gain of 100 limits bandwidth to 10 kHz. Higher-speed op-amps have GBW of hundreds of MHz to GHz.

#### GraphRAG

A knowledge management architecture that combines graph-based data structures such as knowledge graphs and [Retrieval-Augmented Generation](#retrieval-augmented-generation) (RAG) techniques to enhance information retrieval and content generation tasks and minimize hallucination errors.

GraphRAG is particularly effective in applications requiring the synthesis of complex, interconnected information, such as knowledge graphs, semantic networks, and relational databases. GraphRAG facilitates more nuanced and informed generation by utilizing the underlying graph-structured information during the retrieval process, enabling more sophisticated and contextually appropriate outcomes in areas like natural language processing, data analysis, and artificial intelligence-driven applications.

In our circuits course, we combine retrieval of similar concepts from our circuits knowledge graph with generative AI to create customized artifacts such as lesson plans and custom circuits.

#### Ground

A reference point in an electrical circuit with zero voltage potential, serving as the common return path for electric current and the baseline for voltage measurements.

In general, voltage to a point in a circuit is measured relative to the ground.

#### Half-power point

The frequency at which output power is exactly half the passband power: \(|H| = 1/\sqrt{2}\), or \(|H|_{dB} = -3\text{ dB}\). Defines the boundary between passband and stopband for first-order filters. For a two-sided (band-pass) filter, there are upper and lower half-power frequencies defining the bandwidth.

#### Half-wave symmetry

A waveform property where the negative half-cycle is the mirror of the positive half-cycle: \(f(t + T/2) = -f(t)\). Consequence: all even harmonics are zero — only odd harmonics (\(n = 1, 3, 5, \ldots\)) are present. Square waves and triangle waves with no DC offset both exhibit half-wave symmetry.

#### Harmonic content

The set of harmonic amplitudes and phases that characterize a periodic waveform's frequency composition. Determined by computing the Fourier coefficients \(a_n\) and \(b_n\). Rich harmonic content produces complex, colorful timbres (saxophone, violin); sparse harmonic content produces pure, simple tones (flute, tuning fork).

#### Harmonic distortion

Distortion produced when a circuit's nonlinearity creates output components at harmonics of the input frequency (2f, 3f, 4f, ...). A pure sine wave input produces a distorted output containing harmonics. Total harmonic distortion (THD) is the RMS sum of all harmonic amplitudes divided by the fundamental amplitude, expressed as a percentage.

#### Harmonics

Sinusoidal frequency components at integer multiples of the fundamental frequency: \(2f_0\) (2nd harmonic), \(3f_0\) (3rd harmonic), etc. The relative amplitudes of harmonics determine the timbre (tonal color) of a sound. A pure sine wave has only the fundamental; a square wave contains odd harmonics only; a sawtooth wave contains all harmonics.

#### Headroom

The difference in decibels between the operating signal level and the clipping level (maximum undistorted output). Expressed as a positive number of dB. Higher headroom means the system can handle transient peaks without distortion. Professional audio equipment typically has 18–24 dB of headroom above 0 dBu.

#### High-pass filter

A filter that passes signals above the cutoff frequency and attenuates signals below it. Transfer function approaches unity at high frequency and falls off below \(f_c\). An RC high-pass filter takes output across the resistor: \(H(j\omega) = j\omega RC/(1 + j\omega RC)\). Used to remove DC offset and low-frequency hum.

#### Hyperpersonalization

Hyperpersonalization is the process of using advanced data analytics and AI technologies to create highly individualized content or experiences by analyzing real-time and historical user data. In the context of educational content generation, hyperpersonalization adapts lessons, materials, and assessments based on the unique needs, performance, and preferences of each student, enhancing the learning process.

**Example:** If a student in a circuits course struggles with questions on "series circuits" in a prior week's quiz, hyperpersonalization can automatically generate a custom lesson plan focusing on this topic. The lesson could include targeted tutorials, interactive simulations, and additional practice problems that address the student's specific areas of difficulty, ensuring more focused and effective learning.

#### Ideal op-amp

A simplified model with three ideal properties: infinite open-loop gain (\(A \to \infty\)), infinite input impedance (\(Z_{in} \to \infty\)), and zero output impedance (\(Z_{out} \to 0\)). With negative feedback, these properties produce the two golden rules: virtual short and no input current. The ideal model is accurate for most audio-frequency designs.

#### Impedance

The total opposition a circuit presents to alternating current, comprising both resistance and reactance, measured in ohms (Ω).

#### Impedance triangle

A right triangle relating resistance, reactance, and impedance magnitude: \(|Z|^2 = R^2 + X^2\). The angle \(\theta = \arctan(X/R)\) is the phase angle between current and voltage. Positive \(\theta\) indicates inductive; negative indicates capacitive.

#### Inductance

A measure of a coil's ability to store energy in a magnetic field, opposing changes in current. Defined by \(v = L\, di/dt\), measured in henrys (H). For a solenoid: \(L = \mu_0 \mu_r N^2 A / \ell\). An inductor passes DC freely (zero voltage drop at constant current) but opposes instantaneous current changes.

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

The values of capacitor voltage and inductor current at the instant of switching (\(t = 0^+\)). These must be determined before applying the exponential response formula. Since capacitor voltage and inductor current cannot change instantaneously, \(V_C(0^+) = V_C(0^-)\) and \(I_L(0^+) = I_L(0^-)\).

#### Input resistance

The resistance seen looking into the input terminals of a circuit or device, equal to the ratio of input voltage to input current. High input resistance is desirable for voltage amplifiers to avoid loading the source signal.

#### Instantaneous power

The power at any specific instant in an AC circuit: \(p(t) = v(t) \cdot i(t)\). For sinusoidal signals, instantaneous power has two components: a constant term (average power) and an oscillating term at twice the signal frequency. The instantaneous power can go negative, meaning energy flows back to the source from reactive elements.

#### Intermodulation distortion

Distortion produced when two or more signals at different frequencies pass through a nonlinear circuit, creating sum and difference frequency products (\(f_1 + f_2\), \(f_1 - f_2\), \(2f_1 - f_2\), etc.) that were not present at the input. IMD is particularly objectionable because these products fall at non-harmonic frequencies, sounding discordant against the original signals.

#### Inverting amplifier

A fundamental op-amp configuration with input through \(R_1\) and feedback through \(R_f\), with the non-inverting input at ground. Closed-loop gain: \(A_{CL} = -R_f/R_1\). The negative sign indicates phase inversion. Input impedance is \(R_1\). Versatile and commonly used in audio signal processing.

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

#### Loading effect

The change in circuit behavior that occurs when a load is connected to a source or intermediate stage. Loading reduces the output voltage of a voltage divider or amplifier by forming a parallel path with the source impedance. Avoided by designing source impedance much lower than load impedance.

#### Loading error

The systematic measurement error that occurs when the measuring instrument's impedance is not much greater than the source impedance being measured. A voltmeter with 10 MΩ input impedance connected across a 1 MΩ resistor in a voltage divider loads the circuit and reduces the measured voltage below its true value. Always consider the measurement instrument's impedance.

#### Loop

Any closed path through a circuit, starting and ending at the same node, regardless of how many elements are traversed. KVL applies to every loop. A circuit may have many loops, but only some are independent.

#### Low-pass filter

A filter that passes signals below the cutoff frequency and attenuates signals above it. Transfer function approaches unity at DC and falls off above \(f_c\). An RC low-pass filter has the output taken across the capacitor: \(H(j\omega) = 1/(1 + j\omega RC)\). Used to remove high-frequency noise and interference.

#### Magnitude response

The absolute value of the transfer function \(|H(j\omega)|\) as a function of frequency, indicating how much the circuit amplifies or attenuates signals at each frequency. Usually expressed in decibels: \(|H|_{dB} = 20\log_{10}|H|\). Values above 0 dB represent gain; below 0 dB represent attenuation.

#### Maximum power transfer

The condition under which a load receives maximum power from a source network: load resistance must equal the Thevenin resistance of the source network (\(R_L = R_{Th}\)). Maximum power is \(P_{max} = V_{Th}^2 / (4 R_{Th})\). At this condition, efficiency is 50% — equal power is dissipated in the source and load.

#### Mesh

A loop that contains no smaller loops within it — the minimal loop of a planar circuit. Mesh analysis assigns one unknown current to each mesh, making it the basis of the mesh current method.

#### Mesh Analysis

A circuit analysis technique using Kirchhoff's Voltage Law to determine unknown currents in the meshes (loops) of a planar circuit.

#### Mesh current method

A systematic analysis technique that assigns a circulating current variable to each mesh and writes KVL equations in terms of those mesh currents. Requires \(m\) equations for a circuit with \(m\) meshes. Preferred when there are few meshes relative to nodes.

#### Metaphors and Stories

An approach to teaching that leverages the storytelling part of our brains.

#### MOSFET

A type of [field-effect transistor](#field-effect-transistor) in which the conductivity of a semiconductor channel is controlled by the voltage applied to a gate electrode that is insulated from the channel by a thin oxide layer.

MOSFET is an abbreviation for a Metal Oxide Semiconductor Field Effect Transistor.

#### Multimeter

A multi-function test instrument (DMM — digital multimeter) that measures voltage, current, resistance, and often capacitance, frequency, diode voltage, and continuity. Voltage measurement: connected in parallel with high impedance (~10 MΩ). Current measurement: inserted in series with low impedance. Resistance: measured with power off.

#### Mutual inductance

The property by which current changing in one inductor induces a voltage in a nearby inductor through their shared magnetic flux. Quantified by \(M\) in henrys. Voltage induced: \(v_{12} = M\, di_1/dt\). The coupling coefficient \(k = M / \sqrt{L_1 L_2}\) ranges from 0 (no coupling) to 1 (perfect coupling).

#### Natural frequency

The undamped natural frequency \(\omega_0 = 1/\sqrt{LC}\) in radians per second. It depends only on the inductance and capacitance, not on resistance. It represents the frequency at which the circuit would oscillate with no energy loss (zero resistance). Equal for both series and parallel RLC configurations.

#### Natural response

The component of the circuit response due to the initial energy stored in the circuit (initial capacitor voltage or inductor current), with all independent sources set to zero. Always an exponentially decaying function: \(x_n(t) = A e^{-t/\tau}\). It represents the circuit releasing its stored energy.

#### Negative feedback

A configuration where a fraction of the output signal is fed back to the inverting input (−) of the op-amp. This reduces the effective gain but makes the circuit stable, accurate, and predictable. Negative feedback is the mechanism that gives op-amps their utility: it forces \(V_+ \approx V_-\) (virtual short), making the circuit depend only on external passive components.

#### Nodal Analysis

A circuit analysis method using Kirchhoff's Current Law to determine the voltage at various nodes relative to a common reference point.

#### Node

A point in a circuit where two or more components are connected.

#### Node voltage method

A systematic analysis technique that assigns voltage variables to each non-reference node and writes KCL equations in terms of those voltages. Requires \(n-1\) equations for a circuit with \(n\) nodes. Particularly efficient when there are few nodes relative to branches.

#### Noise floor

The minimum detectable signal level in a system, determined by thermal noise, circuit noise, and electromagnetic interference. All signals below the noise floor are masked and unrecoverable. Expressed as a power level (dBm) or voltage density (nV/√Hz). Lowering the noise floor requires better components and careful layout.

#### Non-inverting amplifier

A fundamental op-amp configuration where the signal is applied to the non-inverting (+) input and the feedback network connects between output and inverting input. Closed-loop gain: \(A_{CL} = 1 + R_f/R_1\). Very high input impedance (approaching the op-amp's differential input impedance). No phase inversion.

#### Norton equivalent

The simplified representation of a linear circuit as \(I_N\) in parallel with \(R_N\), where \(I_N = V_{Th}/R_{Th}\) is the short-circuit current and \(R_N = R_{Th}\). Preferred form when the load is in parallel with the source network.

#### Norton's theorem

Any linear circuit viewed from two terminals is equivalent to a current source \(I_N\) in parallel with a resistance \(R_N\). \(I_N = I_{sc}\) is the short-circuit current, and \(R_N = R_{Th}\). Norton and Thevenin equivalents are duals related by source transformation.

#### Octave

A twofold change in frequency. Equivalent to \(\log_2(2) = 1\) octave. Roll-off can also be expressed in dB/octave: −6 dB/octave equals −20 dB/decade. The term is borrowed from music, where each octave doubles frequency.

#### Odd symmetry

A waveform property where \(f(-t) = -f(t)\) — the function has 180° rotational symmetry about the origin. Consequences: DC term \(a_0 = 0\), and all cosine coefficients \(a_n = 0\). Only sine terms remain. A sine wave is the classic odd function. Triangle waves and sawtooth waves passing through zero can exhibit odd symmetry.

#### Ohm's Law

A fundamental relationship stating that the voltage across a conductor equals the product of the current flowing through it and its resistance.  The
formula for Ohm's Law is:

$$
V = IR
$$

where:

- $V$ is the voltage measured in volts
- $I$ is the current measured in amps
- $R$ is the resistance measured in ohms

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

A coaxial cable assembly with a tip that connects to the circuit and a BNC connector at the scope input. Standard 10× probes have a 9 MΩ series resistor that divides the signal by 10, reducing the probe's capacitive loading on the circuit. The oscilloscope automatically compensates by scaling the display by 10.

#### Output resistance

The Thevenin resistance seen looking back into the output terminals of a circuit, with internal sources active. Low output resistance is desirable to drive loads without voltage droop. Equal to the Thevenin resistance of the output port.

#### Overdamped response

The response when \(\zeta > 1\) (or \(\alpha > \omega_0\)). Both characteristic roots are real and negative. The response decays without oscillation as the sum of two decaying exponentials: \(x(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}\). Slow and sluggish — resistance dominates.

#### Overleaf

An online LaTeX editor that allows us to write and compile LaTeX documents in a web browser.

In this course, we use Overleaf to convert [CircuiTekZ](#circuitikz) formatted text
to images.

* [Overleaf website](https://www.overleaf.com/)
* See also: [TekZ](#tikz)

#### Parallel Circuit

A circuit configuration where components share the same voltage across them but may carry different currents.

#### Parallel resonance

The condition in a parallel RLC circuit where the susceptances of the inductor and capacitor cancel: \(B_L = B_C\). At resonance, the admittance is minimum (equals 1/R), the impedance is maximum, and the circuit presents a very high impedance at \(f_0\). Used in tank circuits and RF filters.

#### Parasitic elements

Unintended electrical characteristics inherent in real components. Capacitors have equivalent series resistance (ESR) and equivalent series inductance (ESL). Inductors have winding resistance and inter-winding capacitance. These parasitics limit high-frequency performance and cause real components to deviate from ideal behavior.

#### Pareto Analysis

Pareto Analysis is a decision-making technique used to prioritize tasks or issues based on the principle that 80% of effects come from 20% of causes. It focuses on identifying the most significant factors in a dataset to optimize resources and efforts.

**Example:** In a circuits course, Pareto Analysis can be applied to FAQs by categorizing the types of questions students frequently ask. For instance, if 80% of the questions come from 20% of the topics---such as Ohm's Law, Kirchhoff's Laws, and Thevenin's Theorem---the instructor could prioritize creating additional resources or tutorials on those key topics to address the majority of student inquiries efficiently.

#### Passive filter

A filter built exclusively from passive components (resistors, capacitors, inductors) without active devices (transistors, op-amps). Maximum gain is unity (0 dB). Inductors at audio frequencies are large and expensive, making passive filters less popular than active designs for audio applications.

#### Peak-to-peak value

The total voltage swing of a periodic signal from its maximum positive value to its maximum negative value: \(V_{pp} = 2V_m\) for a symmetric sinusoid. Measured directly on an oscilloscope. Useful for assessing signal swing versus supply rails.

#### Percent overshoot

In an underdamped step response, the amount by which the response exceeds its final value, expressed as a percentage. Related to damping ratio by \(\%\text{OS} = 100\, e^{-\pi\zeta/\sqrt{1-\zeta^2}}\). A damping ratio of \(\zeta = 0.707\) gives approximately 4.3% overshoot.

#### Periodic signal

A signal that repeats the same pattern at regular intervals: \(f(t+T) = f(t)\) for all \(t\), where \(T\) is the period. Characterized by frequency \(f = 1/T\). The power spectrum of a periodic signal consists of discrete lines at multiples of the fundamental frequency.

#### Phase angle

The horizontal shift of a sinusoidal signal relative to a reference, measured in degrees or radians. A signal \(v(t) = V_m \sin(\omega t + \phi)\) leads a reference by \(\phi\) radians. Phase relationships between voltage and current determine power factor and energy storage versus dissipation.

#### Phase response

The angle \(\phi(\omega) = \angle H(j\omega)\) as a function of frequency, indicating the phase shift introduced by the circuit at each frequency. Measured in degrees or radians. Phase shift is important for timing, signal integrity, and stability in feedback systems.

#### Phasor

A complex number representing the magnitude and phase angle of a sinusoidal function, used to simplify calculations in AC circuit analysis.

#### Phasor addition

The addition of two sinusoidal signals at the same frequency is accomplished by adding their phasors as complex numbers. Rectangular form: add real and imaginary parts. Polar form: convert to rectangular first. The result gives the amplitude and phase of the combined signal.

#### Phasor diagram

A graphical representation of multiple phasors on the complex plane, showing their relative magnitudes and phase angles. Phasor diagrams make phase relationships between voltages and currents visually apparent. Commonly used to illustrate KVL (voltage phasors sum to zero) and KCL (current phasors sum to zero).

#### Phasor domain

The frequency-domain representation in which time-domain sinusoidal signals are replaced by phasors and component V-I relationships become algebraic: \(\mathbf{V} = \mathbf{Z}\mathbf{I}\). All linear circuit analysis methods apply in the phasor domain. Converting back to time domain: multiply by \(e^{j\omega t}\) and take the real part.

#### Polar form

Representation of a complex number by its magnitude \(r = \sqrt{a^2+b^2}\) and angle \(\theta = \arctan(b/a)\), written \(r\angle\theta\). Useful for multiplication and division: magnitudes multiply/divide, angles add/subtract. Corresponds directly to phasor notation.

#### Poles and zeros

The frequencies at which the transfer function's denominator becomes zero (poles) or numerator becomes zero (zeros), respectively. A pole at \(\omega = \omega_p\) creates a magnitude corner at \(\omega_p\) and contributes −20 dB/decade roll-off above \(\omega_p\) and a −90° phase shift. A zero contributes +20 dB/decade and +90° phase shift.

#### Potentiometer

A three-terminal variable resistor with an adjustable wiper contact that divides the total resistance. Functions as an adjustable voltage divider. Common uses include volume controls in audio equipment, brightness adjustments, and position sensing.

#### Power

The rate at which electrical energy is transferred or converted, measured in watts (W).

#### Power amplifier

The final stage in an audio signal chain, which delivers sufficient current to drive a loudspeaker to useful volume. Input is typically at line level; output power ranges from watts to kilowatts. Characterized by output power, efficiency, and distortion class (A, AB, D). Does not increase voltage significantly — it increases current (and therefore power).

#### Power factor

The ratio of real power to apparent power: \(PF = P/S = \cos\theta\), where \(\theta\) is the phase angle between voltage and current. Dimensionless, ranging from 0 (purely reactive) to 1 (purely resistive). A power factor of 1 means all apparent power does useful work; a low power factor wastes transmission capacity.

#### Power factor correction

The practice of adding reactive elements (usually capacitors) in parallel with inductive loads to bring the power factor closer to unity. Reduces line current and transmission losses without changing the real power delivered. Capacitors supply the reactive power locally, so the utility supply sees a smaller, more resistive load.

#### Power triangle

A right triangle relating apparent power (hypotenuse), real power (adjacent), and reactive power (opposite): \(S^2 = P^2 + Q^2\). The angle is the power factor angle \(\theta\). Used as a visual aid for power factor correction, showing how adding capacitive power reduces the reactive component.

#### Preamplifier

The first and most critical stage in an audio signal chain, which raises a weak source signal (microphone or instrument) to line level (approximately 0 dBV) with minimum added noise and distortion. Requires high input impedance, low noise figure, flat frequency response (±0.5 dB from 20 Hz to 20 kHz), and often variable gain of 20–60 dB.

#### Probe compensation

The adjustment of a small trimmer capacitor in the probe to match the probe's capacitive divider to the oscilloscope input impedance. A properly compensated probe shows flat-topped square waves; an over-compensated probe shows overshoot; under-compensated shows sag. Must be checked when a probe is connected to a new scope.

#### Quality factor

The dimensionless parameter \(Q = \omega_0 L / R = 1/(2\zeta)\) that quantifies how sharply the circuit resonates. Higher Q means narrower bandwidth, more selective frequency response, and less damping. \(Q = f_0 / \text{BW}\) relates quality factor to bandwidth. For parallel RLC: \(Q = R/(\omega_0 L)\).

#### RC charging

The process by which a capacitor charges toward a supply voltage through a series resistance. The voltage rises exponentially from its initial value toward \(V_S\). Current starts at \(V_S/R\) (capacitor initially a short circuit) and decays to zero as the capacitor charges fully.

#### RC circuit

A circuit containing a resistor and a capacitor. The capacitor voltage follows an exponential transient with time constant \(\tau = RC\). During charging from a voltage source: \(V_C(t) = V_S(1 - e^{-t/\tau})\). During discharging: \(V_C(t) = V_0 e^{-t/\tau}\).

#### RC discharging

The process by which a charged capacitor releases its stored energy through a resistance. Voltage decays exponentially: \(V_C(t) = V_0 e^{-t/\tau}\). All energy originally stored in the capacitor is dissipated as heat in the resistor.

#### RC high-pass filter

An RC circuit with series capacitor C and shunt resistor R, with output across the resistor. Transfer function: \(H(j\omega) = j\omega RC/(1 + j\omega RC)\). Same cutoff frequency as the RC low-pass with the same R and C: \(f_c = 1/(2\pi RC)\). Removes DC offset and low-frequency hum from signals.

#### RC low-pass filter

An RC circuit with series resistor R and shunt capacitor C, with output across the capacitor. Transfer function: \(H(j\omega) = 1/(1 + j\omega RC)\). Cutoff frequency: \(f_c = 1/(2\pi RC)\). Attenuates high-frequency signals while passing low-frequency and DC signals. Used for anti-aliasing and noise removal.

#### Reactance

The opposition a circuit element offers to alternating current due to its capacitance or inductance, causing a phase shift between voltage and current.

#### Reactive power

The power that oscillates between the source and energy-storage elements (inductors and capacitors) without being consumed. \(Q = V_{rms} I_{rms} \sin\theta = I_{rms}^2 X\). Measured in volt-amperes reactive (VAR). Positive for inductive loads (lagging), negative for capacitive loads (leading). Requires current to flow but does no useful work.

#### Real power

The component of AC power that performs actual work — heating, rotating motors, producing light. \(P = V_{rms} I_{rms} \cos\theta = I_{rms}^2 R\). Measured in watts (W). Your electric utility bill is based on real power consumed (kilowatt-hours). Only resistive elements consume real power.

#### Reference node

The node assigned zero potential (ground) in the node voltage method, against which all other node voltages are measured. The choice is arbitrary but conventionally placed at the most connected node or at a marked ground symbol.

#### Resistance

A property of a material or device that opposes the flow of electric current, converting electrical energy into heat. Resistance \(R\) is measured in ohms (Ω), defined by \(R = V/I\). For a cylindrical conductor it depends on resistivity, length, and cross-sectional area.

#### Resistor

A passive electrical component that opposes the flow of electric current, characterized by its resistance measured in ohms (Ω).

#### Resistor color code

A system of colored bands printed on through-hole resistors that encodes resistance value and tolerance. For a four-band resistor: bands 1 and 2 are the first two digits, band 3 is the multiplier, and band 4 is the tolerance. Gold tolerance band means ±5%, silver means ±10%, brown means ±1%.

#### Resistor tolerance

The allowed deviation of a resistor's actual value from its nominal value, expressed as a percentage. A 1 kΩ resistor with ±5% tolerance has an actual value between 950 Ω and 1050 Ω. Precision circuits require ±1% or better; general-purpose circuits usually accept ±5%.

#### Resonant frequency

The frequency at which the impedances of the inductor and capacitor cancel in a series RLC circuit, leaving only resistance. \(f_0 = \omega_0/(2\pi) = 1/(2\pi\sqrt{LC})\). At resonance, series RLC impedance is minimum (equals R); parallel RLC impedance is maximum.

#### Retrieval-Augmented Generation

Retrieval-Augmented Generation (RAG) is a computational methodology that integrates information retrieval mechanisms with generative models to produce content by dynamically accessing and incorporating relevant external data from designated knowledge sources during the generation process.

RAG is an application of the Content Enrichment enterprise integration pattern.

This approach enhances the accuracy, relevance, and contextual appropriateness of the generated output by leveraging retrieved information to inform and guide the generation process.

#### RL circuit

A circuit containing a resistor and an inductor. The inductor current follows an exponential transient with time constant \(\tau = L/R\). During energizing: \(i_L(t) = (V_S/R)(1-e^{-t/\tau})\). During de-energizing (source removed): \(i_L(t) = I_0 e^{-t/\tau}\).

#### RL de-energizing

The process by which a current-carrying inductor releases its stored magnetic energy when the source is removed. Current decays exponentially through the load resistance. Inductors can produce large voltage spikes during rapid de-energizing (flyback), requiring protective diodes in switching circuits.

#### RL energizing

The process by which inductor current rises toward its final value \(V_S/R\) when a voltage source is connected. Current starts at 0 (inductor initially open circuit) and rises exponentially. The inductor voltage starts at \(V_S\) and decays to zero.

#### RLC band-pass filter

A second-order filter using a series or parallel RLC combination that passes a band of frequencies centered on the resonant frequency \(f_0 = 1/(2\pi\sqrt{LC})\). The bandwidth BW = \(f_0/Q = R/(2\pi L)\) for series RLC. Used in radio tuners, audio equalizers, and communications channel selection.

#### RLC circuit

A circuit containing a resistor, inductor, and capacitor. May be arranged in series (same current) or parallel (same voltage). The interplay between L and C causes energy to exchange between magnetic and electric fields, producing potentially oscillatory behavior.

#### RMS value

The root mean square value of a periodic signal, equal to the equivalent DC value that delivers the same average power to a resistor. For a sinusoid: \(V_{rms} = V_m / \sqrt{2} \approx 0.707 V_m\). Used for power calculations: \(P = V_{rms}^2 / R = I_{rms}^2 R\).

#### Roll-off rate

The rate at which the filter magnitude response decreases in the stopband, expressed in dB/decade or dB/octave. Each pole in the transfer function contributes −20 dB/decade; each zero contributes +20 dB/decade. A first-order filter has −20 dB/decade roll-off; a second-order filter has −40 dB/decade.

#### Safety practices

Essential precautions when working with electrical circuits. Key rules: always power off before making connections; use the one-hand rule near live circuits (keep one hand in pocket to prevent chest-crossing current); discharge capacitors before touching; never measure mains voltage without proper high-voltage probes; know the location of the power-off switch before energizing.

#### Second-order circuit

A circuit described by a second-order differential equation, arising when two independent energy storage elements (typically an inductor and a capacitor) are both present. The general form is \(\ddot{x} + 2\alpha\dot{x} + \omega_0^2 x = f(t)\). Solutions can be oscillatory, unlike first-order circuits.

#### Second-order filter

A filter with two reactive elements, producing a transfer function with two poles (and possibly zeros). Rolls off at −40 dB/decade in the stopband. Can exhibit resonance, peaking, or very selective band-pass behavior. Characterized by center frequency \(f_0\), quality factor Q, and bandwidth BW = \(f_0/Q\).

#### Selectivity

The ability of a resonant circuit to distinguish between signals at nearby frequencies. A highly selective circuit has a narrow bandwidth relative to its resonant frequency. Quantified by the quality factor Q: higher Q means greater selectivity. Critical in radio receiver design to separate adjacent stations.

#### Series Circuit

A circuit configuration where components are connected end-to-end, so the same current flows sequentially through each component.

#### Series resonance

The condition in a series RLC circuit where inductive and capacitive reactances cancel: \(X_L = X_C\), or equivalently \(\omega_0 = 1/\sqrt{LC}\). At resonance, the impedance is minimum (equals R), the current is maximum, and voltage and current are in phase. The circuit passes signals at \(f_0\) and rejects others.

#### Settling time

The time required for the transient response to settle permanently within a specified percentage (typically ±2% or ±5%) of its final value. For an underdamped second-order system, approximately \(t_s \approx 4/\alpha\) for ±2% settling. Smaller \(\alpha\) means slower settling.

#### Short circuit

A zero-resistance connection between two circuit points, which forces the voltage across those points to zero and allows theoretically unlimited current to flow. Short circuits can be intentional (as in circuit analysis) or accidental (as in faults causing excessive current).

#### Signal

A function representing the variation of a physical quantity over time or space, conveying information.

#### Signal amplitude

The maximum displacement of a periodic signal from its zero or DC reference. For a sinusoid, the amplitude equals the peak value \(V_m\). Not to be confused with RMS value or peak-to-peak value. Determines the signal's voltage swing and power-carrying capacity.

#### Signal-to-noise ratio

The ratio of the desired signal power to the background noise power, expressed in decibels: \(\text{SNR} = 10\log_{10}(P_{signal}/P_{noise}) = 20\log_{10}(V_{signal}/V_{noise})\). High SNR indicates a clean signal. CD audio: ~96 dB SNR. Professional systems: 100–130 dB. Listening fatigue and perceived quality improve with higher SNR.

#### Sinusoidal waveform

A signal whose instantaneous value follows the sine or cosine function: \(v(t) = V_m\sin(\omega t + \phi)\). Sinusoids are the only waveform shape that passes through linear circuits unchanged (only amplitude and phase are affected). Any periodic signal can be expressed as a sum of sinusoids (Fourier series).

#### Slew rate

The maximum rate at which the op-amp output can change, in V/μs. Limited by the internal compensation capacitor charging current. If the input signal requires a faster output change than the slew rate allows, the output is distorted. For a 741: SR ≈ 0.5 V/μs. Modern op-amps: 10–1000 V/μs.

#### Source transformation

The conversion between a voltage source in series with a resistance and an equivalent current source in parallel with the same resistance. Voltage-to-current: \(I_N = V_S / R_S\). Current-to-voltage: \(V_{Th} = I_N \cdot R_P\). The two forms are equivalent at the terminals and can be freely interchanged to simplify analysis.

#### Spectrum

The frequency-domain representation of a signal, showing the amplitudes and phases of its frequency components. For a periodic signal, the spectrum is discrete — consisting of lines at \(f_0, 2f_0, 3f_0, \ldots\). For an aperiodic signal, the spectrum is continuous. The spectrum is the "fingerprint" of a signal in the frequency domain.

#### Steady-State Response

The behavior of a circuit long after an input has been applied, when transient effects have subsided and the response becomes constant or periodic.

#### Summing amplifier

An inverting amplifier with multiple input resistors connecting to the summing node at the inverting input. Output: \(V_{out} = -R_f(V_1/R_1 + V_2/R_2 + \cdots)\). If all resistors are equal: \(V_{out} = -(V_1 + V_2 + \cdots)\). Used in audio mixers to combine multiple signals.

#### Supermesh

A technique used in the mesh current method when a current source appears in a branch shared between two meshes. A supermesh bypasses the current source by writing one KVL equation around the outer perimeter of the two meshes, plus a constraint equation from the source current.

#### Supernode

A technique used in the node voltage method when a voltage source connects two non-reference nodes. A supernode encloses both nodes and the source in a single boundary, writing one KCL equation for the combined surface plus a constraint equation from the source voltage.

#### Superposition

A principle stating that in a linear circuit with multiple sources, the total response equals the sum of the responses caused by each source acting independently.

#### Superposition principle

A property of linear circuits stating that the total response is the sum of responses to each independent source acting alone (with all other sources killed — voltage sources replaced by short circuits, current sources by open circuits). Applies only to linear circuits; cannot be used to compute power directly.

#### Susceptance

The imaginary part of admittance \(\mathbf{Y} = G + jB\), defined as \(B = -X/|Z|^2\). Capacitive susceptance is positive; inductive susceptance is negative. Susceptance represents the reactive (energy-storage) component of admittance.

#### THD

Total Harmonic Distortion — the standard measure of nonlinear distortion in audio systems. \(\text{THD} = \sqrt{V_2^2 + V_3^2 + V_4^2 + \cdots}/V_1 \times 100\%\), where \(V_1\) is the fundamental and \(V_2, V_3, \ldots\) are harmonic voltages. High-fidelity systems have THD < 0.1%. Audible above approximately 1% for most listeners.

#### Thermal noise

Noise generated by random thermal motion of electrons in any resistor at temperature above absolute zero. Also called Johnson-Nyquist noise. RMS noise voltage: \(V_n = \sqrt{4kTRB}\), where k = 1.38×10⁻²³ J/K, T is absolute temperature in kelvin, R is resistance in ohms, and B is bandwidth in Hz. Unavoidable — sets the fundamental noise limit.

#### Thevenin equivalent

The simplified representation of a linear circuit as \(V_{Th}\) in series with \(R_{Th}\), where \(V_{Th} = V_{oc}\) (open-circuit voltage) and \(R_{Th} = V_{oc}/I_{sc}\) (or resistance with sources killed). All quantities beyond the two terminals are condensed into these two elements.

#### Thevenin's Theorem

A theorem stating that any linear bilateral circuit can be replaced by an equivalent circuit consisting of a single voltage source and a series resistance connected to a load.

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

The parameter \(\tau\) that governs the rate of a first-order exponential transient. For RC circuits: \(\tau = RC\). For RL circuits: \(\tau = L/R\). At \(t = \tau\) the response is 63.2% complete; at \(5\tau\) it is 99.3% complete and considered done. The time constant has units of seconds and represents the natural pace of the circuit.

#### Time domain

A way of representing signals as a function of time, showing instantaneous values at each moment. The natural representation for oscilloscope measurements and transient analysis. Complementary to frequency-domain representation via the Fourier transform.

#### Transfer Function

A mathematical representation of the relationship between the input and output of a system, typically expressed in the frequency domain.

#### Transformer

An electrical device that transfers electrical energy between two or more circuits through electromagnetic induction, typically changing voltage levels.

#### Transient Response

The behavior of a circuit immediately after a change in its inputs or conditions, before reaching steady-state.

#### Triggering

The oscilloscope function that starts the display sweep at a consistent, user-defined point on the waveform — typically a voltage threshold crossing. Proper triggering produces a stable, stationary display. Trigger modes include edge (rising or falling), level threshold, and auto (runs continuously without a stable trigger).

#### Two-port network

A circuit representation with two pairs of terminals (input port and output port) characterized by four parameters: input/output voltages and currents. Used to model amplifiers, filters, and transmission lines without specifying internal topology.

#### Underdamped response

The response when \(\zeta < 1\) (or \(\alpha < \omega_0\)). Characteristic roots are complex conjugates: \(s_{1,2} = -\alpha \pm j\omega_d\). The response oscillates with decaying amplitude: \(x(t) = e^{-\alpha t}(A_1\cos\omega_d t + A_2\sin\omega_d t)\). Exhibits overshoot before settling.

#### VAR

Volt-Ampere Reactive — the unit of reactive power \(Q\). Like watts for real power or volt-amperes for apparent power, the VAR quantifies the reactive demand of a load. Reactive power does not appear on utility bills but must be accommodated in system design. Kilovars (kVAR) and megavars (MVAR) are common practical units.

#### Vector Store

A Vector Store is a specialized data structure used to store and manage high-dimensional vector representations of data, typically derived from large language models (LLMs). It allows for efficient similarity searches by comparing the vectors of different items, enabling the retrieval of the most relevant or semantically similar information based on proximity in vector space.

**Example:** In our circuits course, a vector store can be used to store vector representations of key concepts or questions from course materials. When a student searches for "how to solve for voltage in a parallel circuit," the system can retrieve similar items, such as related questions on current, resistance, or Kirchhoff's Laws, even if the exact terms are not matched. This helps students find conceptually similar resources or FAQs that are most relevant to their queries.

#### Vertical sensitivity

The oscilloscope vertical axis control that sets the voltage per division (V/div). Must be set so the waveform occupies most of the screen height without clipping. For a 1 V peak signal, 200 mV/div uses 5 divisions of the 8-division screen.

#### Virtual ground

A special case of the virtual short where the non-inverting input is at 0 V (ground). The feedback forces the inverting input to also be at 0 V. Current flowing into the summing node at the inverting input must all flow through the feedback resistor, because no current enters the ideal op-amp terminal.

#### Virtual short

One of the two golden rules of ideal op-amp analysis: with negative feedback, the op-amp adjusts its output to force the inverting input voltage to equal the non-inverting input voltage: \(V_- = V_+\). This is not a real short circuit — no current flows between the terminals — but the voltages are forced equal by the feedback action.

#### Voltage

The electric potential difference between two points, driving current through a circuit, measured in volts (V).

#### Voltage divider

Two resistors in series connected to a voltage source, with the output taken at the midpoint. The output voltage is \(V_{out} = V_{in} \cdot R_2/(R_1 + R_2)\). Used to create reference voltages, bias transistors, and scale sensor outputs. Sensitive to loading from the connected circuit.

#### Voltage follower

A non-inverting amplifier with 100% feedback (\(R_f = 0\), \(R_1 = \infty\)). Gain = 1 (unity). Output equals input in amplitude and phase. Has very high input impedance and very low output impedance, making it ideal for impedance matching — connecting a high-impedance source to a low-impedance load without signal loss.

#### Voltage gain

The ratio of output voltage amplitude to input voltage amplitude for a circuit or device, often expressed in decibels as \(A_v(\text{dB}) = 20\log_{10}(V_{out}/V_{in})\). For amplifiers, gain > 0 dB; for passive attenuators, gain < 0 dB. Determines how much a stage amplifies or attenuates a signal.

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
