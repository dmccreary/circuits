---
title: Chapter 7 — Second-Order RLC Circuits
description: Damping, natural frequency, resonance, quality factor, bandwidth and pulse response in circuits with both capacitors and inductors
generated_by: claude skill chapter-content-generator
date: 2026-04-14
version: 0.06
---

<div class="unit1-styled chapter-tables" markdown>

# Chapter 7 — Second-Order RLC Circuits

<div data-tts-summary="true" markdown>

Why can a 10 V step into a resistor, inductor and capacitor push the capacitor past 15 V before it settles back to 10 V? You can predict that peak, and how long the ringing lasts, from the three component values.

**Learning goals**

- Find \(\alpha\), \(\omega_0\) and \(\zeta\) for series and parallel RLC circuits, and classify the response as overdamped, critically damped or underdamped.
- Calculate overshoot, settling time and the response of a series RLC circuit to a step or a pulse.
- Calculate resonant frequency, quality factor and bandwidth, and explain why L and C voltages can exceed the source voltage at resonance.

</div>

**Prerequisites** — Capacitor and inductor V-I relationships and energy storage ([Chapter 5](../05-passive-components/index.md)), first-order transients and time constants ([Chapter 6](../06-transient-analysis-rc-rl/index.md)), and basic complex numbers.

## 7.1 Introduction: When Circuits Get Dramatic

If first-order RC and RL circuits are like a polite conversation — one thing leads smoothly to another — then second-order RLC circuits are like a heated debate. Things can swing back and forth, overshoot their targets, or even oscillate indefinitely.

In Chapter 6, you learned how capacitors and inductors store and release energy exponentially. But what happens when you put *both* energy storage elements in the same circuit? The energy sloshes back and forth between the electric field of the capacitor and the magnetic field of the inductor, like two friends tossing a ball between them. Add some resistance, and the ball gradually loses energy with each toss until everyone gets tired.

This energy exchange creates behaviors you won't see in simpler circuits:

- **Oscillations** that ring like a bell
- **Overshoot** that rockets past the target before settling back
- **Resonance** that amplifies signals at specific frequencies

Understanding these behaviors unlocks your ability to design everything from radio tuners to shock absorbers to audio equalizers.

---

## 7.2 Second-Order Circuits: The Mathematical Upgrade

!!! mascot-definition "Sparky’s Definition — Second-Order Circuit"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A second-order circuit is a circuit whose behavior is described by a second-order differential equation. This happens when it contains two independent energy storage elements, typically an inductor and a capacitor.

The general form of a second-order differential equation is:

<div class="chapter-equation" markdown>

\[\frac{d^2x}{dt^2} + 2\alpha\frac{dx}{dt} + \omega_0^2 x = f(t)\]

where \(x\) is the response (voltage or current), \(\alpha\) is the damping coefficient in s⁻¹, \(\omega_0\) is the undamped natural frequency in rad/s, and \(f(t)\) is the forcing term set by the source.

</div>

| Order | Energy Storage Elements | Equation Type | Example Response |
|-------|------------------------|---------------|------------------|
| First | 1 (C or L) | First-order ODE | Exponential decay/rise |
| Second | 2 independent (for example C and L) | Second-order ODE | Exponential or damped oscillation |
| Higher | 3+ independent | Higher-order ODE | Combination of several modes |

The word *independent* matters. Two capacitors wired directly in parallel always have the same voltage, so they combine into one equivalent capacitor and the circuit stays first order. Two capacitors separated by resistors can hold different voltages, so that circuit is second order. It still cannot oscillate on its own when it contains only passive resistors and capacitors, because it has no second *kind* of energy store to hand energy back.

Why second order? The capacitor voltage and the inductor current are each a separate piece of memory. To predict what happens next you need both starting values, \(v_C(0)\) and \(i_L(0)\), and so the solution has two unknown constants.

**Worked example.** A series loop has a source \(V_S\), \(R = 40\) Ω, \(L = 100\) mH and \(C = 10\) μF. Find the differential equation for the capacitor voltage \(v_C\).

The loop current is \(i = C\,dv_C/dt\). Kirchhoff's voltage law (KVL) says the source voltage equals the three drops:

\[V_S = Ri + L\frac{di}{dt} + v_C = LC\frac{d^2v_C}{dt^2} + RC\frac{dv_C}{dt} + v_C\]

Divide by \(LC = 10^{-6}\) s²:

\[\frac{d^2v_C}{dt^2} + 400\frac{dv_C}{dt} + 10^6 v_C = 10^6 V_S\]

Match it to the general form: \(2\alpha = 400\), so \(\alpha = 200\) s⁻¹, and \(\omega_0^2 = 10^6\), so \(\omega_0 = 1000\) rad/s.

---

## 7.3 Series and Parallel RLC Circuits

!!! mascot-definition "Sparky’s Definition — RLC Circuit"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    An RLC circuit contains resistance (R), inductance (L) and capacitance (C). In a series RLC circuit all three carry the same current. In a parallel RLC circuit all three have the same voltage.

```text
Series RLC (one loop, same current)      Parallel RLC (two nodes, same voltage)

 +---[ R ]---[ L ]---+                    +-------+-------+-------+
 |          i -->    |  +                 |       |       |       |  +
(Vs)                [C] vC              (Is ^)  [ R ]   [ L ]   [ C ]  v
 |                   |  -                 |       |       |       |  -
 +-------------------+                    +-------+-------+-------+
```

**Series RLC** — all components share the same current. Applying KVL and differentiating:

<div class="chapter-equation" markdown>

\[\frac{d^2i}{dt^2} + \frac{R}{L}\frac{di}{dt} + \frac{1}{LC}i = \frac{1}{L}\frac{dV_S}{dt}\]

Series RLC: \(\quad \alpha = \dfrac{R}{2L}, \qquad \omega_0 = \dfrac{1}{\sqrt{LC}}\)

</div>

**Parallel RLC** — all components share the same voltage. Applying Kirchhoff's current law (KCL):

<div class="chapter-equation" markdown>

\[\frac{d^2v}{dt^2} + \frac{1}{RC}\frac{dv}{dt} + \frac{1}{LC}v = \frac{1}{C}\frac{dI_S}{dt}\]

Parallel RLC: \(\quad \alpha = \dfrac{1}{2RC}, \qquad \omega_0 = \dfrac{1}{\sqrt{LC}}\)

</div>

Notice that \(\omega_0\) is the same for both configurations — it depends only on L and C.

!!! mascot-warning "Common Mistake: Using the Wrong α Formula for Series vs Parallel"
    ![Sparky warning about a common mistake](../../img/mascots/warning.png){ .mascot-admonition-img }

    The damping coefficient \(\alpha\) has **different formulas** for series and parallel RLC circuits. Series: \(\alpha = R/(2L)\). Parallel: \(\alpha = 1/(2RC)\). Students frequently swap these — especially the placement of R. In series circuits, more R means more damping (larger \(\alpha\)), while in parallel circuits, more R means *less* damping (smaller \(\alpha\)). Always verify which topology you have before plugging in.

**Worked example: the first instant and the end.** A 10 V step is applied to the series circuit with \(R = 40\) Ω, \(L = 100\) mH and \(C = 10\) μF, with no stored energy beforehand.

- At \(t = 0^+\) the capacitor voltage is still 0 V and the inductor current is still 0 A, because neither can jump.
- With no current, the resistor drops 0 V, so the whole 10 V appears across the inductor. The current therefore starts rising at \(di/dt = v_L/L = 10/0.1 = 100\) A/s.
- Long afterward the capacitor is an open circuit and the inductor is a short. The current is 0 A and \(v_C = 10\) V.

The values of R, L and C decide the path taken between those two states.

In the comparison below, the same R, L and C are used in both topologies. The series curve is the normalized capacitor voltage after a voltage step. The parallel curve is the normalized inductor current after a current step. **Predict first:** if you raise R from 20 Ω to 200 Ω, which curve becomes less oscillatory and which becomes more oscillatory?

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
<label style="font-size:0.9em;">R (Ω): <input type="range" id="rlcR" min="1" max="200" value="20" step="1" oninput="drawRLC()"><strong id="rlcRv">20</strong></label>
<label style="font-size:0.9em;">L (mH): <input type="range" id="rlcL" min="1" max="200" value="100" step="1" oninput="drawRLC()"><strong id="rlcLv">100</strong></label>
<label style="font-size:0.9em;">C (μF): <input type="range" id="rlcC" min="1" max="200" value="100" step="1" oninput="drawRLC()"><strong id="rlcCv">100</strong></label>
</div>
<canvas id="rlcCanvas" width="690" height="360"></canvas>
<div id="rlcInfo" style="font-size:0.9em;margin-top:6px;padding:8px;background:#F8F6FF;border-radius:6px;"></div>
</div>
<script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
<style>
.msim-box{background:#fff;border:1px solid #e0e0e0;border-radius:8px;padding:12px;margin:1rem 0;position:relative;transition:all 0.3s ease;}
.msim-box.msim-fs{position:fixed!important;top:0;left:0;width:100vw!important;height:100vh!important;z-index:9999;border-radius:0;overflow-y:auto;padding:20px 30px;box-sizing:border-box;}
.msim-btn{position:absolute;top:8px;right:8px;padding:4px 12px;border:1px solid #5A3EED;border-radius:4px;background:#F8F6FF;color:#5A3EED;cursor:pointer;font-size:0.8em;font-weight:600;z-index:10;}
.msim-btn:hover{background:#5A3EED;color:#fff;}
.msim-box.msim-fs .msim-btn{position:fixed;top:12px;right:12px;}
</style>
<script>
function toggleFS(btn){var box=btn.closest('.msim-box');box.classList.toggle('msim-fs');btn.textContent=box.classList.contains('msim-fs')?'✕ Back to Doc':'⛶ Fullscreen';}
</script>
<script>
var rlcChart=null;
function stepResp(alpha,w0,t){
  var z=alpha/w0;
  if(Math.abs(z-1)<0.01){return 1-(1+w0*t)*Math.exp(-w0*t);}
  if(z<1){var wd=w0*Math.sqrt(1-z*z);return 1-(1/Math.sqrt(1-z*z))*Math.exp(-alpha*t)*Math.sin(wd*t+Math.acos(z));}
  var d=Math.sqrt(alpha*alpha-w0*w0),s1=-alpha+d,s2=-alpha-d;
  return 1+s2/(s1-s2)*Math.exp(s1*t)+s1/(s2-s1)*Math.exp(s2*t);
}
function dampLabel(z){return Math.abs(z-1)<0.02?'Crit. Damped':z<1?'Underdamped':'Overdamped';}
function drawRLC(){
  var R=+document.getElementById('rlcR').value,Lm=+document.getElementById('rlcL').value,Cu=+document.getElementById('rlcC').value;
  document.getElementById('rlcRv').textContent=R;document.getElementById('rlcLv').textContent=Lm;document.getElementById('rlcCv').textContent=Cu;
  var L=Lm*1e-3,C=Cu*1e-6,w0=1/Math.sqrt(L*C);
  var aS=R/(2*L),aP=1/(2*R*C),zS=aS/w0,zP=aP/w0;
  var tMax=Math.max(5/aS,5/aP,6*Math.PI/w0);tMax=Math.min(tMax,2);
  var N=300,labels=[],sD=[],pD=[],ssLine=[];
  for(var i=0;i<=N;i++){var t=i*tMax/N;labels.push((t*1000).toFixed(1));sD.push(stepResp(aS,w0,t));pD.push(stepResp(aP,w0,t));ssLine.push(1);}
  var datasets=[
    {label:'Series (ζₛ='+zS.toFixed(3)+', '+dampLabel(zS)+')',data:sD,borderColor:'#5A3EED',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Parallel (ζₚ='+zP.toFixed(3)+', '+dampLabel(zP)+')',data:pD,borderColor:'#E53935',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Steady State = 1',data:ssLine,borderColor:'#D4A017',borderWidth:1,borderDash:[6,4],pointRadius:0,fill:false}
  ];
  if(rlcChart){rlcChart.data.labels=labels;rlcChart.data.datasets=datasets;rlcChart.options.plugins.title.text='Series vs Parallel RLC Step Response';rlcChart.update();}
  else{rlcChart=new Chart(document.getElementById('rlcCanvas'),{type:'line',data:{labels:labels,datasets:datasets},options:{responsive:true,animation:{duration:0},plugins:{title:{display:true,text:'Series vs Parallel RLC Step Response',font:{size:15},color:'#333'},legend:{labels:{font:{size:11}}}},scales:{x:{title:{display:true,text:'Time (ms)',font:{size:12}},ticks:{maxTicksLimit:10,font:{size:10}}},y:{title:{display:true,text:'Normalized Voltage',font:{size:12}},min:-0.3,max:2.0,ticks:{font:{size:10}}}}}});}
  document.getElementById('rlcInfo').innerHTML='<b>ω₀ = '+(w0).toFixed(1)+' rad/s</b> &nbsp;|&nbsp; <span style="color:#5A3EED">Series: αₛ='+aS.toFixed(1)+', ζₛ='+zS.toFixed(3)+'</span> &nbsp;|&nbsp; <span style="color:#E53935">Parallel: αₚ='+aP.toFixed(1)+', ζₚ='+zP.toFixed(3)+'</span>';
}
drawRLC();
</script>
</div>

---

## 7.4 The Characteristic Equation

To find the natural response, set the forcing term to zero (the homogeneous equation) and assume \(x = Ae^{st}\). Substituting gives the **characteristic equation**:

<div class="chapter-equation" markdown>

\[s^2 + 2\alpha s + \omega_0^2 = 0\]

\[s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}\]

</div>

The nature of the roots determines the shape of the circuit response:

| Condition | Root Type | Response Type |
|-----------|-----------|---------------|
| \(\alpha > \omega_0\) | Two distinct real roots | Overdamped |
| \(\alpha = \omega_0\) | Repeated real root | Critically damped |
| \(\alpha < \omega_0\) | Complex conjugate roots | Underdamped |

For the series circuit with \(L = 100\) mH and \(C = 10\) μF (\(\omega_0 = 1000\) rad/s), changing only R moves the roots through all three cases:

| R (Ω) | \(\alpha = R/(2L)\) (s⁻¹) | Roots (s⁻¹) | Case |
|------:|------:|---|---|
| 40 | 200 | \(-200 \pm j980\) | Underdamped |
| 200 | 1000 | \(-1000,\ -1000\) | Critically damped |
| 500 | 2500 | \(-209,\ -4791\) | Overdamped |

The real part of a root sets how fast a term dies away. The imaginary part sets how fast it oscillates.

---

## 7.5 Natural Frequency

!!! mascot-definition "Sparky’s Definition — Natural Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The undamped natural frequency \(\omega_0\), in rad/s, is the angular frequency at which the L and C of a circuit would exchange energy forever if there were no losses.

!!! mascot-thinking "Key Formula: Natural Frequency"
    ![Sparky thinking](../../img/mascots/thinking.png){ .mascot-admonition-img }

    \[\omega_0 = \frac{1}{\sqrt{LC}} \text{ rad/s} \qquad f_0 = \frac{1}{2\pi\sqrt{LC}} \text{ Hz}\]

    The natural frequency is the same for both series and parallel RLC circuits — it depends only on L and C, not on R. Resistance controls damping (how fast oscillations die out).

Keep the two units apart: \(\omega_0\) counts radians per second, while \(f_0 = \omega_0/(2\pi)\) counts cycles per second and is what a frequency counter reads. In a lossy circuit the visible ringing is slightly slower than \(\omega_0\) (see Section 7.8).

| L (mH) | C (μF) | f₀ (Hz) | Audio Equivalent |
|--------|--------|---------|------------------|
| 100 | 100 | 50.3 | Low bass hum |
| 10 | 10 | 503 | Mid-range tone |
| 1 | 1 | 5,033 | High-pitched whistle |
| 0.1 | 0.1 | 50,330 | Ultrasonic |

Each row multiplies L and C by one tenth, so \(LC\) falls by 100 and the frequency rises by 10. To double \(f_0\) you must cut the product \(LC\) to one quarter.

**Worked example.** A 10 μF capacitor is charged to 10 V and then connected across an ideal 100 mH inductor. How fast does it oscillate, and what peak current flows?

\[
\begin{aligned}
\omega_0 &= \frac{1}{\sqrt{0.1 \times 10 \times 10^{-6}}} = 1000\text{ rad/s} \\
f_0 &= \frac{1000}{2\pi} = 159.2\text{ Hz}, \qquad T = \frac{1}{f_0} = 6.28\text{ ms}
\end{aligned}
\]

The capacitor starts with \(\tfrac{1}{2}CV^2 = 0.5\) mJ. A quarter period later all of it is in the inductor:

\[\tfrac{1}{2}LI_{pk}^2 = 0.5\text{ mJ} \quad\Rightarrow\quad I_{pk} = V\sqrt{\frac{C}{L}} = 10 \times 0.01 = 0.1\text{ A}\]

In a real circuit, winding and wiring resistance remove some energy every cycle, so the peaks shrink.

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px;">
<label style="font-size:0.9em;">L (mH): <input type="range" id="nfL" min="0.1" max="100" value="10" step="0.1" oninput="updateNF()"> <strong id="nfLval">10.0</strong></label>
<label style="font-size:0.9em;">C (μF): <input type="range" id="nfC" min="0.01" max="100" value="1" step="0.01" oninput="updateNF()"> <strong id="nfCval">1.00</strong></label>
</div>
<div id="nfResult" style="padding:10px;background:#F8F6FF;border-radius:8px;margin-bottom:8px;font-size:0.95em;"></div>
<canvas id="nfRawCanvas" width="690" height="250" style="display:block;width:100%;border-radius:6px;"></canvas>
</div>
<script>
function updateNF(){
  var Lm=+document.getElementById('nfL').value,Cu=+document.getElementById('nfC').value;
  document.getElementById('nfLval').textContent=Lm.toFixed(1);
  document.getElementById('nfCval').textContent=Cu.toFixed(2);
  var L=Lm*1e-3,C=Cu*1e-6,w0=1/Math.sqrt(L*C),f0=w0/(2*Math.PI),T=1/f0;
  var tUnit='ms',tDiv=1000;if(T<0.001){tUnit='μs';tDiv=1e6;}
  document.getElementById('nfResult').innerHTML=
    '<b>Formula:</b> ω₀ = 1/√(LC) = 1/√('+(L*C).toExponential(3)+') = <span style="color:#5A3EED;font-size:1.15em"><b>'+w0.toFixed(1)+' rad/s</b></span><br>'+
    '<b>f₀</b> = ω₀/(2π) = <span style="color:#D4A017;font-size:1.15em"><b>'+f0.toFixed(1)+' Hz</b></span> &nbsp;|&nbsp; <b>T</b> = '+(T*tDiv).toFixed(3)+' '+tUnit+'<br>'+
    '<b>L</b> = '+Lm+' mH &nbsp;|&nbsp; <b>C</b> = '+Cu+' μF';
  var cv=document.getElementById('nfRawCanvas'),ctx=cv.getContext('2d');
  var W=cv.width,H=cv.height,ml=55,mr=15,mt=30,mb=35,pw=W-ml-mr,ph=H-mt-mb;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#FAFAFA';ctx.fillRect(ml,mt,pw,ph);
  ctx.strokeStyle='#E8E8E8';ctx.lineWidth=1;
  for(var g=0;g<=4;g++){var gy=mt+g*ph/4;ctx.beginPath();ctx.moveTo(ml,gy);ctx.lineTo(ml+pw,gy);ctx.stroke();}
  for(var g=0;g<=6;g++){var gx=ml+g*pw/6;ctx.beginPath();ctx.moveTo(gx,mt);ctx.lineTo(gx,mt+ph);ctx.stroke();}
  ctx.strokeStyle='#333';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(ml,mt);ctx.lineTo(ml,mt+ph);ctx.lineTo(ml+pw,mt+ph);ctx.stroke();
  var zeroY=mt+ph/2;
  ctx.strokeStyle='#ccc';ctx.lineWidth=1;ctx.setLineDash([4,4]);
  ctx.beginPath();ctx.moveTo(ml,zeroY);ctx.lineTo(ml+pw,zeroY);ctx.stroke();
  ctx.setLineDash([]);
  var tMax=3*T;
  ctx.strokeStyle='#5A3EED';ctx.lineWidth=2.5;ctx.beginPath();
  for(var i=0;i<=300;i++){
    var t=i*tMax/300,x=ml+i*pw/300,y=zeroY-Math.cos(w0*t)*(ph/2-5);
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.stroke();
  ctx.fillStyle='#333';ctx.font='12px Arial';ctx.textAlign='center';
  ctx.fillText('Time ('+tUnit+')',ml+pw/2,H-3);
  ctx.font='10px Arial';
  for(var g=0;g<=6;g++){var tv=(g*tMax/6*tDiv).toFixed(1);ctx.fillText(tv,ml+g*pw/6,mt+ph+14);}
  ctx.textAlign='right';
  ctx.fillText('1.0',ml-4,mt+8);ctx.fillText('0',ml-4,zeroY+4);ctx.fillText('-1.0',ml-4,mt+ph+2);
  ctx.save();ctx.translate(12,mt+ph/2);ctx.rotate(-Math.PI/2);ctx.textAlign='center';ctx.font='12px Arial';ctx.fillText('Amplitude',0,0);ctx.restore();
  ctx.fillStyle='#333';ctx.font='bold 13px Arial';ctx.textAlign='center';
  ctx.fillText('Undamped Oscillation at f₀ = '+f0.toFixed(1)+' Hz  (T = '+(T*tDiv).toFixed(2)+' '+tUnit+')',W/2,18);
}
updateNF();
</script>
</div>

---

## 7.6 Damping Ratio

!!! mascot-definition "Sparky’s Definition — Damping Ratio (ζ)"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The damping ratio \(\zeta = \alpha/\omega_0\) is the dimensionless parameter that classifies the transient response of a second-order circuit. When \(\zeta > 1\) the response is overdamped (no oscillation); when \(\zeta = 1\) it is critically damped (fastest settling without overshoot); when \(\zeta < 1\) it is underdamped (oscillates while decaying). It is related to the quality factor by \(Q = 1/(2\zeta)\).

<div class="chapter-equation" markdown>

\[\zeta = \frac{\alpha}{\omega_0}\]

Series RLC: \(\zeta = \dfrac{R}{2}\sqrt{\dfrac{C}{L}}\) &nbsp;&nbsp; Parallel RLC: \(\zeta = \dfrac{1}{2R}\sqrt{\dfrac{L}{C}}\)

</div>

| Damping Ratio | Condition | Response Type | Behavior |
|---------------|-----------|---------------|----------|
| \(\zeta > 1\) | \(\alpha > \omega_0\) | Overdamped | Slow, no oscillation |
| \(\zeta = 1\) | \(\alpha = \omega_0\) | Critically damped | Fastest without overshoot |
| \(0 < \zeta < 1\) | \(\alpha < \omega_0\) | Underdamped | Oscillation with decay |
| \(\zeta = 0\) | \(\alpha = 0\) | Undamped | Endless oscillation |

Think of \(\zeta\) as the answer to a race: how quickly does the circuit lose energy compared with how quickly it swaps energy between L and C? Because it has no units, two circuits with very different component values but the same \(\zeta\) have response curves of the same shape. Only the time scale, set by \(\omega_0\), differs.

**Worked example.** Use \(L = 100\) mH and \(C = 10\) μF, so \(\sqrt{L/C} = 100\) Ω.

1. Series circuit with \(R = 40\) Ω: \(\zeta = 40/(2 \times 100) = 0.2\), underdamped.
2. Parallel circuit with \(R = 40\) Ω: \(\zeta = 100/(2 \times 40) = 1.25\), overdamped.
3. What series resistance gives \(\zeta = 0.7\)?

\[R = 2\zeta\sqrt{\frac{L}{C}} = 2 \times 0.7 \times 100 = 140\text{ Ω}\]

Here R is the *total* loop resistance. If the signal generator has 50 Ω of output resistance and the inductor winding has 10 Ω, add only 80 Ω externally.

---

## 7.7 Overdamped Response (\(\zeta > 1\))

!!! mascot-definition "Sparky’s Definition — Overdamped Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    An overdamped response has \(\zeta > 1\). The characteristic equation has two distinct negative real roots, and the circuit approaches its final value without oscillating.

The general natural response is:

<div class="chapter-equation" markdown>

\[x(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}\]

where \(s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}\) (both negative real). For a step response, add the final value \(x(\infty)\).

</div>

The response creeps slowly toward its final value. Think of a door closer adjusted too tight — it closes without bouncing, but takes a long time. Overdamping suits systems where overshoot is unacceptable and speed matters less.

**Example.** With \(R = 500\) Ω and a 10 V step from rest, \(s_1 = -209\) s⁻¹ and \(s_2 = -4791\) s⁻¹, so

\[v_C(t) = 10 - 10.46e^{-209t} + 0.46e^{-4791t}\text{ V}\]

The fast term is gone within about 1 ms. The slow term then dominates, and \(v_C\) takes about 19 ms to come within 2% of 10 V.

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px;">
<label style="font-size:0.9em;">ζ: <input type="range" id="odZ" min="1.05" max="5" value="2" step="0.05" oninput="drawOD()"> <strong id="odZv">2.00</strong></label>
<label style="font-size:0.9em;">ω₀: <input type="range" id="odW" min="1" max="20" value="5" step="0.5" oninput="drawOD()"> <strong id="odWv">5.0</strong></label>
</div>
<canvas id="overdampedCanvas" width="690" height="320"></canvas>
<div id="odInfo" style="font-size:0.85em;margin-top:4px;color:#555;"></div>
</div>
<script>
var odChart=null;
function drawOD(){
  var z=+document.getElementById('odZ').value,w0=+document.getElementById('odW').value;
  document.getElementById('odZv').textContent=z.toFixed(2);document.getElementById('odWv').textContent=w0.toFixed(1);
  var a=z*w0,d=Math.sqrt(a*a-w0*w0),s1=-a+d,s2=-a-d;
  var tMax=5/Math.abs(s1),N=250,labels=[],data=[],ssLine=[];
  for(var i=0;i<=N;i++){var t=i*tMax/N;labels.push(t.toFixed(3));
    data.push(1+s2/(s1-s2)*Math.exp(s1*t)+s1/(s2-s1)*Math.exp(s2*t));ssLine.push(1);}
  var ds=[
    {label:'Overdamped Response (ζ='+z.toFixed(2)+')',data:data,borderColor:'#5A3EED',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Steady State = 1',data:ssLine,borderColor:'#D4A017',borderWidth:1,borderDash:[6,4],pointRadius:0,fill:false}
  ];
  if(odChart){odChart.data.labels=labels;odChart.data.datasets=ds;odChart.update();}
  else{odChart=new Chart(document.getElementById('overdampedCanvas'),{type:'line',data:{labels:labels,datasets:ds},options:{responsive:true,animation:{duration:0},plugins:{title:{display:true,text:'Overdamped Step Response',font:{size:14},color:'#333'},legend:{labels:{font:{size:11}}}},scales:{x:{title:{display:true,text:'Time (s)'},ticks:{maxTicksLimit:10,font:{size:10}}},y:{title:{display:true,text:'Voltage (V)'},min:0,max:1.15}}}});}
  document.getElementById('odInfo').innerHTML='s₁ = '+s1.toFixed(2)+' &nbsp;|&nbsp; s₂ = '+s2.toFixed(2)+' &nbsp;|&nbsp; α = '+a.toFixed(2)+' &nbsp;|&nbsp; No oscillation — two real negative roots';
}
drawOD();
</script>
</div>

---

## 7.8 Underdamped Response (\(0 < \zeta < 1\))

!!! mascot-definition "Sparky’s Definition — Underdamped Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    An underdamped response has \(0 < \zeta < 1\). The characteristic roots are complex conjugates, and the response oscillates with a decaying amplitude.

<div class="chapter-equation" markdown>

\[s_{1,2} = -\alpha \pm j\omega_d \qquad \omega_d = \omega_0\sqrt{1 - \zeta^2}\]

\[x(t) = x(\infty) + Ke^{-\alpha t}\cos(\omega_d t + \phi)\]

</div>

The response oscillates at the **damped natural frequency** \(\omega_d\) while its envelope decays with time constant \(1/\alpha\). The constants \(K\) and \(\phi\) come from the initial conditions. Two key performance metrics apply to a step response such as the series capacitor voltage:

**Percent Overshoot:**

<div class="chapter-equation" markdown>

\[PO = e^{-\pi\zeta/\sqrt{1-\zeta^2}} \times 100\%\]

**Settling time** (to within 2%, an approximation for light damping): \(\displaystyle t_s \approx \frac{4}{\alpha} = \frac{4}{\zeta\omega_0}\)

</div>

**Example.** With \(R = 40\) Ω: \(\zeta = 0.2\), \(\omega_d = 980\) rad/s (156 Hz), and the overshoot is 52.7%. A 10 V step therefore peaks near 15.3 V at \(t = \pi/\omega_d = 3.21\) ms, and settles in about \(4/200 = 20\) ms.

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px;">
<label style="font-size:0.9em;">ζ: <input type="range" id="udZ" min="0.02" max="0.95" value="0.2" step="0.02" oninput="drawUD()"> <strong id="udZv">0.20</strong></label>
<label style="font-size:0.9em;">ω₀: <input type="range" id="udW" min="1" max="20" value="5" step="0.5" oninput="drawUD()"> <strong id="udWv">5.0</strong></label>
</div>
<canvas id="underdampedCanvas" width="690" height="340"></canvas>
<div id="udInfo" style="font-size:0.85em;margin-top:4px;padding:6px;background:#FFF8E1;border-radius:6px;"></div>
</div>
<script>
var udChart=null;
function drawUD(){
  var z=+document.getElementById('udZ').value,w0=+document.getElementById('udW').value;
  document.getElementById('udZv').textContent=z.toFixed(2);document.getElementById('udWv').textContent=w0.toFixed(1);
  var a=z*w0,wd=w0*Math.sqrt(1-z*z),phi=Math.acos(z);
  var os=100*Math.exp(-Math.PI*z/Math.sqrt(1-z*z)),ts=4/(z*w0);
  var tMax=Math.max(ts*1.5,8/a),N=350,labels=[],resp=[],envU=[],envL=[],ssLine=[];
  for(var i=0;i<=N;i++){var t=i*tMax/N;labels.push(t.toFixed(3));
    var e=Math.exp(-a*t)/Math.sqrt(1-z*z);
    resp.push(1-e*Math.sin(wd*t+phi));envU.push(1+e);envL.push(1-e);ssLine.push(1);}
  var ds=[
    {label:'Response (ζ='+z.toFixed(2)+')',data:resp,borderColor:'#5A3EED',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Decay Envelope',data:envU,borderColor:'#D4A017',borderWidth:1.5,borderDash:[6,4],pointRadius:0,fill:false},
    {label:'',data:envL,borderColor:'#D4A017',borderWidth:1.5,borderDash:[6,4],pointRadius:0,fill:false},
    {label:'Steady State',data:ssLine,borderColor:'#43A047',borderWidth:1,borderDash:[4,4],pointRadius:0,fill:false}
  ];
  if(udChart){udChart.data.labels=labels;udChart.data.datasets=ds;udChart.options.plugins.title.text='Underdamped Oscillation Anatomy';udChart.update();}
  else{udChart=new Chart(document.getElementById('underdampedCanvas'),{type:'line',data:{labels:labels,datasets:ds},options:{responsive:true,animation:{duration:0},plugins:{title:{display:true,text:'Underdamped Oscillation Anatomy',font:{size:14},color:'#333'},legend:{labels:{font:{size:10},filter:function(item){return item.text!=='';}}}},scales:{x:{title:{display:true,text:'Time (s)'},ticks:{maxTicksLimit:10,font:{size:10}}},y:{title:{display:true,text:'Voltage (V)'},min:-0.4,max:2.2}}}});}
  document.getElementById('udInfo').innerHTML='<b>Overshoot:</b> <span style="color:#E53935">'+os.toFixed(1)+'%</span> &nbsp;|&nbsp; <b>Settling Time (2%):</b> '+ts.toFixed(3)+' s &nbsp;|&nbsp; <b>ω_d:</b> '+wd.toFixed(2)+' rad/s &nbsp;|&nbsp; <b>f_d:</b> '+(wd/(2*Math.PI)).toFixed(2)+' Hz';
}
drawUD();
</script>
</div>

---

## 7.9 Critically Damped Response (\(\zeta = 1\))

!!! mascot-definition "Sparky’s Definition — Critically Damped Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    A critically damped response has \(\zeta = 1\). There is a repeated root \(s = -\alpha = -\omega_0\), and it is the boundary between oscillating and non-oscillating behavior.

The general natural response is:

<div class="chapter-equation" markdown>

\[x(t) = (A_1 + A_2 t)e^{-\omega_0 t}\]

</div>

Starting from rest, critical damping reaches the final value faster than any overdamped circuit with the same \(\omega_0\), *without* overshoot. It is a common target for analog meter movements and positioning systems, where overshoot is unwelcome but speed matters.

**Example.** \(R = 2\sqrt{L/C} = 200\) Ω gives \(v_C(t) = 10\left[1 - (1 + 1000t)e^{-1000t}\right]\) V. At 1 ms it has reached 2.64 V, and it is within 2% of 10 V after about 5.8 ms, compared with 19 ms for the 500 Ω circuit.

!!! mascot-tip "Pro Tip: Critical Damping Versus a Little Overshoot"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    To achieve critical damping in a series RLC circuit, set \(R = 2\sqrt{L/C}\). If a small overshoot is acceptable, designers often choose \(\zeta \approx 0.7\) to \(0.8\). The gain depends on the tolerance band: for a 5% band, \(\zeta = 0.7\) settles about 39% sooner than \(\zeta = 1\). For a 2% band, \(\zeta = 0.7\) is no faster, but \(\zeta = 0.78\) settles about 38% sooner.

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px;">
<label style="font-size:0.9em;">ω₀: <input type="range" id="dcW" min="1" max="20" value="5" step="0.5" oninput="drawDC()"> <strong id="dcWv">5.0</strong></label>
<label style="font-size:0.9em;">ζ (under): <input type="range" id="dcZu" min="0.05" max="0.9" value="0.2" step="0.05" oninput="drawDC()"> <strong id="dcZuv">0.20</strong></label>
<label style="font-size:0.9em;">ζ (over): <input type="range" id="dcZo" min="1.5" max="5" value="3" step="0.1" oninput="drawDC()"> <strong id="dcZov">3.0</strong></label>
</div>
<canvas id="dampingCanvas" width="690" height="340"></canvas>
</div>
<script>
var dcChart=null;
function drawDC(){
  var w0=+document.getElementById('dcW').value,zu=+document.getElementById('dcZu').value,zo=+document.getElementById('dcZo').value;
  document.getElementById('dcWv').textContent=w0.toFixed(1);document.getElementById('dcZuv').textContent=zu.toFixed(2);document.getElementById('dcZov').textContent=zo.toFixed(1);
  var tMax=Math.max(4/(zu*w0),4/w0,4/(zo*w0)),N=300,labels=[],under=[],cr=[],over=[],ss=[];
  for(var i=0;i<=N;i++){var t=i*tMax/N;labels.push(t.toFixed(3));
    var au=zu*w0,wdu=w0*Math.sqrt(1-zu*zu);
    under.push(1-(1/Math.sqrt(1-zu*zu))*Math.exp(-au*t)*Math.sin(wdu*t+Math.acos(zu)));
    cr.push(1-(1+w0*t)*Math.exp(-w0*t));
    var ao=zo*w0,d=Math.sqrt(ao*ao-w0*w0),s1=-ao+d,s2=-ao-d;
    over.push(1+s2/(s1-s2)*Math.exp(s1*t)+s1/(s2-s1)*Math.exp(s2*t));ss.push(1);}
  var ds=[
    {label:'Underdamped (ζ='+zu.toFixed(2)+') — oscillates',data:under,borderColor:'#5A3EED',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Critically Damped (ζ=1.0) — fastest, no overshoot',data:cr,borderColor:'#D4A017',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Overdamped (ζ='+zo.toFixed(1)+') — slow, no oscillation',data:over,borderColor:'#E53935',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'Steady State',data:ss,borderColor:'#999',borderWidth:1,borderDash:[4,4],pointRadius:0,fill:false}
  ];
  if(dcChart){dcChart.data.labels=labels;dcChart.data.datasets=ds;dcChart.update();}
  else{dcChart=new Chart(document.getElementById('dampingCanvas'),{type:'line',data:{labels:labels,datasets:ds},options:{responsive:true,animation:{duration:0},plugins:{title:{display:true,text:'Three Damping Regimes Comparison',font:{size:14},color:'#333'},legend:{labels:{font:{size:10}}}},scales:{x:{title:{display:true,text:'Time (s)'},ticks:{maxTicksLimit:10,font:{size:10}}},y:{title:{display:true,text:'Voltage (V)'},min:-0.3,max:2.0}}}});}
}
drawDC();
</script>
</div>

---

## 7.10 Resonant Frequency

!!! mascot-definition "Sparky’s Definition — Resonant Frequency"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The resonant frequency of a series or ideal parallel RLC circuit is the frequency of a sinusoidal source at which the inductive and capacitive reactances are equal, so their effects cancel.

**Resonance** occurs when inductive reactance equals capacitive reactance:

<div class="chapter-equation" markdown>

\[X_L = X_C \implies \omega_r L = \frac{1}{\omega_r C} \implies \omega_r = \frac{1}{\sqrt{LC}} = \omega_0\]

</div>

At resonance in a **series RLC** circuit, impedance is minimum (equal to R) and current is maximum. The voltages \(V_L\) and \(V_C\) have equal magnitude but are 180° out of phase, so they cancel around the loop. Each one individually can *exceed* the source voltage.

At resonance in an ideal **parallel RLC** circuit, impedance is maximum (equal to R), source current is minimum, and the current circulating between L and C can exceed the source current.

**Worked example.** A 1 V RMS sinusoidal source drives a series circuit with \(R = 10\) Ω, \(L = 100\) mH and \(C = 10\) μF. Compare 159.2 Hz (resonance) with twice that frequency.

| Quantity (RMS) | At \(f_0 = 159.2\) Hz | At \(2f_0 = 318.3\) Hz |
|---|---:|---:|
| \(X_L\) | 100 Ω | 200 Ω |
| \(X_C\) | 100 Ω | 50 Ω |
| \(\lvert Z\rvert = \sqrt{R^2 + (X_L - X_C)^2}\) | 10 Ω | 150.3 Ω |
| Current | 100 mA | 6.65 mA |
| \(V_C\) | 10 V | 0.33 V |

At resonance a 1 V source produces 10 V across the capacitor and 10 V across the inductor.

!!! mascot-warning "Resonance Can Multiply Voltage"
    ![Sparky giving a safety warning](../../img/mascots/warning.png){ .mascot-admonition-img }

    Series resonance can put many times the source voltage across L and C. Check the capacitor's voltage rating against the *peak* value (\(\sqrt{2} \times\) RMS for a sine wave), and do not touch the terminals of a driven high-Q circuit.

In the explorer below, start with R = 10 Ω, then raise R and watch the height and width of the current peak. The curve is normalized to its own maximum, so compare widths, and read its f_low and f_high values as high-Q approximations.

<div class="microsim-frame">
<div class="msim-box"><button class="msim-btn" onclick="toggleFS(this)">⛶ Fullscreen</button>
<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:6px;">
<label style="font-size:0.9em;">R (Ω): <input type="range" id="resR" min="1" max="200" value="10" step="1" oninput="drawRes()"> <strong id="resRv">10</strong></label>
<label style="font-size:0.9em;">L (mH): <input type="range" id="resL" min="1" max="100" value="10" step="1" oninput="drawRes()"> <strong id="resLv">10</strong></label>
<label style="font-size:0.9em;">C (μF): <input type="range" id="resC" min="0.1" max="10" value="1" step="0.1" oninput="drawRes()"> <strong id="resCv">1.0</strong></label>
</div>
<canvas id="resonanceCanvas" width="690" height="340"></canvas>
<div id="resInfo" style="font-size:0.9em;margin-top:4px;padding:6px;background:#F8F6FF;border-radius:6px;"></div>
</div>
<script>
var resChart=null;
function drawRes(){
  var R=+document.getElementById('resR').value,Lm=+document.getElementById('resL').value,Cu=+document.getElementById('resC').value;
  document.getElementById('resRv').textContent=R;document.getElementById('resLv').textContent=Lm;document.getElementById('resCv').textContent=Cu.toFixed(1);
  var L=Lm*1e-3,C=Cu*1e-6,f0=1/(2*Math.PI*Math.sqrt(L*C)),Q=(1/R)*Math.sqrt(L/C),BW=f0/Q;
  var fMin=f0*0.05,fMax=f0*20,N=350,labels=[],mag=[],db3Line=[];
  var peak=0;
  for(var i=0;i<=N;i++){var f=fMin*Math.pow(fMax/fMin,i/N);labels.push(f.toFixed(0));
    var XL=2*Math.PI*f*L,XC=1/(2*Math.PI*f*C),H=1/Math.sqrt(R*R+(XL-XC)*(XL-XC));
    if(H>peak)peak=H;mag.push(H);}
  for(var i=0;i<mag.length;i++){mag[i]/=peak;db3Line.push(0.707);}
  var ds=[
    {label:'Normalized |I/V|',data:mag,borderColor:'#5A3EED',borderWidth:2.5,pointRadius:0,fill:false},
    {label:'-3dB (0.707)',data:db3Line,borderColor:'#E53935',borderWidth:1,borderDash:[5,5],pointRadius:0,fill:false}
  ];
  if(resChart){resChart.data.labels=labels;resChart.data.datasets=ds;resChart.update();}
  else{resChart=new Chart(document.getElementById('resonanceCanvas'),{type:'line',data:{labels:labels,datasets:ds},options:{responsive:true,animation:{duration:0},plugins:{title:{display:true,text:'Series RLC Resonance Explorer',font:{size:14},color:'#333'},legend:{labels:{font:{size:10}}}},scales:{x:{title:{display:true,text:'Frequency (Hz)'},ticks:{maxTicksLimit:10,font:{size:10}}},y:{title:{display:true,text:'Normalized |I|'},min:0,max:1.15}}}});}
  document.getElementById('resInfo').innerHTML='<b style="color:#5A3EED">f₀ = '+f0.toFixed(1)+' Hz</b> &nbsp;|&nbsp; <b style="color:#D4A017">Q = '+Q.toFixed(2)+'</b> &nbsp;|&nbsp; <b>BW = '+BW.toFixed(1)+' Hz</b> &nbsp;|&nbsp; f_low ≈ '+(f0-BW/2).toFixed(1)+' Hz, f_high ≈ '+(f0+BW/2).toFixed(1)+' Hz';
}
drawRes();
</script>
</div>

---

## 7.11 Quality Factor

!!! mascot-definition "Sparky’s Definition — Quality Factor"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The quality factor \(Q\) is a dimensionless measure of how sharp a resonance is. It equals \(2\pi\) times the energy stored divided by the energy lost per cycle at resonance.

<div class="chapter-equation" markdown>

Series RLC: \(\displaystyle Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}\)

Parallel RLC: \(\displaystyle Q = \omega_0 CR = R\sqrt{\frac{C}{L}}\)

Relationship to damping: \(\displaystyle Q = \frac{1}{2\zeta}\)

</div>

A high Q means little loss: the circuit rings for many cycles after a step and responds strongly to only a narrow range of frequencies. A rough count is that Q cycles of free ringing pass before the amplitude falls to about 4% of its starting value.

**Worked example.** For the series circuit with \(L = 100\) mH and \(C = 10\) μF, \(Q = 100/R\). With \(R = 10\) Ω, \(Q = 10\) and \(\zeta = 0.05\). With \(R = 200\) Ω, \(Q = 0.5\), which is critical damping. In the resonance example above, \(V_C = Q \times V_S = 10 \times 1 = 10\) V RMS.

You can also estimate Q from a measured step response. Count the ringing peaks on an oscilloscope: a circuit that rings visibly for about ten cycles has a Q near 10, while one that overshoots once and settles has a Q close to 1. This is a quick way to catch unexpected resistance. If a circuit you designed for \(Q = 10\) stops ringing after five cycles, look for winding, wiring or generator resistance that you left out of R.

### Bandwidth

!!! mascot-definition "Sparky’s Definition — Bandwidth"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The bandwidth of a resonant circuit is the width of the frequency range between its two half-power points, where the response is \(1/\sqrt{2}\) (0.707, or −3 dB) of its peak.

<div class="chapter-equation" markdown>

\[BW = \frac{f_0}{Q}\text{ Hz}\]

For series RLC this is \(BW = R/(2\pi L)\) Hz. For parallel RLC it is \(BW = 1/(2\pi RC)\) Hz.

</div>

| Q | Bandwidth (at f₀ = 1 MHz) | Typical use |
|---|---------------------------|-------------|
| 10 | 100 kHz | Broad band-pass filter |
| 100 | 10 kHz | IF stage |
| 10,000 | 100 Hz | Quartz crystal |

**Worked example.** Take the \(Q = 10\) circuit, where \(f_0 = 159.2\) Hz. Then \(BW = 159.2/10 = 15.9\) Hz. The exact half-power frequencies are 151.4 Hz and 167.3 Hz. They are only approximately symmetric about \(f_0\); exactly, \(f_0\) is their geometric mean, \(\sqrt{f_1 f_2}\). Halving R to 5 Ω doubles Q and halves the bandwidth to 8.0 Hz without moving \(f_0\).

**Try it.** To measure bandwidth, drive the series circuit with a sine-wave generator and record the RMS voltage across R, which follows the current. Find the frequency of the peak, then tune below and above it until the reading falls to 0.707 of the peak. Subtract the two frequencies. Watch the generator amplitude while you sweep: near resonance the circuit draws the most current, so the generator's output resistance can lower its terminal voltage. Compare the ratio of resistor voltage to generator terminal voltage if it does.

Narrow is not always better. A radio front end needs enough bandwidth to pass the whole signal of one station while rejecting its neighbors.

!!! mascot-tip "Practical Q Limits"
    ![Sparky giving a tip](../../img/mascots/tip.png){ .mascot-admonition-img }

    Real inductors have winding resistance and core losses, which usually limit discrete LC circuits to a Q of a few hundred at most, often much less. Include that resistance in R. Much higher Q requires quartz crystals or other mechanical resonators.

---

## 7.12 Pulse Response

!!! mascot-definition "Sparky’s Definition — Pulse Response"
    ![Sparky the Lightbulb](../../img/mascots/neutral.png){ .mascot-admonition-img }

    The pulse response is the output of a circuit when its input switches from one level to another, stays there for a duration \(T_p\), and switches back.

A rectangular pulse is an upward step followed, \(T_p\) later, by an equal downward step. For a linear circuit starting from rest, superposition gives

\[y_{pulse}(t) = y_{step}(t) - y_{step}(t - T_p)\]

where \(y_{step}(t - T_p)\) is zero until \(t = T_p\).

**Example.** Drive the critically damped circuit (\(R = 200\) Ω) with 10 V pulses of different widths:

| Pulse width \(T_p\) | Peak \(v_C\) | What you see |
|---|---:|---|
| 0.5 ms | 1.8 V | A small delayed bump |
| 2 ms | 6.3 V | The capacitor never reaches 10 V |
| 10 ms | 10.0 V | Nearly complete rise, then a fall |

The peak arrives after the input has already dropped, because the inductor current cannot stop instantly.

**Try it.** Feed a square wave into the series circuit and view \(v_C\) on an oscilloscope. With \(R = 40\) Ω total, use about 20 Hz or less so each 25 ms half-period lets the ringing die out. Predict a ringing period of \(2\pi/\omega_d = 6.4\) ms, then raise R and watch the ringing disappear.

---

<a id="712-key-formulas-summary"></a>

## 7.13 Key Formulas Summary

<div class="equation-reference" markdown>

| Parameter | Series RLC | Parallel RLC |
|-----------|------------|--------------|
| Damping coefficient \(\alpha\) | \(R/(2L)\) | \(1/(2RC)\) |
| Natural frequency \(\omega_0\) | \(1/\sqrt{LC}\) | \(1/\sqrt{LC}\) |
| Damping ratio \(\zeta\) | \((R/2)\sqrt{C/L}\) | \((1/(2R))\sqrt{L/C}\) |
| Quality factor Q | \((1/R)\sqrt{L/C}\) | \(R\sqrt{C/L}\) |
| Bandwidth (rad/s) | \(R/L\) | \(1/(RC)\) |
| Bandwidth (Hz) | \(R/(2\pi L)\) | \(1/(2\pi RC)\) |

</div>

**Response classification:**

- Overdamped (\(\zeta > 1\)): \(x(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}\), two distinct real roots
- Critically damped (\(\zeta = 1\)): \(x(t) = (A_1 + A_2 t)e^{-\omega_0 t}\), repeated root
- Underdamped (\(\zeta < 1\)): \(x(t) = Ke^{-\alpha t}\cos(\omega_d t + \phi)\), \(\omega_d = \omega_0\sqrt{1-\zeta^2}\)

**Key relationships:** \(Q = 1/(2\zeta)\), \(\quad BW = f_0/Q\), \(\quad PO = e^{-\pi\zeta/\sqrt{1-\zeta^2}} \times 100\%\)

## 7.14 Recap and Self-Check

- Two independent energy stores make a second-order circuit.
- \(\omega_0\) comes from L and C. \(\alpha\) also depends on R, differently for series and parallel circuits.
- \(\zeta = \alpha/\omega_0\) sets the shape: overdamped, critically damped or underdamped.
- Light damping means large overshoot, long ringing, high Q and narrow bandwidth.

**Self-check.** Answer each before opening it.

??? question "1. In a parallel RLC circuit, you increase R. Does the response ring more or less?"
    More. \(\alpha = 1/(2RC)\) falls, so \(\zeta\) falls.

??? question "2. A series circuit has L = 100 mH and C = 10 μF. What happens to \(\omega_0\) and \(\zeta\) if R goes from 40 Ω to 80 Ω?"
    \(\omega_0\) stays 1000 rad/s. \(\zeta\) doubles from 0.2 to 0.4, so the circuit is still underdamped but overshoots less (25.4% instead of 52.7%).

??? question "3. Why can a 1 V source produce 10 V across a capacitor without creating energy?"
    Energy builds up over many cycles and is stored in L and C. In steady state the source only replaces what the resistance dissipates. The capacitor voltage is cancelled by an equal, opposite inductor voltage.

??? question "4. A circuit resonates at 10 kHz with Q = 25. What is its bandwidth?"
    \(BW = f_0/Q = 10{,}000/25 = 400\) Hz.

??? question "5. Why does a very short pulse produce only a small output?"
    The downward step arrives before the circuit has had time to charge, so it cancels most of the response to the upward step.

[See Annotated References](./references.md)

<details markdown>
<summary>Concepts and impact scores (18)</summary>

| Concept | Concept Impact Score |
|---------|---------------------:|
| Second-Order Circuits | 9 |
| RLC Circuit | 73 |
| Series RLC | — |
| Parallel RLC | — |
| Characteristic Equation | — |
| Damping Coefficient | — |
| Natural Frequency | 47 |
| Damping Ratio | 13 |
| Overdamped Response | 1 |
| Critically Damped Response | 1 |
| Underdamped Response | 1 |
| Damped Natural Frequency | — |
| Percent Overshoot | — |
| Settling Time | — |
| Resonant Frequency | 24 |
| Quality Factor | 12 |
| Bandwidth | 31 |
| Pulse Response | 1 |

</details>

</div>
