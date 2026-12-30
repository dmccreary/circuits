// testing of on/off electrical switch functions
// CANVAS_HEIGHT: 450
let canvasWidth;                      // Initial width that will be updated responsively
let drawHeight = 400;                       // Height of simulation/drawing area
let controlHeight = 50;                     // Height of controls region
let canvasHeight = drawHeight + controlHeight; // Total canvas height
let margin = 25;                            // Margin for visual elements

// Global variables for responsive design
let containerWidth;                         // Calculated from container upon resize
let containerHeight = canvasHeight;         // Usually fixed height on page

// test switch
let isSwitchClosed = false;

// y offset of the horizontal line to test horizontal switches
let topLine = 100;
// x offset of the vertical line to test vertical switches
let leftLine = 100;

// constants for the orientation strings
const HORIZONTAL = "horizontal";
const VERTICAL = "vertical";

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(containerWidth, containerHeight);
  canvas.parent(document.querySelector('main'));
  // create toggle button that will toggle all the switches
  let buttonToggle = createButton('Toggle All Switches');
  buttonToggle.position(10, drawHeight + 10);
  buttonToggle.mousePressed(toggleSwitch);
}

function toggleSwitch() {
  isSwitchClosed = !isSwitchClosed;
}

// small functions to make it easier to draw horizontal and vertical lines
// horizontal line
function hline(x,y,w) {
  stroke('black');
  strokeWeight(2);
  line(x, y, x+w, y);
}

// vertical line
function vline(x,y,w) {
  stroke('black');
  strokeWeight(2);
  line(x, y, x, y+w);
}

// Draw an on/off switch at (x,y) of length len.
// The label sits clear of both the blade and the wire in each state.
function drawSwitch(x, y, len, isClosed, orientation) {
  const isHorizontal = orientation === HORIZONTAL;
  push();
  // blade
  stroke('black');
  strokeWeight(3);
  if (isHorizontal) {
    line(x, y, isClosed ? x + len : x + len * 0.8, isClosed ? y : y - len * 0.6);
  } else {
    line(x, y, isClosed ? x : x + len * 0.8, isClosed ? y + len : y + len * 0.6);
  }
  // contacts
  strokeWeight(1);
  fill('white');
  circle(x, y, 8);
  if (isHorizontal) circle(x + len, y, 8);
  else circle(x, y + len, 8);
  // label
  noStroke();
  fill('black');
  textSize(16);
  if (isHorizontal) {
    textAlign(CENTER, CENTER);
    text(isClosed ? 'on' : 'off', x + len / 2, y + 20);
  } else {
    textAlign(RIGHT, CENTER);
    text(isClosed ? 'on' : 'off', x - 12, y + len / 2);
  }
  pop();
}

function draw() {
  // Draw simulation area background aliceblue with a light gray border
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, containerWidth, drawHeight, 5);
  
  // Draw controls area background in white with a light gray border
  fill('white');
  rect(0, drawHeight, containerWidth, controlHeight, 5);
  
  // Draw title
  fill('black');
  noStroke();
  textSize(24);
  textAlign(CENTER, TOP);
  text('On/Off Switch Test', containerWidth / 2, margin / 2);

  // draw two horizontal switches and toggle their state
  // x,y and width
  hline(50, topLine, 50);
    drawSwitch(100, topLine, 50, isSwitchClosed ? 1 : 0, HORIZONTAL)
  hline(150, topLine, 50);
  drawSwitch(200, topLine, 50, isSwitchClosed ? 0 : 1, HORIZONTAL)
  hline(250, topLine, 50);
  
  // draw two vertical switches and toggle their state
  vline(leftLine, 160, 40);
  drawSwitch(leftLine, 200, 50, isSwitchClosed ? 1 : 0, VERTICAL);
  vline(leftLine, 250, 50);
  drawSwitch(leftLine, 300, 50, isSwitchClosed ? 0 : 1, VERTICAL);
  vline(leftLine, 350, 30);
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
