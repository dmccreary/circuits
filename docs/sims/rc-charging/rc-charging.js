// CANVAS_HEIGHT: 640
// RC Charging / Discharging Circuit MicroSim
// SPDT switch on the top rail:
//   Position A (left)  — battery + R₁ charges the capacitor
//   Position B (right) — capacitor discharges through R₂
// Capacitor sits in the centre; switch common connects down to cap top.
// All controls are canvas-based (no DOM elements) for iframe compatibility.
//
// animationTime and lineWidth are globals declared in circuit-lib.js

// ── Canvas dimensions ──────────────────────────────────────────────────────
let canvasWidth   = 580;
let circuitHeight = 262;
let graphHeight   = 218;
let controlHeight = 160;   // button row, hint row, 4 slider rows
let drawHeight;
let canvasHeight;
let containerWidth;

// lineWidth is used by drawAnimatedWire in circuit-lib.js
let lineWidth = 3;

// ── Animation / switch state ───────────────────────────────────────────────
let isAnimating = false;

// 'A' = charging side, 'B' = discharging side; start at A (stopped)
let switchPos = 'A';

// ── Simulation state ───────────────────────────────────────────────────────
let simTime    = 0;    // s since last switch flip (for exponential formula)
let absTime    = 0;    // s since Start was pressed (graph x-axis)
let vcAtSwitch = 0;    // Vc when switch last changed position
let vcNow      = 0;    // current capacitor voltage (V)
let iNow       = 0;    // current (mA): positive = charging, negative = discharging

let graphData  = [];   // [{t, vc, i, phase}]

// ── Circuit parameters ─────────────────────────────────────────────────────
let vs    = 9;    // source voltage (V)
let r1Val = 10;   // charge resistance (kΩ)
let r2Val = 10;   // discharge resistance (kΩ)
let cVal  = 10;   // capacitance (µF)
let tau1  = 0;    // charge time constant R₁·C (s)
let tau2  = 0;    // discharge time constant R₂·C (s)

// ── Layout ─────────────────────────────────────────────────────────────────
let sliderLeftMargin = 200;
let sliderX, sliderWidth;
let sy1, sy2, sy3, sy4;

// Button geometry
let startBtnX, startBtnY, startBtnW = 80,  startBtnH = 26;
let resetBtnX, resetBtnY, resetBtnW = 70,  resetBtnH = 26;
let swBtnX,   swBtnY,   swBtnW = 140, swBtnH = 26;

// Switch hit-box (circuit diagram) – set each frame in drawCircuit
let swAXg = 0, swBXg = 0, swYg = 0;

// ══════════════════════════════════════════════════════════════════════════
// SETUP
// ══════════════════════════════════════════════════════════════════════════

function setup() {
    drawHeight   = circuitHeight + graphHeight;
    canvasHeight = drawHeight + controlHeight;
    updateCanvasSize();

    const canvas = createCanvas(containerWidth, canvasHeight);
    canvas.parent(document.querySelector('main'));

    computeLayout();
    recalculate();

    describe(
        'RC charging and discharging circuit. ' +
        'Switch position A charges the capacitor via the battery and R1. ' +
        'Switch position B discharges it through R2.',
        LABEL
    );
}

function computeLayout() {
    sliderX     = sliderLeftMargin;
    sliderWidth = containerWidth - sliderX - 20;

    sy1 = drawHeight + 74;
    sy2 = drawHeight + 98;
    sy3 = drawHeight + 122;
    sy4 = drawHeight + 146;

    startBtnX = 15;  startBtnY = drawHeight + 10;
    resetBtnX = 105; resetBtnY = drawHeight + 10;
    swBtnX    = 185; swBtnY   = drawHeight + 10;
}

// ══════════════════════════════════════════════════════════════════════════
// DRAW LOOP
// ══════════════════════════════════════════════════════════════════════════

function draw() {
    background(255);

    if (isAnimating) {
        if (graphData.length === 0) {   // start the trace at t = 0
            const i0 = switchPos === 'A' ? (vs - vcNow) / r1Val : -vcNow / r2Val;
            graphData.push({ t: 0, vc: vcNow, i: i0, phase: switchPos });
        }
        const tau_cur = switchPos === 'A' ? tau1 : tau2;
        const dt_sim  = (deltaTime / 1000) * max(tau_cur, 0.001);
        simTime  += dt_sim;
        absTime  += dt_sim;
        animationTime += deltaTime;

        if (switchPos === 'A') {
            // Charge toward Vs
            vcNow = vs - (vs - vcAtSwitch) * Math.exp(-simTime / max(tau1, 1e-9));
            iNow  = (vs - vcNow) / max(r1Val, 0.001);       // mA, positive
            vcNow = constrain(vcNow, 0, vs);
        } else {
            // Discharge toward 0
            vcNow = vcAtSwitch * Math.exp(-simTime / max(tau2, 1e-9));
            iNow  = -(vcNow / max(r2Val, 0.001));            // mA, negative
            vcNow = constrain(vcNow, 0, vs);
        }

        const tau_cur2 = switchPos === 'A' ? tau1 : tau2;
        const lastT    = graphData.length > 0 ? graphData[graphData.length - 1].t : -Infinity;
        if (absTime - lastT > max(tau_cur2, 0.001) * 0.02) {
            graphData.push({ t: absTime, vc: vcNow, i: iNow, phase: switchPos });
        }
    }

    drawCircuit();

    stroke(180); strokeWeight(1);
    line(0, circuitHeight, containerWidth, circuitHeight);

    drawGraphs();
    drawControls();
}

function recalculate() {
    tau1 = r1Val * cVal * 0.001;   // kΩ × µF × 1e-3 → s
    tau2 = r2Val * cVal * 0.001;
}

// ══════════════════════════════════════════════════════════════════════════
// CIRCUIT DRAWING
//
//  Layout (all x/y as fractions of containerWidth / fixed heights):
//
//     batX          r1Left     r1Right  swAX   swCX    swBX    r2X
//      |              |           |       |      |       |       |
//  topY ─ (bat+) ──[R₁]───────────── A ─ SW ─ B ──────────[R₂]─┐
//                                         │(C)                    │
//                                       [cap]                  (r2 wire down)
//                                         │                       │
//  botY ──── (bat−) ────────────────────────────────────────────────
//
// ══════════════════════════════════════════════════════════════════════════

function drawCircuit() {
    push();

    const W    = containerWidth;
    const topY = 74;
    const botY = 214;

    // Key x-positions
    const batX   = Math.floor(W * 0.10);
    const r1W    = Math.floor(W * 0.13);
    const r1Left = Math.floor(W * 0.18);
    const r1Right = r1Left + r1W;

    const swAX   = Math.floor(W * 0.40);   // terminal A
    const swCX   = Math.floor(W * 0.52);   // common – pivot
    const swBX   = Math.floor(W * 0.64);   // terminal B
    const swY    = topY;

    const r2X    = Math.floor(W * 0.82);
    const r2H    = Math.floor(W * 0.14);
    const r2TopY = topY + 8;
    const r2BotY = r2TopY + r2H;

    const capX    = swCX;
    const capTopY = swY + 30;
    const capMidY = Math.round((capTopY + botY) / 2);
    const plateW  = 48;
    const gapH    = 22;

    // Expose switch hit-box for mouse interaction
    swAXg = swAX; swBXg = swBX; swYg = swY;

    // ── Animated-wire helper ───────────────────────────────────────────────
    const I0charge = vs / max(r1Val, 0.001);
    let iFrac = 0;
    if (isAnimating && switchPos === 'A') {
        iFrac = iNow / max(I0charge, 0.001);
    } else if (isAnimating && switchPos === 'B') {
        const I0dis = vcAtSwitch / max(r2Val, 0.001);
        iFrac = abs(iNow) / max(I0dis, 0.001);
    }
    const eSpeed = constrain(iFrac, 0, 1) * 0.06;
    const active = isAnimating && iFrac > 0.005;

    // Only the loop closed by the switch carries current:
    //   A: battery → R₁ → capacitor → battery;  B: capacitor → R₂ → capacitor
    function wire(x1, y1, x2, y2, on) {
        if (on) {
            drawAnimatedWire(x1, y1, x2, y2, eSpeed, 1.0);
        } else {
            stroke(0); strokeWeight(lineWidth); line(x1, y1, x2, y2);
        }
    }
    const onA = active && switchPos === 'A';
    const onB = active && switchPos === 'B';

    drawSwitchPanel(swAX, swBX, swY, switchPos);   // behind the wires

    // ── Title ──────────────────────────────────────────────────────────────
    fill(0); noStroke(); textSize(16); textAlign(CENTER, TOP);
    text('RC Charging / Discharging Circuit', W / 2, 8);

    // ── Battery (left vertical) ────────────────────────────────────────────
    const batMidY = Math.round((topY + botY) / 2);
    wire(batX, batMidY - 18, batX, topY, onA);
    wire(batX, botY, batX, batMidY + 18, onA);

    stroke(0); strokeWeight(2);
    line(batX - 15, batMidY - 18, batX + 15, batMidY - 18);
    strokeWeight(5);
    line(batX - 9,  batMidY - 9,  batX + 9,  batMidY - 9);
    strokeWeight(2);
    line(batX - 15, batMidY + 9,  batX + 15, batMidY + 9);
    strokeWeight(5);
    line(batX - 9,  batMidY + 18, batX + 9,  batMidY + 18);

    fill(0); noStroke(); textSize(12);
    textAlign(RIGHT, CENTER);
    text('+', batX - 20, batMidY - 18);
    text('−', batX - 20, batMidY + 18);
    textAlign(LEFT, CENTER);
    text(vs + ' V', batX + 22, batMidY);

    // ── Top rail: bat+ → R₁ → terminal A ──────────────────────────────────
    wire(batX, topY, r1Left, topY, onA);
    drawRHoriz(r1Left, topY, r1W, r1Val, 'R₁');
    wire(r1Right, topY, swAX, topY, onA);

    // ── Terminal B → horizontal wire → R₂ top ─────────────────────────────
    wire(swBX, swY, r2X, swY, onB);
    wire(r2X, swY, r2X, r2TopY, false);
    wire(r2X, r2BotY, r2X, botY, onB);
    drawRVert(r2X, r2TopY, r2H, r2Val, 'R₂');

    // ── Common → cap top plate ────────────────────────────────────────────
    // Charging current flows down into the top plate, discharging current flows up out of it
    if (onB) wire(capX, capMidY - gapH / 2, swCX, swY, true);
    else     wire(swCX, swY, capX, capMidY - gapH / 2, onA);

    // ── Capacitor (vertical) ──────────────────────────────────────────────
    const chFrac = constrain(vcNow / max(vs, 0.001), 0, 1);
    if (chFrac > 0.01) {
        const fillH = (gapH - 6) * chFrac;
        noStroke();
        fill(lerp(160, 30, chFrac), lerp(200, 100, chFrac), 255, 190);
        rectMode(CENTER);
        rect(capX, capMidY, plateW * 0.72, max(fillH, 2));
        rectMode(CORNER);
    }
    stroke(0); strokeWeight(5);
    line(capX - plateW / 2, capMidY - gapH / 2, capX + plateW / 2, capMidY - gapH / 2);
    line(capX - plateW / 2, capMidY + gapH / 2, capX + plateW / 2, capMidY + gapH / 2);

    // Cap bottom → botY
    if (onB) wire(capX, botY, capX, capMidY + gapH / 2, true);
    else     wire(capX, capMidY + gapH / 2, capX, botY, onA);

    fill(200, 0, 0); noStroke(); textSize(12); textAlign(RIGHT, CENTER);
    text('+', capX - plateW / 2 - 6, capMidY - gapH / 2);
    fill(0, 0, 200);
    text('−', capX - plateW / 2 - 6, capMidY + gapH / 2);
    fill(0); noStroke(); textSize(12); textAlign(LEFT, CENTER);
    text('C = ' + cVal + ' µF', capX + plateW / 2 + 8, capMidY - 10);
    fill(0, 70, 190);
    text('Vc = ' + vcNow.toFixed(2) + ' V', capX + plateW / 2 + 8, capMidY + 8);

    // ── SPDT switch (after the wires so its dots and blade stay on top) ────
    drawSPDTSwitch(swAX, swCX, swBX, swY, switchPos);

    // ── Ground symbols ─────────────────────────────────────────────────────
    drawGndSymbol(capX, botY);
    drawGndSymbol(r2X,  botY);

    // ── Bottom rail: bat− ↔ cap ↔ R₂ ──────────────────────────────────────
    wire(capX, botY, batX, botY, onA);
    wire(r2X, botY, capX, botY, onB);

    // ── Live readouts ──────────────────────────────────────────────────────
    fill(0, 70, 190); noStroke(); textSize(12); textAlign(LEFT, TOP);
    const lblY = botY + 22;
    const iLabel = switchPos === 'A' ? 'I_charge' : 'I_disch';
    text(iLabel + ' = ' + abs(iNow).toFixed(3) + ' mA', batX + 10, lblY);
    text('τ = ' + formatTau(switchPos === 'A' ? tau1 : tau2), batX + 180, lblY);

    pop();
}

// ── Horizontal resistor (zigzag) ──────────────────────────────────────────
function drawRHoriz(x, railY, w, rKohms, label) {
    push();
    stroke(0); strokeWeight(lineWidth); noFill();
    const ew = w * 0.15, peaks = 6;
    const pw = (w - 2 * ew) / peaks, ph = 9;
    line(x,         railY, x + ew,      railY);
    line(x + w - ew, railY, x + w,      railY);
    beginShape();
    vertex(x + ew, railY);
    for (let i = 0; i < peaks; i++) {
        vertex(x + ew + i * pw + pw / 2, (i % 2 === 0) ? railY - ph : railY + ph);
    }
    vertex(x + w - ew, railY);
    endShape();
    fill(0); noStroke(); textSize(12); textAlign(CENTER, BOTTOM);
    text((label || 'R') + ' = ' + rKohms + ' kΩ', x + w / 2, railY - ph - 3);
    pop();
}

// ── Vertical resistor (zigzag) ────────────────────────────────────────────
function drawRVert(x, topYr, h, rKohms, label) {
    push();
    stroke(0); strokeWeight(lineWidth); noFill();
    const eh = h * 0.15, peaks = 6;
    const ph = (h - 2 * eh) / peaks, pw = 9;
    line(x, topYr,          x, topYr + eh);
    line(x, topYr + h - eh, x, topYr + h);
    beginShape();
    vertex(x, topYr + eh);
    for (let i = 0; i < peaks; i++) {
        vertex((i % 2 === 0) ? x + pw : x - pw, topYr + eh + i * ph + ph / 2);
    }
    vertex(x, topYr + h - eh);
    endShape();
    fill(0); noStroke(); textSize(12); textAlign(LEFT, CENTER);
    text((label || 'R') + ' = ' + rKohms + ' kΩ', x + pw + 8, topYr + h / 2);
    pop();
}

// ── Ground symbol ─────────────────────────────────────────────────────────
function drawGndSymbol(x, y) {
    push();
    stroke(0); strokeWeight(2);
    line(x,      y,      x,      y + 8);
    line(x - 10, y + 8,  x + 10, y + 8);
    line(x - 6,  y + 12, x + 6,  y + 12);
    line(x - 2,  y + 16, x + 2,  y + 16);
    pop();
}

// ── SPDT switch ───────────────────────────────────────────────────────────
// Three terminals at the same Y: A (left), C/common (centre), B (right)
function drawSwitchPanel(xA, xB, y, pos) {
    push();
    const padX = 14, padTop = 40, padBot = 16;
    noStroke();
    fill(pos === 'A' ? color(210, 255, 215, 200) : color(210, 230, 255, 200));
    rect(xA - padX, y - padTop, (xB - xA) + padX * 2, padTop + padBot, 4);
    pop();
}

function drawSPDTSwitch(xA, xC, xB, y, pos) {
    push();
    fill(0); stroke(0); strokeWeight(1);
    circle(xA, y, 9);
    circle(xC, y, 9);
    circle(xB, y, 9);

    fill(0); noStroke(); textSize(12); textAlign(CENTER, BOTTOM);
    text('A', xA, y - 6);
    text('B', xB, y - 6);

    stroke(0); strokeWeight(3);
    if (pos === 'A') {
        line(xC, y, xA, y);   // blade left → charging
    } else {
        line(xC, y, xB, y);   // blade right → discharging
    }

    fill(pos === 'A' ? color(0, 130, 0) : color(0, 70, 180));
    noStroke(); textSize(12); textAlign(CENTER, BOTTOM);
    text(pos === 'A' ? 'Pos A — charging' : 'Pos B — discharging',
         (xA + xB) / 2, y - 23);
    pop();
}

// ══════════════════════════════════════════════════════════════════════════
// GRAPHS
// Left panel  : Vc(t) — blue = charging, orange = discharging
// Right panel : |I(t)|
// ══════════════════════════════════════════════════════════════════════════

function drawGraphs() {
    push();

    const gTop    = circuitHeight + 44;
    const gBottom = circuitHeight + graphHeight - 38;
    const gMid    = Math.round(containerWidth / 2);
    const g1Left  = 44,        g1Right = gMid - 16;
    const g2Left  = gMid + 44, g2Right = containerWidth - 18;

    const totalT = max(absTime, 5 * max(tau1, tau2), 1e-6);
    // Discharge starts at Vs/R₂, which is larger than Vs/R₁ when R₂ is the smaller resistor
    const Imax   = max(vs / max(min(r1Val, r2Val), 0.001), 0.001);   // mA
    const colA = color(0, 100, 220), colB = color(210, 70, 0);

    // Shared axis helpers: ticks every "step" of the larger time constant, so the
    // labels stay correct after several switch flips stretch the time axis
    const tauMax  = max(tau1, tau2, 1e-9);
    const tauName = tau1 === tau2 ? 'τ' : (tau1 > tau2 ? 'τ₁' : 'τ₂');
    const nTau    = totalT / tauMax;
    const tauStep = max(1, niceStep(nTau / 5));
    function timeAxis(left, right) {
        for (let k = 0; k <= nTau * 1.0001; k += tauStep) {
            const gx = map(k, 0, nTau, left, right);
            noStroke(); fill(80); textSize(10); textAlign(CENTER, TOP);
            text(k + 'τ', gx, gBottom + 4);
            if (k > 0) { stroke(220); strokeWeight(0.5); line(gx, gTop, gx, gBottom); }
        }
        noStroke(); fill(80); textSize(11); textAlign(CENTER, TOP);
        text('Time (' + tauName + ' = ' + formatTau(tauMax) + ')', (left + right) / 2, gBottom + 18);
    }
    function valueAxis(vMin, vMax, step, left, right) {
        for (let v = Math.ceil(vMin / step) * step; v <= vMax + step * 0.001; v += step) {
            const gy = map(v, vMin, vMax, gBottom, gTop);
            noStroke(); fill(80); textSize(10); textAlign(RIGHT, CENTER);
            text(formatTick(v, step), left - 5, gy);
            stroke(220); strokeWeight(0.5); line(left, gy, right, gy);
        }
    }
    function plotFrame(left, right, title) {
        fill(0); noStroke(); textSize(12); textAlign(CENTER, TOP);
        text(title, (left + right) / 2, circuitHeight + 7);
        stroke(0); strokeWeight(1);
        line(left, gTop, left, gBottom);
        line(left, gBottom, right, gBottom);
    }
    // Legend centred on its own row between the plot title and the plot
    function legend(left, right, nameA, colA, nameB, colB) {
        textSize(11); textAlign(LEFT, CENTER);
        const wA = textWidth(nameA), total = wA + textWidth(nameB) + 18 * 2 + 16;
        let lx = (left + right) / 2 - total / 2;
        const ly = circuitHeight + 30;
        for (const [name, col] of [[nameA, colA], [nameB, colB]]) {
            stroke(col); strokeWeight(2.5); line(lx, ly, lx + 13, ly);
            noStroke(); fill(col); text(name, lx + 18, ly);
            lx += 18 + wA + 16;
        }
    }
    function trace(key, vMin, vMax, left, right, colA, colB) {
        let prev = null;
        strokeWeight(2.5);
        for (const pt of graphData) {
            const gx = constrain(map(pt.t, 0, totalT, left, right), left, right);
            const gy = constrain(map(key(pt), vMin, vMax, gBottom, gTop), gTop, gBottom);
            if (prev) { stroke(pt.phase === 'A' ? colA : colB); line(prev.x, prev.y, gx, gy); }
            prev = { x: gx, y: gy };
        }
    }

    // ── Voltage graph ──────────────────────────────────────────────────────
    plotFrame(g1Left, g1Right, 'Capacitor Voltage  Vc(t)  (V)');
    legend(g1Left, g1Right, 'charging (A)', colA, 'discharging (B)', colB);
    valueAxis(0, vs, niceStep(vs / 5), g1Left, g1Right);
    timeAxis(g1Left, g1Right);
    drawDashedLine(g1Left, gTop, g1Right, gTop, [4, 4], color(100, 100, 220));
    trace(pt => pt.vc, 0, vs, g1Left, g1Right, colA, colB);

    // ── Current graph ──────────────────────────────────────────────────────
    plotFrame(g2Left, g2Right, 'Circuit Current  |I(t)|  (mA)');
    legend(g2Left, g2Right, 'charging (A)', colA, 'discharging (B)', colB);
    valueAxis(0, Imax, niceStep(Imax / 5), g2Left, g2Right);
    timeAxis(g2Left, g2Right);
    drawDashedLine(g2Left, gTop, g2Right, gTop, [4, 4], color(220, 80, 80));
    trace(pt => abs(pt.i), 0, Imax, g2Left, g2Right, colA, colB);

    pop();
}

// ══════════════════════════════════════════════════════════════════════════
// CONTROLS
// ══════════════════════════════════════════════════════════════════════════

function drawControls() {
    fill(245); stroke(200); strokeWeight(1);
    rect(0, drawHeight, containerWidth, controlHeight);

    drawBtn(isAnimating ? 'Stop' : 'Start',
            startBtnX, startBtnY, startBtnW, startBtnH,
            color(70, 130, 180));

    drawBtn('Reset',
            resetBtnX, resetBtnY, resetBtnW, resetBtnH,
            color(100, 100, 130));

    const swLabel = switchPos === 'A' ? '→ Discharge (B)' : '← Charge (A)';
    const swColor = switchPos === 'A' ? color(0, 80, 200) : color(0, 130, 60);
    drawBtn(swLabel, swBtnX, swBtnY, swBtnW, swBtnH, swColor);

    fill(60); noStroke(); textSize(12); textAlign(RIGHT, CENTER);
    text('τ₁ = ' + formatTau(tau1) + '   τ₂ = ' + formatTau(tau2),
         containerWidth - 15, drawHeight + 23);

    drawSlider('Source Voltage Vs:', vs,   1, 20,  sliderX, sy1, sliderWidth, ' V');
    drawSlider('Charge R₁:',         r1Val, 1, 100, sliderX, sy2, sliderWidth, ' kΩ');
    drawSlider('Discharge R₂:',      r2Val, 1, 100, sliderX, sy3, sliderWidth, ' kΩ');
    drawSlider('Capacitance C:',     cVal,  1, 100, sliderX, sy4, sliderWidth, ' µF');

    fill(120, 50, 150); noStroke(); textSize(11); textAlign(LEFT, CENTER);
    text(isAnimating
            ? 'Click the switch in the circuit, or use the button above, to change position.'
            : "Press 'Start', then flip the switch to charge (A) or discharge (B).",
         15, drawHeight + 50);
}

function drawSlider(label, value, minVal, maxVal, x, y, w, suffix) {
    fill(0); noStroke(); textSize(12); textAlign(RIGHT, CENTER);
    text(label + ' ' + value + suffix, x - 14, y);
    fill(200); stroke(150); strokeWeight(1);
    rect(x, y - 4, w, 8, 4);
    const fw = map(value, minVal, maxVal, 0, w);
    fill(70, 130, 180); noStroke();
    rect(x, y - 4, fw, 8, 4);
    fill(255); stroke(70, 130, 180); strokeWeight(2);
    ellipse(x + fw, y, 14, 14);
}

function drawBtn(label, x, y, w, h, col) {
    fill(col); stroke(50, 80, 120); strokeWeight(1);
    rect(x, y, w, h, 4);
    fill(255); noStroke(); textSize(12); textAlign(CENTER, CENTER);
    text(label, x + w / 2, y + h / 2);
}

// ══════════════════════════════════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════════════════════════════════

function drawDashedLine(x1, y1, x2, y2, pattern, col) {
    push();
    stroke(col); strokeWeight(1);
    const d = dist(x1, y1, x2, y2);
    if (d === 0) { pop(); return; }
    const dx = (x2 - x1) / d, dy = (y2 - y1) / d;
    let pos = 0, idx = 0;
    while (pos < d) {
        const sl = min(pattern[idx % pattern.length], d - pos);
        if (idx % 2 === 0) {
            line(x1 + dx * pos,        y1 + dy * pos,
                 x1 + dx * (pos + sl), y1 + dy * (pos + sl));
        }
        pos += sl; idx++;
    }
    pop();
}

// Nice round step size for axis ticks
function niceStep(rawStep) {
    const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
    const frac = rawStep / magnitude;
    if (frac <= 1) return magnitude;
    if (frac <= 2) return 2 * magnitude;
    if (frac <= 5) return 5 * magnitude;
    return 10 * magnitude;
}

// Tick label with just enough decimals for the tick spacing
function formatTick(v, step) {
    if (Math.abs(v) < step * 0.001) return '0';
    return v.toFixed(max(0, -Math.floor(Math.log10(step) + 1e-9)));
}

function formatTau(tauSec) {
    if (tauSec >= 1)     return tauSec.toFixed(2) + ' s';
    if (tauSec >= 0.001) return (tauSec * 1000).toFixed(1) + ' ms';
    return (tauSec * 1e6).toFixed(1) + ' µs';
}

// ══════════════════════════════════════════════════════════════════════════
// INTERACTION
// ══════════════════════════════════════════════════════════════════════════

function mousePressed() {
    const mx = mouseX, my = mouseY;

    // Click on SPDT switch in the circuit
    if (swAXg && my >= swYg - 42 && my <= swYg + 22 &&
        mx >= swAXg - 14 && mx <= swBXg + 14) {
        flipSwitch();
        return;
    }

    if (inBtn(mx, my, startBtnX, startBtnY, startBtnW, startBtnH)) {
        isAnimating = !isAnimating;
        return;
    }
    if (inBtn(mx, my, resetBtnX, resetBtnY, resetBtnW, resetBtnH)) {
        resetSim();
        return;
    }
    if (inBtn(mx, my, swBtnX, swBtnY, swBtnW, swBtnH)) {
        flipSwitch();
        return;
    }
    handleSlider(mx, my);
}

function mouseDragged() {
    handleSlider(mouseX, mouseY);
}

function inBtn(mx, my, x, y, w, h) {
    return mx >= x && mx <= x + w && my >= y && my <= y + h;
}

function flipSwitch() {
    vcAtSwitch = vcNow;
    simTime    = 0;
    iNow       = 0;
    switchPos  = (switchPos === 'A') ? 'B' : 'A';
    // Keep graphData so the full charge + discharge history is visible
}

function handleSlider(mx, my) {
    if (my >= sy1 - 10 && my <= sy1 + 10 && mx >= sliderX && mx <= sliderX + sliderWidth) {
        vs = round(constrain(map(mx, sliderX, sliderX + sliderWidth, 1, 20), 1, 20));
        recalculate(); resetData();
    }
    if (my >= sy2 - 10 && my <= sy2 + 10 && mx >= sliderX && mx <= sliderX + sliderWidth) {
        r1Val = round(constrain(map(mx, sliderX, sliderX + sliderWidth, 1, 100), 1, 100));
        recalculate(); resetData();
    }
    if (my >= sy3 - 10 && my <= sy3 + 10 && mx >= sliderX && mx <= sliderX + sliderWidth) {
        r2Val = round(constrain(map(mx, sliderX, sliderX + sliderWidth, 1, 100), 1, 100));
        recalculate(); resetData();
    }
    if (my >= sy4 - 10 && my <= sy4 + 10 && mx >= sliderX && mx <= sliderX + sliderWidth) {
        cVal = round(constrain(map(mx, sliderX, sliderX + sliderWidth, 1, 100), 1, 100));
        recalculate(); resetData();
    }
}

function resetData() {
    graphData  = [];
    simTime    = 0;
    absTime    = 0;
    vcNow      = min(vcNow, vs);   // a stored charge cannot exceed the new source voltage
    vcAtSwitch = vcNow;
}

function resetSim() {
    isAnimating   = false;
    switchPos     = 'A';
    simTime       = 0;
    absTime       = 0;
    vcAtSwitch    = 0;
    vcNow         = 0;
    iNow          = 0;
    graphData     = [];
    animationTime = 0;
    recalculate();
}

// ══════════════════════════════════════════════════════════════════════════
// RESPONSIVE
// ══════════════════════════════════════════════════════════════════════════

function windowResized() {
    updateCanvasSize();
    resizeCanvas(containerWidth, canvasHeight);
    computeLayout();
}

function updateCanvasSize() {
    const container = document.querySelector('main').getBoundingClientRect();
    containerWidth  = max(500, floor(container.width));
}
