// Wire MicroSim
// CANVAS_HEIGHT: 450
// Static wires connecting a battery to a resistor.  This is the starting point for
// the Animated Wire MicroSim, which adds moving charges to the same wires.

// Constants for orientation strings
const HORIZONTAL = "horizontal";
const VERTICAL = "vertical";

// Canvas dimensions following standard MicroSim layout
let canvasWidth = 400;                      // Initial width that will be updated responsively
let drawHeight = 400;                       // Height of simulation/drawing area
let controlHeight = 50;                     // Height of controls region
let canvasHeight = drawHeight + controlHeight; // Total canvas height
let margin = 25;                            // Margin for visual elements
let sliderLeftMargin = 135;                 // Left margin for slider positioning
let defaultTextSize = 16;                   // Base text size for readability

// Global variables for responsive design
let containerWidth;                         // Calculated from container upon resize
let containerHeight = canvasHeight;         // Usually fixed height on page

let wireSlider;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));

  wireSlider = createSlider(2, 12, 4, 1);
  wireSlider.position(sliderLeftMargin, drawHeight + 15);
  wireSlider.size(containerWidth - sliderLeftMargin - 25);

  describe('A battery and a resistor joined by a top wire and a bottom wire that form a closed loop. A slider sets how thick the wires are drawn.', LABEL);
}

function draw() {
  // Draw simulation area background
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, containerWidth, drawHeight);

  // Draw controls area background
  fill('white');
  rect(0, drawHeight, containerWidth, controlHeight);

  // Draw title
  fill('black');
  noStroke();
  textSize(24);
  textAlign(CENTER, TOP);
  text('Wires Connect Circuit Components', containerWidth / 2, margin / 2);

  // The loop: battery in the left side, resistor in the right side
  const left = 100;
  const right = containerWidth - 100;
  const top = 100;
  const bottom = 320;
  const midY = (top + bottom) / 2;
  const partLength = 100;
  const wireWidth = wireSlider.value();

  // Top wire: battery + terminal to the top of the resistor
  drawWire(left, midY - partLength / 2, left, top, wireWidth);
  drawWire(left, top, right, top, wireWidth);
  drawWire(right, top, right, midY - partLength / 2, wireWidth);

  // Bottom wire: bottom of the resistor back to the battery - terminal
  drawWire(right, midY + partLength / 2, right, bottom, wireWidth);
  drawWire(right, bottom, left, bottom, wireWidth);
  drawWire(left, bottom, left, midY + partLength / 2, wireWidth);

  // Components
  push();
  drawVerticalBatteryAtOrigin(left - 25, midY - partLength / 2, 50, partLength);
  pop();
  drawResistor(right - 25, midY - partLength / 2, 50, partLength, 3, VERTICAL);

  // Labels, each clear of the wire it names
  fill('black');
  noStroke();
  textSize(defaultTextSize);
  textAlign(CENTER, CENTER);
  text('wire', (left + right) / 2, top + 24);
  text('wire', (left + right) / 2, bottom - 24);
  textAlign(LEFT, CENTER);
  text('Battery', left + 38, midY);
  textAlign(RIGHT, CENTER);
  text('Resistor', right - 32, midY);

  // Control label
  textAlign(LEFT, CENTER);
  text('Wire width: ' + wireWidth, 10, drawHeight + 26);
}

// Draw a straight wire from (x1,y1) to (x2,y2)
function drawWire(x1, y1, x2, y2, wireWidth) {
  stroke('black');
  strokeWeight(wireWidth);
  line(x1, y1, x2, y2);
}

// Helper function that draws a vertical battery at the specified position
function drawVerticalBatteryAtOrigin(x, y, width, height) {
  let goldTopPercent = 0.30;

  strokeWeight(2);

  // Draw gold top section (positive terminal)
  fill('gold');
  stroke('black');
  rect(x, y, width, height * goldTopPercent);

  // Draw black bottom section (negative terminal)
  fill('black');
  rect(x, y + height * goldTopPercent, width, height * (1 - goldTopPercent));

  // Draw the minus sign in white on the black section
  stroke('white');
  strokeWeight(2);
  line(x + width/4, y + height * 0.9,
       x + width * 3/4, y + height * 0.9);

  // Draw the plus sign in black on the gold section
  stroke('black');
  strokeWeight(2);
  // Horizontal line of the "+"
  line(x + width/5, y + height * 0.15,
       x + width * 4/5, y + height * 0.15);
  // Vertical line of the "+"
  line(x + width/2, y + height * 0.05,
       x + width/2, y + height * 0.25);
}

function drawResistor(x, y, rwidth, rheight, lineWidth, orientation, label, labelPosition) {
  push(); // Save drawing state

  // Set stroke properties for the resistor
  strokeWeight(lineWidth || 2);
  stroke('black');
  noFill();

  // The percent of the length of the resistor that is taken by each end wire
  let endWirePercent = 0.15;
  let endWireLength = rwidth * endWirePercent;

  // Number of zig-zag peaks (international symbol uses 6)
  let peaks = 6;
  let peakWidth = (rwidth - 2 * endWireLength) / peaks;
  let peakHeight = rheight / 3;

  if (orientation === HORIZONTAL) {
    let halfHeight = y + rheight / 2;

    // Left end wire
    line(x, halfHeight, x + endWireLength, halfHeight);

    // Right end wire
    line(x + rwidth - endWireLength, halfHeight, x + rwidth, halfHeight);

    // Zigzag pattern
    beginShape();
    noFill();
    vertex(x + endWireLength, halfHeight);
    for (let i = 0; i <= peaks - 1; i++) {
      let xPos = x + endWireLength + i * peakWidth + peakWidth / 2;
      let yPos = (i % 2 === 0) ?
          halfHeight - peakHeight :
          halfHeight + peakHeight;
      vertex(xPos, yPos);
    }
    vertex(x + rwidth - endWireLength, halfHeight);
    endShape();

    // Draw label with position support
    if (label) {
      fill('black');
      noStroke();
      textSize(12);
      let cx = x + rwidth / 2;
      let halfHeight = y + rheight / 2;
      if (labelPosition === LEFT) {
        textAlign(RIGHT, CENTER);
        text(label, x - 4, halfHeight);
      } else if (labelPosition === RIGHT) {
        textAlign(LEFT, CENTER);
        text(label, x + rwidth + 4, halfHeight);
      } else if (labelPosition === BOTTOM) {
        textAlign(CENTER, TOP);
        text(label, cx, y + rheight + 3);
      } else {
        // TOP is default
        textAlign(CENTER, BOTTOM);
        text(label, cx, y - 3);
      }
    }

  } else if (orientation === VERTICAL) {
    let halfWidth = x + rwidth / 2;
    endWireLength = rheight * endWirePercent;
    peakHeight = rwidth / 3;
    peakWidth = (rheight - 2 * endWireLength) / peaks;

    // Top end wire
    line(halfWidth, y, halfWidth, y + endWireLength);

    // Bottom end wire
    line(halfWidth, y + rheight - endWireLength, halfWidth, y + rheight);

    // Zigzag pattern
    beginShape();
    noFill();
    vertex(halfWidth, y + endWireLength);
    for (let i = 0; i <= peaks - 1; i++) {
      let yPos = y + endWireLength + i * peakWidth + peakWidth / 2;
      let xPos = (i % 2 === 0) ?
        halfWidth - peakHeight :
        halfWidth + peakHeight;
      vertex(xPos, yPos);
    }
    vertex(halfWidth, y + rheight - endWireLength);
    endShape();

    // Draw label with position support
    if (label) {
      fill('black');
      noStroke();
      textSize(12);
      let cy = y + rheight / 2;
      if (labelPosition === TOP) {
        textAlign(CENTER, BOTTOM);
        text(label, halfWidth, y - 3);
      } else if (labelPosition === BOTTOM) {
        textAlign(CENTER, TOP);
        text(label, halfWidth, y + rheight + 3);
      } else if (labelPosition === RIGHT) {
        textAlign(LEFT, CENTER);
        text(label, x + rwidth + 4, cy);
      } else {
        // LEFT is default for vertical
        textAlign(RIGHT, CENTER);
        text(label, x - 4, cy);
      }
    }
  }

  pop(); // Restore drawing state
}

// Required functions for responsive design
function windowResized() {
  updateCanvasSize();
  resizeCanvas(containerWidth, containerHeight);
  wireSlider.size(containerWidth - sliderLeftMargin - 25);
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
  canvasWidth = containerWidth;
}
