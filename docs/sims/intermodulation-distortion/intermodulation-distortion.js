// Intermodulation Distortion MicroSim
// CANVAS_HEIGHT: 610
// Adapted from the two-oscillator FFT MicroSim in the Signal Processing textbook (fft-2-osc).
// Two tones pass through v_out = v_in + a2*v_in^2 + a3*v_in^3 and an FFT shows what comes out.
// The FFT runs on computed samples with 1 Hz bins, so every integer frequency lands exactly in a bin.

let canvasWidth = 800;
let drawHeight = 440;
let controlHeight = 170;
let canvasHeight = drawHeight + controlHeight;

const N = 131072;          // samples in one second (1 Hz per bin); products up to 60 kHz do not alias
const FLOOR_DB = -100;

let f1Slider, f2Slider, a2Slider, a3Slider, presetSelect, playButton, resetButton;
let spectrum = null, products = [], lastKey = '';
let amp1 = 0.5, amp2 = 0.5;
let audioCtx = null, source = null;

const PRESETS = {
  'Two musical tones': [1000, 1500, 0.5, 0.5],
  'CCIF: 19 kHz + 20 kHz': [19000, 20000, 0.5, 0.5],
  'SMPTE: 60 Hz + 7 kHz (4:1)': [60, 7000, 0.8, 0.2]
};

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  presetSelect = createSelect();
  for (const name in PRESETS) presetSelect.option(name);
  presetSelect.changed(applyPreset);
  f1Slider = createSlider(20, 20000, 1000, 10);
  f2Slider = createSlider(20, 20000, 1500, 10);
  a2Slider = createSlider(0, 0.2, 0, 0.005);
  a3Slider = createSlider(0, 0.2, 0, 0.005);
  playButton = createButton('Play');
  playButton.mousePressed(togglePlay);
  resetButton = createButton('Reset');
  resetButton.mousePressed(resetSim);
  layoutControls();

  describe('Two sine tones pass through an amplifier with adjustable quadratic and cubic terms. The spectrum shows the two input tones, their harmonics, and the intermodulation products at sum and difference frequencies.');
}

function applyPreset() {
  const [f1, f2, a, b] = PRESETS[presetSelect.value()];
  f1Slider.value(f1);
  f2Slider.value(f2);
  amp1 = a;
  amp2 = b;
}

function resetSim() {
  stopAudio();
  presetSelect.selected('Two musical tones');
  applyPreset();
  a2Slider.value(0);
  a3Slider.value(0);
}

// One second of the amplifier output
function outputSamples(rate, length, f1, f2, a2, a3) {
  const y = new Float64Array(length);
  for (let i = 0; i < length; i++) {
    const t = i / rate;
    const x = amp1 * Math.sin(2 * Math.PI * f1 * t) + amp2 * Math.sin(2 * Math.PI * f2 * t);
    y[i] = x + a2 * x * x + a3 * x * x * x;
  }
  return y;
}

// In-place radix-2 FFT
function fftInPlace(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { const t = re[i]; re[i] = re[j]; re[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2;
        const vr = re[b] * cr - im[b] * ci, vi = re[b] * ci + im[b] * cr;
        re[b] = re[a] - vr; im[b] = im[a] - vi;
        re[a] += vr; im[a] += vi;
        const next = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = next;
      }
    }
  }
}

function recompute(f1, f2, a2, a3) {
  const re = outputSamples(N, N, f1, f2, a2, a3);
  const im = new Float64Array(N);
  fftInPlace(re, im);
  spectrum = new Float64Array(N / 2);
  for (let k = 0; k < N / 2; k++) spectrum[k] = Math.hypot(re[k], im[k]) * 2 / N;   // peak volts

  const list = [
    ['f1', f1, 'tone'], ['f2', f2, 'tone'],
    ['f2 − f1', Math.abs(f2 - f1), 'imd'], ['f1 + f2', f1 + f2, 'imd'],
    ['2f1 − f2', Math.abs(2 * f1 - f2), 'imd'], ['2f2 − f1', Math.abs(2 * f2 - f1), 'imd'],
    ['2f1 + f2', 2 * f1 + f2, 'imd'], ['2f2 + f1', 2 * f2 + f1, 'imd'],
    ['2f1', 2 * f1, 'harm'], ['2f2', 2 * f2, 'harm'],
    ['3f1', 3 * f1, 'harm'], ['3f2', 3 * f2, 'harm']
  ];
  products = list.map(([name, hz, kind]) => ({ name, hz, kind, v: hz > 0 ? spectrum[hz] : 0 }));
}

function levelDb(v) {
  return 20 * Math.log10(Math.max(v, 1e-12) / Math.max(amp1, amp2));
}

function colorOf(kind) {
  return kind === 'tone' ? '#1f5fbf' : kind === 'imd' ? '#c62828' : '#8a6d00';
}

function draw() {
  updateCanvasSize();
  const f1 = f1Slider.value(), f2 = f2Slider.value(), a2 = a2Slider.value(), a3 = a3Slider.value();
  const key = [f1, f2, a2, a3, amp1, amp2].join();
  if (key !== lastKey) {
    lastKey = key;
    recompute(f1, f2, a2, a3);
    if (source) { stopAudio(); startAudio(); }
  }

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
  text('Intermodulation Distortion Lab', canvasWidth / 2, 8);

  drawSpectrum(f1, f2);
  drawTable();
  drawLabels(f1, f2, a2, a3);
}

function drawSpectrum(f1, f2) {
  const left = 52, right = canvasWidth - 14, top = 56, base = 250;
  const span = Math.max(4000, Math.ceil((2 * Math.max(f1, f2) - Math.min(f1, f2)) * 1.2 / 1000) * 1000);
  const xOf = (hz) => map(hz, 0, span, left, right);
  const yOf = (db) => map(constrain(db, FLOOR_DB, 0), FLOOR_DB, 0, base, top);

  textSize(12);
  textAlign(RIGHT, CENTER);
  for (let db = 0; db >= FLOOR_DB; db -= 20) {
    stroke(215);
    line(left, yOf(db), right, yOf(db));
    noStroke();
    fill(60);
    text(db, left - 6, yOf(db));
  }
  textAlign(LEFT, BOTTOM);
  text('Level (dB below the larger tone)', left, top - 8);
  textAlign(CENTER, TOP);
  for (let i = 0; i <= 4; i++) {
    const hz = span * i / 4;
    text((hz / 1000) + ' kHz', constrain(xOf(hz), left + 14, right - 20), base + 6);
  }

  // Every FFT bin above the floor, then a colored dot on each predicted frequency
  const last = Math.min(span, spectrum.length - 1);
  for (let k = 1; k <= last; k++) {
    if (levelDb(spectrum[k]) <= FLOOR_DB) continue;
    const match = products.find((p) => p.hz === k);
    stroke(match ? colorOf(match.kind) : 90);
    strokeWeight(3);
    line(xOf(k), base, xOf(k), yOf(levelDb(spectrum[k])));
    noStroke();
    fill(match ? colorOf(match.kind) : 90);
    circle(xOf(k), yOf(levelDb(spectrum[k])), 7);
  }
  strokeWeight(1);
  stroke('gray');
  line(left, base, right, base);
}

function drawTable() {
  const columns = canvasWidth < 560 ? 1 : 2;
  const top = 288, rowH = columns === 1 ? 12.5 : 22;
  noStroke();
  textSize(columns === 1 ? 11 : 14);
  textAlign(LEFT, TOP);
  products.forEach((p, i) => {
    const perColumn = products.length / columns;
    const x = 14 + Math.floor(i / perColumn) * (canvasWidth / 2);
    const y = top + (i % perColumn) * rowH;
    const db = levelDb(p.v);
    const present = p.hz > 0 && db > FLOOR_DB;
    fill(present ? colorOf(p.kind) : 140);
    const kind = p.kind === 'tone' ? 'input tone' : p.kind === 'imd' ? 'IMD' : 'harmonic';
    text(`${p.name} = ${p.hz} Hz (${kind}): ${present ? db.toFixed(1) + ' dB' : 'absent'}`, x, y);
  });
}

function drawLabels(f1, f2, a2, a3) {
  noStroke();
  fill('black');
  textSize(14);
  textAlign(RIGHT, CENTER);
  const x = 150, y = drawHeight + 58;
  text('Tone 1: ' + f1 + ' Hz', x, y);
  text('Tone 2: ' + f2 + ' Hz', x, y + 28);
  text('Even term a2: ' + a2.toFixed(3), x, y + 56);
  text('Odd term a3: ' + a3.toFixed(3), x, y + 84);
}

function layoutControls() {
  if (!resetButton) return;
  playButton.position(10, drawHeight + 10);
  resetButton.position(70, drawHeight + 10);
  presetSelect.position(135, drawHeight + 10);
  presetSelect.size(Math.min(230, canvasWidth - 145));
  [f1Slider, f2Slider, a2Slider, a3Slider].forEach((s, i) => {
    s.position(160, drawHeight + 48 + i * 28);
    s.size(Math.max(80, canvasWidth - 180));
  });
}

// Play the amplifier output: a one-second buffer repeats seamlessly because every tone is a whole number of hertz
function startAudio() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume();
  const rate = audioCtx.sampleRate;
  const y = outputSamples(rate, rate, f1Slider.value(), f2Slider.value(), a2Slider.value(), a3Slider.value());
  const buffer = audioCtx.createBuffer(1, rate, rate);
  buffer.getChannelData(0).set(y.map((v) => v * 0.2));
  source = audioCtx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.connect(audioCtx.destination);
  source.start();
  playButton.html('Stop');
}

function stopAudio() {
  if (source) source.stop();
  source = null;
  playButton.html('Play');
}

function togglePlay() {
  if (source) stopAudio();
  else startAudio();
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
