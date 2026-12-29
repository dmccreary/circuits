// Square Wave Through an RC Low-Pass Filter MicroSim
// CANVAS_HEIGHT: 530
// Adapted from the waveform-types spectrum MicroSim in the Signal Processing textbook (fft-waveform-types).
// A +/-1 V square wave drives an ideal unloaded first-order RC low-pass filter. Each odd harmonic is scaled
// by |H| and shifted by its phase, then the harmonics are added to rebuild the output.

let canvasWidth = 800;
let drawHeight = 440;
let controlHeight = 90;
let canvasHeight = drawHeight + controlHeight;

const HARMONICS = 199;     // highest harmonic used to draw the waveforms
const SHOWN = 11;          // highest harmonic shown in the spectrum
let f0Slider, fcSlider;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  f0Slider = createSlider(100, 5000, 1000, 100);
  fcSlider = createSlider(100, 10000, 1000, 100);
  layoutControls();
  describe('A square wave passes through an RC low-pass filter. The top plot compares input and output waveforms; the bottom plot compares the amplitude of each odd harmonic before and after the filter.');
}

const gainAt = (f, fc) => 1 / Math.sqrt(1 + (f / fc) ** 2);
const phaseAt = (f, fc) => -Math.atan(f / fc);
const inputPeak = (n) => 4 / (Math.PI * n);

function draw() {
  updateCanvasSize();
  const f0 = f0Slider.value(), fc = fcSlider.value();

  stroke('silver');
  strokeWeight(1);
  fill('aliceblue');
  rect(0, 0, canvasWidth, drawHeight);
  fill('#eeeeee');
  rect(0, drawHeight, canvasWidth, controlHeight);

  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textSize(canvasWidth < 500 ? 18 : 22);
  text('Square Wave vs. RC Low-Pass Filter', canvasWidth / 2, 8);

  drawWaves(f0, fc);
  drawBars(f0, fc);

  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  text('Square wave f0: ' + f0 + ' Hz', 185, drawHeight + 28);
  text('Filter cutoff fc: ' + fc + ' Hz', 185, drawHeight + 60);
}

function drawWaves(f0, fc) {
  const left = 52, right = canvasWidth - 14, top = 66, bottom = 196;
  const yOf = (v) => map(v, -1.3, 1.3, bottom, top);
  textSize(12);
  textAlign(RIGHT, CENTER);
  for (const v of [-1, 0, 1]) {
    stroke(215);
    line(left, yOf(v), right, yOf(v));
    noStroke();
    fill(60);
    text(v + ' V', left - 6, yOf(v));
  }
  textAlign(LEFT, BOTTOM);
  fill(110);
  text('Input (gray)', left, top - 6);
  fill('purple');
  text('Output (purple)', left + 80, top - 6);
  fill(60);
  textAlign(RIGHT, BOTTOM);
  text('Two periods = ' + (2000 / f0).toFixed(2) + ' ms', right, top - 6);

  noFill();
  stroke(150);
  strokeWeight(2);
  beginShape();
  for (let x = left; x <= right; x++) {
    const cycle = (2 * (x - left) / (right - left)) % 1;
    vertex(x, yOf(cycle < 0.5 ? 1 : -1));
  }
  endShape();

  stroke('purple');
  beginShape();
  for (let x = left; x <= right; x++) {
    const angle = 4 * Math.PI * (x - left) / (right - left);
    let v = 0;
    for (let n = 1; n <= HARMONICS; n += 2) {
      v += inputPeak(n) * gainAt(n * f0, fc) * Math.sin(n * angle + phaseAt(n * f0, fc));
    }
    vertex(x, yOf(v));
  }
  endShape();
  strokeWeight(1);
}

function drawBars(f0, fc) {
  const left = 52, right = canvasWidth - 14, top = 244, base = 372;
  const yOf = (v) => map(v, 0, 1.4, base, top);
  const slot = (right - left) / ((SHOWN + 1) / 2);
  textSize(12);
  textAlign(RIGHT, CENTER);
  for (const v of [0, 0.5, 1]) {
    stroke(215);
    line(left, yOf(v), right, yOf(v));
    noStroke();
    fill(60);
    text(v + ' V', left - 6, yOf(v));
  }
  textAlign(LEFT, BOTTOM);
  text('Peak amplitude of each odd harmonic', left, top - 6);

  for (let n = 1, i = 0; n <= SHOWN; n += 2, i++) {
    const cx = left + slot * (i + 0.5);
    const vin = inputPeak(n), vout = vin * gainAt(n * f0, fc);
    const w = Math.min(22, slot * 0.3);
    noStroke();
    fill(170);
    rect(cx - w, yOf(vin), w, base - yOf(vin));
    fill('purple');
    rect(cx, yOf(vout), w, base - yOf(vout));
    textAlign(CENTER, TOP);
    textSize(canvasWidth < 500 ? 10 : 13);
    fill('black');
    text('n = ' + n, cx, base + 5);
    fill(90);
    text(vin.toFixed(3), cx, base + 21);
    fill('purple');
    text(vout.toFixed(3), cx, base + 37);
    fill(60);
    text(phaseAt(n * f0, fc) > -Math.PI ? degrees(phaseAt(n * f0, fc)).toFixed(0) + '°' : '', cx, base + 53);
  }
  stroke('gray');
  line(left, base, right, base);
}

function layoutControls() {
  if (!fcSlider) return;
  [f0Slider, fcSlider].forEach((s, i) => {
    s.position(195, drawHeight + 18 + i * 32);
    s.size(Math.max(80, canvasWidth - 215));
  });
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
  layoutControls();
}

function updateCanvasSize() {
  const container = document.querySelector('main');
  if (container) canvasWidth = Math.floor(container.getBoundingClientRect().width);
}
