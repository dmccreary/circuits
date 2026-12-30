// MicroSim template: rename this file and describe your MicroSim here
// CANVAS_HEIGHT: 450

let containerWidth;                         // Calculated from container upon resize
let drawHeight = 400;                       // Height of simulation/drawing area
let controlHeight = 50;                     // Height of controls region
let containerHeight = drawHeight + controlHeight;
let margin = 25;                            // Margin for visual elements
let sliderLeftMargin = 120;                 // Room for the label and value left of the slider
let defaultTextSize = 16;                   // Base text size for readability

let radiusSlider;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));

  radiusSlider = createSlider(10, 150, 60, 1);
  radiusSlider.position(sliderLeftMargin, drawHeight + 15);
  radiusSlider.size(containerWidth - sliderLeftMargin - margin);

  describe('Template MicroSim: a circle whose radius is set by a slider.', LABEL);
}

function draw() {
  // Drawing area
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, containerWidth, drawHeight);

  // Control area
  fill('white');
  rect(0, drawHeight, containerWidth, controlHeight);

  // Title
  fill('black');
  noStroke();
  textSize(24);
  textAlign(CENTER, TOP);
  text('MicroSim Template', containerWidth / 2, margin / 2);

  // Your drawing goes here
  fill('steelblue');
  circle(containerWidth / 2, drawHeight / 2 + 15, radiusSlider.value() * 2);

  // Control label
  fill('black');
  textSize(defaultTextSize);
  textAlign(LEFT, CENTER);
  text('Radius: ' + radiusSlider.value(), 10, drawHeight + 26);
}

// Required functions for responsive design
function windowResized() {
  updateCanvasSize();
  resizeCanvas(containerWidth, containerHeight);
  radiusSlider.size(containerWidth - sliderLeftMargin - margin);
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
}
