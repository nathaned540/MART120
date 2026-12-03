var headX = 400;
var headY = 250;
var headDirection = 2;

var neckX = 400;
var neckY = 250;
var neckDirection = 20;

var noseX = 360;
var noseY = 265;
var noseDirection = -4;

var lEarY = 270;
var lEarDirection = 9;

var rEarY = 270;
var rEarDirection = -7;


var size = 22;
var count = 0;
var sizeDirection = 2;

function setup() {
  createCanvas(800, 800);
}

function draw() {
  background(220);

  rect(neckX,neckY,100,125)
  neckX+= neckDirection
  neckY+= neckDirection
  if (neckX >= 900 || neckX <= 50)
  {
	  neckDirection *= -1;
  }

  ellipse(185,rEarY,100,150)
  rEarY+=rEarDirection
  if(rEarY >= 600 || rEarY <= 50)
  {
	  rEarDirection *= -1;
  }

  ellipse(615,lEarY,100,150)
  lEarY+=lEarDirection
  if(lEarY >= 600 || lEarY <= 50)
  {
	  lEarDirection *= -1;
  }

  circle(headX,headY,410);
  headX+=headDirection
  if (headX >= 600 || headX <= 82)
  {
	  headDirection *= -1;
  }

  triangle(225,375,575,375,400,500);

  square(noseX,noseY,75);
  noseX +=noseDirection
  if(noseX >= 600 || noseX <= 82)
  {
	  noseDirection *= -1;
  }
  line(370,265,370,200);
  line(428,265,428,200);
  point(300,300);
  line(360,390, 440,390);
  ellipse(300,225,75,50);
  ellipse(490,225,75,50);
  circle(300,225,45);
  circle(490,225,45);
   rect(250,150,50,25);
  rect(485,150,50,25);

  textSize(size);
  size+= sizeDirection;
  count++
  if(count > 5)
  {
	sizeDirection *= -1;
	count = 0;
  }

  text('Nathan Edwards',400,700);
}