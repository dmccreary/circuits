// Mesh vs Supermesh Comparison MicroSim
// CANVAS_HEIGHT: 464
//
// Circuit topology:
//   +--[R1]---A---[R2]--+
//   |         |         |
//  Vs     [R3] or Is   wire
//   |         |         |
//   +---------B---------+
//
// Standard mode: R3 is the branch shared by both meshes, two KVL mesh equations
// Supermesh mode: a current source Is (pointing up) is the shared branch, so KVL is
// written around the outer loop and Is gives the constraint I2 - I1 = Is

'use strict';

let drawHeight = 340;
let controlHeight = 124;
let canvasHeight;
let containerWidth;

// Mode: 0 = Standard Mesh, 1 = Supermesh
let mode = 0;

// Circuit parameters
let R1 = 2, R2 = 4, R3 = 3; // kOhm
let Vs = 12; // V
let Is = 2;  // mA

// Solved mesh currents (mA)
let I1 = 0, I2 = 0;

// Layout
let sliders = [];
let solveBtn = { x: 0, y: 0, w: 100, h: 30 };
let modeBtn = { x: 0, y: 0, w: 200, h: 32 };
let solved = false;

// Colors
const COL_BG = [248, 250, 252];
const COL_WIRE = [40, 40, 40];
const COL_R = [70, 130, 200];
const COL_VS = [220, 60, 60];
const COL_IS = [40, 160, 80];
const COL_I1 = [200, 80, 50];
const COL_I2 = [50, 80, 200];
const COL_SUPER = [255, 140, 0];
const COL_BTN = [55, 90, 160];
const COL_BTN_HOVER = [75, 110, 180];

function setup() {
    updateCanvasSize();
    canvasHeight = drawHeight + controlHeight;
    createCanvas(containerWidth, canvasHeight).parent(document.querySelector('main'));
    textFont('Arial');
    initSliders();
    solveMesh();
}

function updateCanvasSize() {
    containerWidth = max(600, floor(
        document.querySelector('main').getBoundingClientRect().width
    ));
}

function initSliders() {
    let sx = 70;
    let sw = containerWidth - sx - 80;
    let sy = drawHeight + 20;
    let gap = 28;
    // The third row belongs to the shared branch: R3 in standard mode, Is in supermesh mode
    let shared = mode === 0
        ? { label: 'R3', min: 1, max: 10, val: R3, unit: 'k\u03A9', x: sx, y: sy + gap * 2, w: sw }
        : { label: 'Is', min: 0.5, max: 5, val: Is, unit: 'mA', x: sx, y: sy + gap * 2, w: sw };
    sliders = [
        { label: 'R1', min: 1, max: 10, val: R1, unit: 'k\u03A9', x: sx, y: sy, w: sw },
        { label: 'R2', min: 1, max: 10, val: R2, unit: 'k\u03A9', x: sx, y: sy + gap, w: sw },
        shared,
        { label: 'Vs', min: 1, max: 20, val: Vs, unit: 'V', x: sx, y: sy + gap * 3, w: sw },
    ];
}

function solveMesh() {
    if (mode === 0) {
        // Standard mesh: two loops, both CW
        // Loop 1: Vs = I1*R1 + (I1-I2)*R3
        // Loop 2: 0 = I2*R2 + (I2-I1)*R3
        let a11 = R1 + R3, a12 = -R3;
        let a21 = -R3, a22 = R2 + R3;
        let det = a11 * a22 - a12 * a21;
        if (abs(det) < 1e-12) { I1 = 0; I2 = 0; return; }
        I1 = (Vs * a22) / det;
        I2 = (Vs * R3) / det;
    } else {
        // Supermesh: Is in the shared middle branch (upward)
        // Supermesh KVL (outer boundary): Vs = I1*R1 + I2*R2
        // Constraint: I2 - I1 = Is
        I2 = (Vs + Is * R1) / (R1 + R2);
        I1 = I2 - Is;
    }
}

function draw() {
    background(COL_BG);

    // Title
    fill(30);
    noStroke();
    textSize(16);
    textAlign(CENTER, TOP);
    text('Mesh vs Supermesh Comparison', containerWidth / 2, 8);

    // Mode toggle button
    modeBtn.x = containerWidth / 2 - 100;
    modeBtn.y = 30;
    modeBtn.w = 200;
    drawButton(modeBtn, mode === 0 ? '\u25C9 Standard Mesh' : '\u25C9 Supermesh', isOver(modeBtn));

    // Divider
    stroke(200);
    strokeWeight(1);
    line(containerWidth / 2, 72, containerWidth / 2, drawHeight - 8);

    // Left: circuit diagram
    fill(30);
    noStroke();
    textSize(13);
    textAlign(CENTER, TOP);
    text('Circuit Diagram', containerWidth * 0.28, 70);
    drawCircuit(containerWidth * 0.28, 190, containerWidth * 0.44);

    // Right: equations and solution
    fill(30);
    noStroke();
    textSize(13);
    textAlign(CENTER, TOP);
    text('Equations & Solution', containerWidth * 0.75, 70);
    drawEquations(containerWidth * 0.75, 80);

    // Solve button (under the circuit, clear of the divider)
    solveBtn.x = containerWidth * 0.28 - 50;
    solveBtn.y = drawHeight - 38;
    solveBtn.w = 100;
    drawButton(solveBtn, 'Solve', isOver(solveBtn));

    // Separator
    stroke(180);
    strokeWeight(1);
    line(0, drawHeight, containerWidth, drawHeight);

    // Sliders
    drawSliders();
}

function drawCircuit(cx, cy, w) {
    let hw = w * 0.42;
    let hh = 74;
    let lx = cx - hw;
    let rx = cx + hw;
    let ty = cy - hh;
    let by = cy + hh;
    let mx = cx;

    // Wires
    stroke(COL_WIRE);
    strokeWeight(2.5);
    noFill();

    // Top wires (leave gap for resistors)
    line(lx, ty, (lx + mx) / 2 - 24, ty);
    line((lx + mx) / 2 + 24, ty, mx, ty);
    line(mx, ty, (mx + rx) / 2 - 24, ty);
    line((mx + rx) / 2 + 24, ty, rx, ty);

    // Left vertical (leave gap for Vs)
    line(lx, ty, lx, cy - 14);
    line(lx, cy + 14, lx, by);

    // Right vertical (plain wire in both modes)
    line(rx, ty, rx, by);

    // Bottom wire
    line(lx, by, rx, by);

    // Middle vertical (leave gap for the shared component)
    let gapHalf = mode === 0 ? 24 : 14;
    line(mx, ty, mx, cy - gapHalf);
    line(mx, cy + gapHalf, mx, by);

    // R1
    drawResistorH((lx + mx) / 2, ty, 'R1', R1 + 'k\u03A9');

    // R2
    drawResistorH((mx + rx) / 2, ty, 'R2', R2 + 'k\u03A9');

    // Vs
    drawVoltageSource(lx, cy, Vs + 'V');

    // Right branch is a wire
    fill(100);
    noStroke();
    textSize(11);
    textAlign(RIGHT, CENTER);
    text('(wire)', rx - 6, by - 11);

    // Shared branch
    if (mode === 0) {
        drawResistorV(mx, cy, 'R3', R3 + 'k\u03A9');
    } else {
        drawCurrentSource(mx, cy, Is + 'mA');
        drawSuperMeshBoundary(lx, rx, ty, by);
    }

    // Mesh current arrows. I2 sits against the right wire to stay clear of the shared-branch label
    drawMeshCurrent(cx - hw / 2 + 2, cy, I1, 'I\u2081', COL_I1);
    drawMeshCurrent(rx - 33, cy, I2, 'I\u2082', COL_I2);

    // Node labels, inside the corners of the shared branch
    fill(60);
    noStroke();
    textSize(12);
    textAlign(LEFT, CENTER);
    text('A', mx + 6, ty + 11);
    text('B', mx + 6, by - 10);

    // GND
    drawGround(mx, by);
}

function drawSuperMeshBoundary(lx, rx, ty, by) {
    // Dashed boundary around the outer loop: it encloses both meshes and the current source
    noFill();
    stroke(COL_SUPER);
    strokeWeight(2.5);
    drawingContext.setLineDash([7, 5]);
    let pad = 14;
    let left = lx - 20;   // extra room so the outline clears the Vs circle
    rect(left, ty - pad, rx + pad - left, by - ty + 2 * pad);
    drawingContext.setLineDash([]);

    // Label, below the lower left corner
    fill(COL_SUPER);
    noStroke();
    textSize(12);
    textAlign(LEFT, CENTER);
    text('Supermesh', left, by + pad + 11);
}

function drawResistorH(x, y, label, valStr) {
    push();
    translate(x, y);
    stroke(COL_R);
    strokeWeight(2.5);
    noFill();

    let half = 24;
    let amp = 7;
    let segs = 5;

    beginShape();
    vertex(-half, 0);
    for (let i = 0; i < segs; i++) {
        vertex(map(i + 0.25, 0, segs, -half, half), (i % 2 === 0 ? -amp : amp));
        vertex(map(i + 0.75, 0, segs, -half, half), (i % 2 === 0 ? amp : -amp));
    }
    vertex(half, 0);
    endShape();

    noStroke();
    fill(COL_R);
    textSize(12);
    textAlign(CENTER, TOP);
    text(label, 0, amp + 3);
    textSize(11);
    fill(90);
    text(valStr, 0, amp + 17);
    pop();
}

function drawResistorV(x, y, label, valStr) {
    push();
    translate(x, y);
    stroke(COL_R);
    strokeWeight(2.5);
    noFill();

    let half = 24;
    let amp = 7;
    let segs = 5;

    beginShape();
    vertex(0, -half);
    for (let i = 0; i < segs; i++) {
        vertex((i % 2 === 0 ? -amp : amp), map(i + 0.25, 0, segs, -half, half));
        vertex((i % 2 === 0 ? amp : -amp), map(i + 0.75, 0, segs, -half, half));
    }
    vertex(0, half);
    endShape();

    noStroke();
    fill(COL_R);
    textSize(12);
    textAlign(LEFT, CENTER);
    text(label, amp + 5, -7);
    textSize(11);
    fill(90);
    text(valStr, amp + 5, 8);
    pop();
}

function drawVoltageSource(x, y, valStr) {
    push();
    translate(x, y);
    stroke(COL_VS);
    strokeWeight(2);
    noFill();
    ellipse(0, 0, 28, 28);

    fill(COL_VS);
    noStroke();
    textSize(14);
    textAlign(CENTER, CENTER);
    text('+', 0, -8);
    text('\u2013', 0, 7);

    textSize(12);
    textAlign(RIGHT, CENTER);
    text('Vs', -25, -9);
    textSize(11);
    fill(90);
    text(valStr, -25, 6);
    pop();
}

function drawCurrentSource(x, y, valStr) {
    push();
    translate(x, y);
    stroke(COL_IS);
    strokeWeight(2);
    noFill();
    ellipse(0, 0, 28, 28);

    stroke(COL_IS);
    strokeWeight(2);
    line(0, 8, 0, -8);
    fill(COL_IS);
    noStroke();
    triangle(0, -8, -4, -2, 4, -2);

    textSize(12);
    textAlign(LEFT, CENTER);
    text('Is', 18, -8);
    textSize(11);
    fill(90);
    text(valStr, 18, 7);
    pop();
}

function drawGround(x, y) {
    stroke(COL_WIRE);
    strokeWeight(2);
    line(x - 14, y, x + 14, y);
    line(x - 9, y + 4, x + 9, y + 4);
    line(x - 4, y + 8, x + 4, y + 8);
}

function drawMeshCurrent(cx, cy, current, label, col) {
    push();
    translate(cx, cy);

    let r = 25;
    stroke(col[0], col[1], col[2], 180);
    strokeWeight(1.8);
    noFill();
    arc(0, 0, r * 2, r * 2, PI * 0.2, PI * 1.8);

    // Arrowhead
    let ang = PI * 1.8;
    let ax = cos(ang) * r;
    let ay = sin(ang) * r;
    fill(col[0], col[1], col[2], 180);
    noStroke();
    push();
    translate(ax, ay);
    rotate(ang + HALF_PI);
    triangle(0, -5, -3, 3, 3, 3);
    pop();

    // Label with value
    noStroke();
    fill(col);
    textSize(12);
    textAlign(CENTER, CENTER);
    if (solved) {
        text(label, 0, -7);
        textSize(11);
        text(nf(current, 1, 2), 0, 6);
        text('mA', 0, 18);
    } else {
        text(label, 0, 0);
    }
    pop();
}

function drawEquations(cx, topY) {
    let y = topY + 18;
    let lh = 21;

    noStroke();
    textAlign(CENTER, TOP);

    if (mode === 0) {
        fill(COL_I1);
        textSize(13);
        text('Loop 1 KVL (CW):', cx, y); y += lh;
        fill(50);
        textSize(12);
        text('Vs = I\u2081\u00B7R1 + (I\u2081 \u2013 I\u2082)\u00B7R3', cx, y); y += lh;
        fill(80);
        textSize(12);
        text(Vs + ' = I\u2081\u00B7' + R1 + 'k + (I\u2081 \u2013 I\u2082)\u00B7' + R3 + 'k', cx, y); y += lh * 1.5;

        fill(COL_I2);
        textSize(13);
        text('Loop 2 KVL (CW):', cx, y); y += lh;
        fill(50);
        textSize(12);
        text('0 = I\u2082\u00B7R2 + (I\u2082 \u2013 I\u2081)\u00B7R3', cx, y); y += lh;
        fill(80);
        textSize(12);
        text('0 = I\u2082\u00B7' + R2 + 'k + (I\u2082 \u2013 I\u2081)\u00B7' + R3 + 'k', cx, y);
    } else {
        fill(COL_SUPER);
        textSize(13);
        text('Supermesh KVL:', cx, y); y += lh;
        fill(50);
        textSize(12);
        text('Vs = I\u2081\u00B7R1 + I\u2082\u00B7R2', cx, y); y += lh;
        fill(80);
        textSize(12);
        text(Vs + ' = I\u2081\u00B7' + R1 + 'k + I\u2082\u00B7' + R2 + 'k', cx, y); y += lh * 1.5;

        fill(COL_IS);
        textSize(13);
        text('Constraint (current source):', cx, y); y += lh;
        fill(50);
        textSize(12);
        text('I\u2082 \u2013 I\u2081 = Is', cx, y); y += lh;
        fill(80);
        textSize(12);
        text('I\u2082 \u2013 I\u2081 = ' + nf(Is, 1, 1) + ' mA', cx, y);
    }

    // Solution box
    if (solved) {
        y += lh * 1.6;
        let boxW = 180;
        let boxH = 60;
        let bx = cx - boxW / 2;

        fill(255);
        stroke(180);
        strokeWeight(1);
        rect(bx, y, boxW, boxH, 6);

        noStroke();
        fill(30);
        textSize(12);
        textAlign(CENTER, TOP);
        text('Solved Currents', cx, y + 6);

        fill(COL_I1);
        textSize(13);
        text('I\u2081 = ' + nf(I1, 1, 3) + ' mA', cx, y + 23);
        fill(COL_I2);
        text('I\u2082 = ' + nf(I2, 1, 3) + ' mA', cx, y + 40);
    }
}

function drawSliders() {
    for (let i = 0; i < sliders.length; i++) {
        let s = sliders[i];
        let y = s.y;

        noStroke();
        fill(40);
        textSize(12);
        textAlign(RIGHT, CENTER);
        text(s.label + ':', s.x - 14, y);

        // Track background
        stroke(200);
        strokeWeight(3);
        line(s.x, y, s.x + s.w, y);

        // Thumb position
        let t = (s.val - s.min) / (s.max - s.min);
        let tx = s.x + t * s.w;

        // Filled portion
        stroke(COL_BTN);
        strokeWeight(3);
        line(s.x, y, tx, y);

        // Thumb
        fill(COL_BTN);
        noStroke();
        ellipse(tx, y, 14, 14);
        fill(255);
        ellipse(tx, y, 6, 6);

        // Value text
        fill(60);
        noStroke();
        textSize(12);
        textAlign(LEFT, CENTER);
        text(nf(s.val, 1, 1) + ' ' + s.unit, s.x + s.w + 13, y);
    }
}

function drawButton(btn, label, hover) {
    fill(hover ? COL_BTN_HOVER : COL_BTN);
    noStroke();
    rect(btn.x, btn.y, btn.w, btn.h, 6);
    fill(255);
    textSize(13);
    textAlign(CENTER, CENTER);
    text(label, btn.x + btn.w / 2, btn.y + btn.h / 2);
}

function isOver(btn) {
    return mouseX >= btn.x && mouseX <= btn.x + btn.w &&
           mouseY >= btn.y && mouseY <= btn.y + btn.h;
}

let draggingSlider = -1;

function mousePressed() {
    if (isOver(modeBtn)) {
        mode = 1 - mode;
        solved = false;          // new equations: predict first, then press Solve
        initSliders();
        solveMesh();
        return;
    }
    if (isOver(solveBtn)) {
        solveMesh();
        solved = true;           // values then follow the sliders live
        return;
    }
    for (let i = 0; i < sliders.length; i++) {
        let s = sliders[i];
        let t = (s.val - s.min) / (s.max - s.min);
        let tx = s.x + t * s.w;
        if (dist(mouseX, mouseY, tx, s.y) < 14) {
            draggingSlider = i;
            return;
        }
    }
}

function mouseDragged() {
    if (draggingSlider >= 0) {
        let s = sliders[draggingSlider];
        let t = constrain((mouseX - s.x) / s.w, 0, 1);
        s.val = round((s.min + t * (s.max - s.min)) * 10) / 10;
        s.val = constrain(s.val, s.min, s.max);

        R1 = sliders[0].val;
        R2 = sliders[1].val;
        if (mode === 0) R3 = sliders[2].val;
        else Is = sliders[2].val;
        Vs = sliders[3].val;

        solveMesh();
    }
}

function mouseReleased() {
    draggingSlider = -1;
}

function windowResized() {
    updateCanvasSize();
    canvasHeight = drawHeight + controlHeight;
    resizeCanvas(containerWidth, canvasHeight);
    initSliders();
}
