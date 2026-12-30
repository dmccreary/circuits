// Circuit Simplification MicroSim
// CANVAS_HEIGHT: 565
//
// Step-by-step simplification of a Wheatstone bridge circuit
// using Delta-to-Wye transformation. Shows each simplification
// step with highlighting, formulas, and a log panel.

'use strict';

// -- Canvas layout --
let containerWidth;
const canvasH = 565;

// -- Colours --
const BG         = [245, 248, 252];
const WIRE_COL   = [50, 55, 70];
const NODE_COL   = [40, 100, 200];
const RES_COL    = [70, 70, 70];
const HIGHLIGHT1 = [220, 60, 50];
const HIGHLIGHT2 = [40, 160, 80];
const HIGHLIGHT3 = [200, 140, 30];
const VS_COL     = [180, 50, 50];
const BTN_COL    = [50, 110, 220];
const BTN_HOVER  = [35, 85, 190];
const BTN_DISABLED = [160, 160, 170];
const LOG_BG     = [255, 255, 255];
const PANEL_BG   = [252, 252, 255];

// -- Default resistor values --
const R_VALS = [10, 20, 30, 40, 50];  // R1..R5
const VS = 12;

// -- Step definitions --
const STEP_COUNT = 6;
let currentStep = 0;

// -- Log entries --
let logEntries = [];

// -- Button geometry --
let nextBtn = {};
let resetBtn = {};

// -- Circuit drawing area --
let circX, circY, circW, circH;
let logX, logY, logW, logH;

// -- Computed values for steps --
let Ra_wye, Rb_wye, Rc_wye;
let R_series1, R_series2;
let R_parallel;
let R_eq;

// =====================================================================
function setup() {
    updateCanvasSize();
    let cnv = createCanvas(containerWidth, canvasH);
    cnv.parent(document.querySelector('main'));
    computeLayout();
    precomputeValues();
    initLog();
    textFont('Arial');
    noLoop();
    redraw();
}

function updateCanvasSize() {
    containerWidth = min(floor(document.querySelector('main').getBoundingClientRect().width), 960);
    containerWidth = max(containerWidth, 560);
}

function windowResized() {
    updateCanvasSize();
    resizeCanvas(containerWidth, canvasH);
    computeLayout();
    redraw();
}

function computeLayout() {
    let cw = containerWidth;

    // Circuit area: left 60%
    circX = 20;
    circY = 55;
    circW = cw * 0.58;
    circH = 400;

    // Log panel: right 35%
    logW = cw * 0.34;
    logX = cw - logW - 15;
    logY = 55;
    logH = 400;

    // Buttons
    let btnY = 475;
    let btnW = 100;
    let btnH = 32;
    let gap = 20;
    let totalW = btnW * 2 + gap;
    let startX = cw / 2 - totalW / 2;

    nextBtn = { x: startX, y: btnY, w: btnW, h: btnH };
    resetBtn = { x: startX + btnW + gap, y: btnY, w: btnW, h: btnH };
}

function precomputeValues() {
    // Delta formed by R1, R2, R5 (nodes A, B, D)
    // Using delta: R1 (A-B), R2 (B-D), R5 (A-D)
    let r1 = R_VALS[0], r2 = R_VALS[1], r3 = R_VALS[2], r4 = R_VALS[3], r5 = R_VALS[4];

    // Delta of R1, R2, R5 around nodes A, B, D
    let sum = r1 + r2 + r5;
    Ra_wye = (r1 * r5) / sum;  // node A: between R1 and R5
    Rb_wye = (r1 * r2) / sum;  // node B: between R1 and R2
    Rc_wye = (r2 * r5) / sum;  // node D: between R2 and R5 (shown as Rd')

    // After wye replacement:
    // Series: Ra_wye + R3 (top path from center to C)
    // Series: Rc_wye + R4 (bottom path from center to C)
    R_series1 = Ra_wye + r3;   // top series
    R_series2 = Rc_wye + r4;   // bottom series

    // Parallel combination of the two series paths
    R_parallel = (R_series1 * R_series2) / (R_series1 + R_series2);

    // Total: Rb_wye (from B to center) + parallel combination
    R_eq = Rb_wye + R_parallel;
}

function initLog() {
    logEntries = [
        { step: 0, text: 'Bridge circuit with R1=' + R_VALS[0] + 'Ω, R2=' + R_VALS[1] + 'Ω, R3=' + R_VALS[2] + 'Ω, R4=' + R_VALS[3] + 'Ω, R5=' + R_VALS[4] + 'Ω' }
    ];
}

// =====================================================================
// DRAW
// =====================================================================
function draw() {
    background(BG);
    drawTitle();
    drawCircuitPanel();
    drawCircuit();
    drawLogPanel();
    drawButtons();
    drawStepInfo();
}

function drawTitle() {
    fill(30);
    noStroke();
    textAlign(CENTER, TOP);
    textSize(18);
    textStyle(BOLD);
    text('Circuit Simplification: Bridge Circuit', containerWidth / 2, 10);
    textStyle(NORMAL);
    textSize(12);
    fill(100);
    text('Step-by-step Delta-to-Wye simplification  |  Vs = ' + VS + 'V', containerWidth / 2, 34);
}

function drawCircuitPanel() {
    fill(PANEL_BG);
    stroke(220);
    strokeWeight(1);
    rect(circX - 5, circY - 5, circW + 10, circH + 10, 8);
}

function drawLogPanel() {
    fill(LOG_BG);
    stroke(220);
    strokeWeight(1);
    rect(logX - 5, logY - 5, logW + 10, logH + 10, 8);

    // Title
    fill(50);
    noStroke();
    textSize(13);
    textStyle(BOLD);
    textAlign(LEFT, TOP);
    text('Operations Log', logX + 5, logY + 5);
    textStyle(NORMAL);

    // Step indicator
    fill(100);
    textSize(12);
    text('Step ' + currentStep + ' / ' + (STEP_COUNT - 1), logX + 5, logY + 24);

    // Draw log entries
    let ly = logY + 47;
    textSize(12);
    for (let i = 0; i < logEntries.length; i++) {
        let entry = logEntries[i];
        let isActive = entry.step === currentStep;
        textStyle(isActive ? BOLD : NORMAL);
        let wrappedText = wrapText(entry.text, logW - 15);

        if (isActive) {
            fill(240, 245, 255);
            noStroke();
            rect(logX, ly - 4, logW, wrappedText.length * 15 + 6, 4);
        }

        fill(isActive ? [30, 70, 160] : [80, 80, 80]);
        noStroke();
        textAlign(LEFT, TOP);
        for (let j = 0; j < wrappedText.length; j++) {
            text(wrappedText[j], logX + 5, ly + j * 15);
        }
        ly += max(wrappedText.length, 1) * 15 + 10;

        if (ly > logY + logH - 10) break;
    }
    textStyle(NORMAL);
}

function wrapText(txt, maxW) {
    let words = txt.split(' ');
    let lines = [];
    let currentLine = '';
    for (let w of words) {
        let testLine = currentLine ? currentLine + ' ' + w : w;
        if (textWidth(testLine) > maxW && currentLine) {
            lines.push(currentLine);
            currentLine = w;
        } else {
            currentLine = testLine;
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
}

// =====================================================================
// CIRCUIT DRAWING (per step)
// =====================================================================
function drawCircuit() {
    push();
    translate(circX, circY);

    let cx = circW / 2;
    let cy = circH / 2;
    let spread = min(circW * 0.35, 150);
    let vSpread = min(circH * 0.3, 120);

    if (currentStep <= 2) {
        drawBridgeCircuit(cx, cy, spread, vSpread);
    } else if (currentStep === 3) {
        drawWyeReplacedCircuit(cx, cy, spread, vSpread);
    } else if (currentStep === 4) {
        drawSeriesCombinedCircuit(cx, cy, spread, vSpread);
    } else {
        drawFinalCircuit(cx, cy, spread, vSpread);
    }

    pop();
}

// Step 0, 1, 2: Original bridge circuit
//
// Diamond layout, so no two branches cross:
//   B (top, source +), A (left), D (right), C (bottom, source -)
//   R1: B-A   R2: B-D   R5: A-D (the bridge)   R3: A-C   R4: D-C
// Delta A-B-D = R1, R2, R5, exactly as used in precomputeValues().
function drawBridgeCircuit(cx, cy, sp, vsp) {
    let mx = cx + circW * 0.07;                 // leave room for the source on the left
    let hw = min(circW * 0.28, 150);
    let hh = 125;
    let nodeB = { x: mx, y: cy - hh };
    let nodeA = { x: mx - hw, y: cy };
    let nodeD = { x: mx + hw, y: cy };
    let nodeC = { x: mx, y: cy + hh };
    let srcX = circW * 0.08;

    // Highlight the delta (drawn first so it stays behind the resistors)
    let isDelta = (currentStep === 1 || currentStep === 2);
    if (isDelta) {
        fill(HIGHLIGHT1[0], HIGHLIGHT1[1], HIGHLIGHT1[2], 28);
        noStroke();
        triangle(nodeA.x, nodeA.y, nodeB.x, nodeB.y, nodeD.x, nodeD.y);
    }

    // Voltage source between B (+) and C (-)
    drawVoltageSource(srcX, nodeB.y, srcX, nodeC.y);
    strokeWeight(2);
    stroke(WIRE_COL);
    line(srcX, nodeB.y, nodeB.x, nodeB.y);
    line(srcX, nodeC.y, nodeC.x, nodeC.y);

    let dCol = isDelta ? HIGHLIGHT1 : RES_COL;
    drawResistor(nodeB.x, nodeB.y, nodeA.x, nodeA.y, 'R1=' + R_VALS[0] + 'Ω', dCol, 13);
    drawResistor(nodeB.x, nodeB.y, nodeD.x, nodeD.y, 'R2=' + R_VALS[1] + 'Ω', dCol, -13);
    drawResistor(nodeA.x, nodeA.y, nodeD.x, nodeD.y, 'R5=' + R_VALS[4] + 'Ω', dCol, -16);
    drawResistor(nodeA.x, nodeA.y, nodeC.x, nodeC.y, 'R3=' + R_VALS[2] + 'Ω', RES_COL, 13);
    drawResistor(nodeD.x, nodeD.y, nodeC.x, nodeC.y, 'R4=' + R_VALS[3] + 'Ω', RES_COL, -13);

    // Draw nodes (labels sit outside the diamond, clear of the wires)
    drawNode(nodeA.x, nodeA.y, 'A', -13, 0);
    drawNode(nodeB.x, nodeB.y, 'B', 0, -14);
    drawNode(nodeC.x, nodeC.y, 'C', 0, 15);
    drawNode(nodeD.x, nodeD.y, 'D', 13, 0);

    // Step-specific captions
    noStroke();
    textSize(12);
    textAlign(CENTER, BOTTOM);
    if (currentStep === 0) {
        fill(80);
        text('Bridge circuit: cannot simplify with series/parallel alone', circW / 2, circH - 10);
    }
    if (currentStep === 1) {
        fill(HIGHLIGHT1);
        text('Identified Delta: R1, R2, R5 around nodes A, B, D', circW / 2, circH - 10);
    }
    if (currentStep === 2) {
        fill(HIGHLIGHT1);
        let sum = R_VALS[0] + R_VALS[1] + R_VALS[4];
        text('Delta→Wye: Sum = R1+R2+R5 = ' + sum + 'Ω', circW / 2, circH - 27);
        text(
            'Ra\'=' + nf(Ra_wye, 0, 2) + 'Ω   Rb\'=' + nf(Rb_wye, 0, 2) + 'Ω   Rd\'=' + nf(Rc_wye, 0, 2) + 'Ω',
            circW / 2, circH - 9
        );
    }
}

// Shared node positions for the redrawn circuits (steps 3 and 4):
// source + at B, wye centre N, top path through A, bottom path through D, both ending at C
function ladderNodes(cy) {
    return {
        srcX: circW * 0.08, bx: circW * 0.19, nx: circW * 0.43, mx: circW * 0.665, rx: circW * 0.92,
        topY: cy - 75, midY: cy, botY: cy + 75, retY: cy + 130
    };
}

// Source, return wire and the vertical wires of the redrawn circuit
function drawLadderWires(p) {
    drawVoltageSource(p.srcX, p.midY, p.srcX, p.retY);
    stroke(WIRE_COL); strokeWeight(2);
    line(p.srcX, p.midY, p.bx, p.midY);        // source + to B
    line(p.nx, p.topY, p.nx, p.botY);          // N up and down to the two paths
    line(p.rx, p.topY, p.rx, p.retY);          // right side: node C
    line(p.srcX, p.retY, p.rx, p.retY);        // C back to source -
}

// Step 3: Wye replaced
//   N-B = Rb' = R1*R2/sum,  N-A = Ra' = R1*R5/sum,  N-D = Rd' = R2*R5/sum
//   Ra' is then in series with R3, and Rd' in series with R4
function drawWyeReplacedCircuit(cx, cy, sp, vsp) {
    let p = ladderNodes(cy);
    drawLadderWires(p);

    drawResistor(p.bx, p.midY, p.nx, p.midY, 'Rb\'=' + nf(Rb_wye, 0, 2) + 'Ω', HIGHLIGHT2, -16);
    drawResistor(p.nx, p.topY, p.mx, p.topY, 'Ra\'=' + nf(Ra_wye, 0, 2) + 'Ω', HIGHLIGHT2, -16);
    drawResistor(p.mx, p.topY, p.rx, p.topY, 'R3=' + R_VALS[2] + 'Ω', RES_COL, -16);
    drawResistor(p.nx, p.botY, p.mx, p.botY, 'Rd\'=' + nf(Rc_wye, 0, 2) + 'Ω', HIGHLIGHT2, 17);
    drawResistor(p.mx, p.botY, p.rx, p.botY, 'R4=' + R_VALS[3] + 'Ω', RES_COL, 17);

    // Nodes
    drawNode(p.bx, p.midY, 'B', 0, -14);
    drawNode(p.nx, p.midY, 'N', 13, 0);
    drawNode(p.mx, p.topY, 'A', 0, 15);
    drawNode(p.mx, p.botY, 'D', 0, -14);
    drawNode(p.rx, p.midY, 'C', 13, 0);

    fill(HIGHLIGHT2);
    noStroke();
    textSize(12);
    textAlign(CENTER, BOTTOM);
    text('Delta replaced with Wye (green resistors)', circW / 2, circH - 10);
}

// Step 4: Series combined
function drawSeriesCombinedCircuit(cx, cy, sp, vsp) {
    let p = ladderNodes(cy);
    drawLadderWires(p);

    drawResistor(p.bx, p.midY, p.nx, p.midY, 'Rb\'=' + nf(Rb_wye, 0, 2) + 'Ω', RES_COL, -16);
    drawResistor(p.nx, p.topY, p.rx, p.topY, 'Rs1=' + nf(R_series1, 0, 2) + 'Ω', HIGHLIGHT3, -16);
    drawResistor(p.nx, p.botY, p.rx, p.botY, 'Rs2=' + nf(R_series2, 0, 2) + 'Ω', HIGHLIGHT3, 17);

    drawNode(p.bx, p.midY, 'B', 0, -14);
    drawNode(p.nx, p.midY, 'N', 13, 0);
    drawNode(p.rx, p.midY, 'C', 13, 0);

    fill(HIGHLIGHT3);
    noStroke();
    textSize(12);
    textAlign(CENTER, BOTTOM);
    text('Series: Ra\'+R3 = ' + nf(R_series1, 0, 2) + 'Ω,  Rd\'+R4 = ' + nf(R_series2, 0, 2) + 'Ω', circW / 2, circH - 10);
}

// Step 5: Final Req
function drawFinalCircuit(cx, cy, sp, vsp) {
    let srcX = cx - sp * 0.7;
    let rightX = cx + sp * 0.7;
    let topY = cy - 90;
    let botY = cy + 40;

    drawVoltageSource(srcX, topY, srcX, botY);
    stroke(WIRE_COL); strokeWeight(2);
    line(rightX, topY, rightX, botY);
    line(srcX, botY, rightX, botY);

    // Single equivalent resistor between B and C
    drawResistor(srcX, topY, rightX, topY,
        'Req=' + nf(R_eq, 0, 2) + 'Ω', [40, 130, 200], -18);
    drawNode(srcX, topY, 'B', -13, 0);
    drawNode(rightX, topY, 'C', 13, 0);

    // Display final values prominently
    noStroke();
    fill(40, 130, 200);
    textSize(16);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text('Req = ' + nf(R_eq, 0, 2) + ' Ω', cx, cy + 85);

    let current = VS / R_eq;
    fill(VS_COL);
    textSize(13);
    text('I = Vs/Req = ' + VS + '/' + nf(R_eq, 0, 2) + ' = ' + nf(current, 0, 3) + ' A', cx, cy + 112);
    textStyle(NORMAL);

    fill(80);
    textSize(12);
    textAlign(CENTER, BOTTOM);
    text('Simplification complete!', cx, circH - 10);
}

// =====================================================================
// PRIMITIVE DRAWING
// =====================================================================
function drawResistor(x1, y1, x2, y2, label, col, labelOffset) {
    let dx = x2 - x1, dy = y2 - y1;
    let len = sqrt(dx * dx + dy * dy);
    if (len < 1) return;
    let ux = dx / len, uy = dy / len;
    let px = -uy, py = ux;

    let resLen = len * 0.5;
    let startF = 0.5 - resLen / (2 * len);
    let endF = 0.5 + resLen / (2 * len);

    // Wires
    stroke(WIRE_COL);
    strokeWeight(2);
    line(x1, y1, x1 + dx * startF, y1 + dy * startF);
    line(x1 + dx * endF, y1 + dy * endF, x2, y2);

    // Zigzag
    stroke(col);
    strokeWeight(2.5);
    noFill();
    let zigN = 5;
    let zigAmp = 5;
    let sx = x1 + dx * startF;
    let sy = y1 + dy * startF;
    let segDx = (dx * (endF - startF)) / zigN;
    let segDy = (dy * (endF - startF)) / zigN;

    beginShape();
    vertex(sx, sy);
    for (let j = 0; j < zigN; j++) {
        let sign = (j % 2 === 0) ? 1 : -1;
        let mx = sx + segDx * (j + 0.5) + px * zigAmp * sign;
        let my = sy + segDy * (j + 0.5) + py * zigAmp * sign;
        vertex(mx, my);
    }
    vertex(x1 + dx * endF, y1 + dy * endF);
    endShape();

    // Label
    if (label) {
        let midX = (x1 + x2) / 2 + px * labelOffset;
        let midY = (y1 + y2) / 2 + py * labelOffset;
        fill(col);
        noStroke();
        textSize(12);
        // Grow the text away from a sloping resistor instead of centring it on the zigzag
        let side = px * (labelOffset < 0 ? -1 : 1);
        textAlign(side > 0.3 ? LEFT : (side < -0.3 ? RIGHT : CENTER), CENTER);
        textStyle(BOLD);
        text(label, midX, midY);
        textStyle(NORMAL);
    }
}

function drawVoltageSource(x1, y1, x2, y2) {
    let cx = (x1 + x2) / 2;
    let cy = (y1 + y2) / 2;
    let r = 14;

    stroke(WIRE_COL);
    strokeWeight(2);
    line(x1, y1, cx, cy - r);
    line(cx, cy + r, x2, y2);

    // Circle
    noFill();
    stroke(VS_COL);
    strokeWeight(2);
    circle(cx, cy, r * 2);

    // + and -
    fill(VS_COL);
    noStroke();
    textSize(12);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    text('+', cx, cy - r * 0.4);
    text('-', cx, cy + r * 0.4);
    textStyle(NORMAL);

    // Label
    textSize(12);
    fill(VS_COL);
    textAlign(LEFT, CENTER);
    text(VS + 'V', cx + r + 4, cy);
}

// (lx, ly) = label position relative to the node
function drawNode(x, y, label, lx = 0, ly = -13) {
    fill(NODE_COL);
    noStroke();
    circle(x, y, 8);
    if (label) {
        fill(30);
        textSize(13);
        textStyle(BOLD);
        textAlign(CENTER, CENTER);
        text(label, x + lx, y + ly);
        textStyle(NORMAL);
    }
}

// =====================================================================
// BUTTONS
// =====================================================================
function drawButtons() {
    // Next Step
    let b = nextBtn;
    let canNext = currentStep < STEP_COUNT - 1;
    let hoverN = canNext && isInsideRect(mouseX, mouseY, b.x, b.y, b.w, b.h);
    fill(canNext ? (hoverN ? BTN_HOVER : BTN_COL) : BTN_DISABLED);
    noStroke();
    rect(b.x, b.y, b.w, b.h, 6);
    fill(255);
    textSize(13);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    text('Next Step', b.x + b.w / 2, b.y + b.h / 2);

    // Reset
    b = resetBtn;
    let hoverR = isInsideRect(mouseX, mouseY, b.x, b.y, b.w, b.h);
    fill(hoverR ? [180, 50, 50] : [200, 70, 70]);
    rect(b.x, b.y, b.w, b.h, 6);
    fill(255);
    text('Reset', b.x + b.w / 2, b.y + b.h / 2);
    textStyle(NORMAL);
}

function drawStepInfo() {
    // Step progress bar
    let barX = nextBtn.x;
    let barY = nextBtn.y + nextBtn.h + 14;
    let barW = resetBtn.x + resetBtn.w - nextBtn.x;
    let barH = 6;

    fill(220);
    noStroke();
    rect(barX, barY, barW, barH, 3);

    fill(BTN_COL);
    let progress = currentStep / (STEP_COUNT - 1);
    rect(barX, barY, barW * progress, barH, 3);

    // Step dots
    for (let i = 0; i < STEP_COUNT; i++) {
        let dotX = barX + (barW * i) / (STEP_COUNT - 1);
        fill(i <= currentStep ? BTN_COL : [200, 200, 200]);
        noStroke();
        circle(dotX, barY + barH / 2, 16);
        fill(i <= currentStep ? 255 : 80);
        textSize(11);
        textStyle(BOLD);
        textAlign(CENTER, CENTER);
        text(i, dotX, barY + barH / 2);
        textStyle(NORMAL);
    }

    // Step description
    let descriptions = [
        'Original bridge circuit',
        'Identify delta configuration',
        'Calculate wye equivalents',
        'Replace delta with wye',
        'Combine series resistors',
        'Combine parallel + final Req'
    ];
    fill(80);
    textSize(12);
    textAlign(CENTER, TOP);
    noStroke();
    text('Step ' + currentStep + ': ' + descriptions[currentStep], containerWidth / 2, barY + 18);
}

// =====================================================================
// INPUT HANDLING
// =====================================================================
function mousePressed() {
    // Next Step button
    if (currentStep < STEP_COUNT - 1 &&
        isInsideRect(mouseX, mouseY, nextBtn.x, nextBtn.y, nextBtn.w, nextBtn.h)) {
        currentStep++;
        addLogEntry();
        redraw();
        return;
    }

    // Reset button
    if (isInsideRect(mouseX, mouseY, resetBtn.x, resetBtn.y, resetBtn.w, resetBtn.h)) {
        currentStep = 0;
        initLog();
        redraw();
        return;
    }
}

function addLogEntry() {
    let r1 = R_VALS[0], r2 = R_VALS[1], r3 = R_VALS[2], r4 = R_VALS[3], r5 = R_VALS[4];
    let sum = r1 + r2 + r5;

    let entries = {
        1: 'Identify Delta: R1(' + r1 + '), R2(' + r2 + '), R5(' + r5 + ') around nodes A, B, D',
        2: 'Delta-to-Wye: Ra\'=' + nf(Ra_wye, 0, 2) + 'Ω, Rb\'=' + nf(Rb_wye, 0, 2) + 'Ω, Rd\'=' + nf(Rc_wye, 0, 2) + 'Ω  (sum=' + sum + ')',
        3: 'Replace delta with wye resistors. R3 and R4 remain.',
        4: 'Series: Ra\'+R3 = ' + nf(R_series1, 0, 2) + 'Ω,  Rd\'+R4 = ' + nf(R_series2, 0, 2) + 'Ω',
        5: 'Parallel: ' + nf(R_series1, 0, 2) + ' || ' + nf(R_series2, 0, 2) + ' = ' + nf(R_parallel, 0, 2) + 'Ω. Req = Rb\' + Rp = ' + nf(R_eq, 0, 2) + 'Ω. I = ' + nf(VS / R_eq, 0, 3) + 'A'
    };

    if (entries[currentStep]) {
        logEntries.push({ step: currentStep, text: entries[currentStep] });
    }
}

function mouseMoved() {
    redraw();
}

// =====================================================================
// UTILITY
// =====================================================================
function isInsideRect(mx, my, rx, ry, rw, rh) {
    return mx >= rx && mx <= rx + rw && my >= ry && my <= ry + rh;
}
