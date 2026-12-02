// bass notes variables
let bassNote1;
let bassNote2;
let bassNote3;
let bassButton1;
let bassButton2;
let bassButton3;

//basic
let canvas;

async function setup() {
  canvas = createCanvas(400, 400);
  rectMode(CENTER);
  angleMode(DEGREES);
  noStroke();

  //defining bass variables
  bassNote1 = await loadSound('./assets/bassNote1.wav');
  bassNote2 = await loadSound('./assets/bassNote2.wav');
  bassNote3 = await loadSound('./assets/bassNote3.wav');
}

//main drawing

function draw() {
  background(220);
  fill(241, 91, 181)
  rect(70, 320, 100)
  //fill
  rect(190, 320, 100)
}

//starting with the bass notes

//bass note 1
function mousePressed() {
  bassNote1.play()
}

