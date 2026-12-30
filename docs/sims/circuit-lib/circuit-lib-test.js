
// Constants for orientation strings
const HORIZONTAL = "horizontal";
const VERTICAL = "vertical";

// Canvas dimensions following standard MicroSim layout
let canvasWidth = 400;                      // Initial width that will be updated responsively
let drawHeight = 400;                       // Height of simulation/drawing area
let controlHeight = 80;                     // Height of controls region
let canvasHeight = drawHeight + controlHeight; // Total canvas height
let margin = 25;                            // Margin for visual elements
let defaultTextSize = 16;                   // Base text size for readability

// Global variables for responsive design
let containerWidth;                         // Calculated from container upon resize
let containerHeight = canvasHeight;         // Usually fixed height on page

// Control variables
let orientationButton;
let currentOrientation = VERTICAL;
let resetButton;
let lineWidth = 2;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));
  
  // Create orientation toggle button
  orientationButton = createButton('Switch to Horizontal');
  orientationButton.position(10, drawHeight + 10);
  orientationButton.mousePressed(toggleOrientation);
  
  // Create reset button
  resetButton = createButton('Reset');
  resetButton.position(160, drawHeight + 10);
  resetButton.mousePressed(resetOrientation);

  describe('Circuit library drawing test showing a battery, switch, resistor, capacitor and inductor that can be toggled between horizontal and vertical layouts.', LABEL);
}

function draw() {
// Draw simulation area background
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, containerWidth, drawHeight);
  
  // Draw controls area background
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(0, drawHeight, containerWidth, controlHeight);
  
  // Draw title
  fill('black');
  noStroke();
  textSize(24);
  textAlign(CENTER, TOP);
  text("Circuit Library Drawing Test", containerWidth/2, margin/2);
  
  // Reset text properties
  textSize(defaultTextSize);
  textAlign(LEFT, CENTER);
  
  // Five components side by side, one per column.  Each symbol is LONG along the
  // wire direction and SHORT across it, so width and height swap with orientation.
  const LONG = 100;
  const SHORT = 50;
  const isHorizontal = currentOrientation === HORIZONTAL;
  const w = isHorizontal ? LONG : SHORT;
  const h = isHorizontal ? SHORT : LONG;
  const columnWidth = containerWidth / 5;
  const centerY = drawHeight / 2;
  const names = ['Battery', 'Switch', 'Resistor', 'Capacitor', 'Inductor'];

  // left edge of a component centered in column i
  // (vertical symbols shift left to leave room for the value on their right)
  const colX = i => columnWidth * (i + 0.5) - w / 2 - (!isHorizontal && i > 1 ? 24 : 0);
  const top = centerY - h / 2;

  drawBattery(colX(0), top, w, h, currentOrientation);

  // the switch is drawn from its first contact, not from a bounding box
  if (isHorizontal) drawSwitch(columnWidth * 1.5 - 25, centerY, 50, true, HORIZONTAL);
  else drawSwitch(columnWidth * 1.5, centerY - 25, 50, true, VERTICAL);

  drawResistor(colX(2), top, w, h, lineWidth, currentOrientation, "1k", isHorizontal ? BOTTOM : RIGHT);
  drawCapacitor(colX(3), top, w, h, lineWidth, currentOrientation, "100uF");
  drawInductor(colX(4), top, w, h, lineWidth, currentOrientation, "200mH");

  // Component names in a row above the symbols
  fill('black');
  noStroke();
  textSize(defaultTextSize);
  textAlign(CENTER, CENTER);
  for (let i = 0; i < names.length; i++) {
    text(names[i], columnWidth * (i + 0.5), centerY - LONG / 2 - 30);
  }

  textAlign(LEFT, CENTER);
  text('Orientation: ' + currentOrientation.toUpperCase(), 10, drawHeight + 55);
}

function resetOrientation() {
  if (currentOrientation === HORIZONTAL) toggleOrientation();
}

function toggleOrientation() {
  if (currentOrientation === VERTICAL) {
    currentOrientation = HORIZONTAL;
    orientationButton.html('Switch to Vertical');
  } else {
    currentOrientation = VERTICAL;
    orientationButton.html('Switch to Horizontal');
  }
  redraw();
}

// Required functions for responsive design
function windowResized() {
  updateCanvasSize();
  resizeCanvas(containerWidth, containerHeight);
  redraw();
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
  canvasWidth = containerWidth;
}