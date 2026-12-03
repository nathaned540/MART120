var characterX = 100;
var characterY = 100;

var shapeXs = [];
var shapeYs = [];
var shapeLengths = [];
var shapeXSpeeds = [];
var shapeYSpeeds = [];
var shapeRs = [];
var shapeGs = [];
var shapeBs = [];

var mouseShapeX;
var mouseShapeY;

function setup()
{
	createCanvas(500, 600);

	for(var i = 0; i < 5; i++)
        {
            // get all the random numbers to create a circles
            shapeXs[i] = getRandomNumber(100);
            shapeYs[i] = getRandomNumber(100);
            shapeLengths[i] = getRandomNumber(100);
			shapeXSpeeds[i] = getRandomNumber(3) - 8;
			shapeYSpeeds[i] = getRandomNumber(3) - 8;

			shapeRs[i] = random(255);
			shapeGs[i] = random(255);
			shapeBs[i] = random(255);
		}
}

function draw()
{
	background(190,7,65);

	createPlayer();

	movePlayer();

	createOnClick();

	createObjects();

	generateBorders();

	generateExit();

	winMessage();

	
}


function createPlayer()
{
	fill(45,69,91);
	circle(characterX,characterY,30);
}

function movePlayer()
{
	if(keyIsDown('KeyW'))
	{
		characterY -= 10;
	}
	if(keyIsDown('KeyS'))
	{
		characterY += 10;
	}
	if(keyIsDown('KeyA'))
	{
		characterX -= 10;
	}
	if(keyIsDown('KeyD'))
	{
		characterX += 10;
	}
}

function createOnClick()
{
	fill (90,90,41);
	circle(mouseShapeX, mouseShapeY, 40)
}

function createObjects()
{


	for (var i = 0; i <shapeXs.length; i++)
	{
		fill(shapeRs[i], shapeGs[i], shapeBs[i]);
		square(shapeXs[i],shapeYs[i],shapeLengths[i])

		shapeXs[i] += shapeXSpeeds[i]
		shapeYs[i] += shapeYSpeeds[i]

		if (shapeXs[i] > width)  { shapeXs[i] = 0; }
		if (shapeXs[i] < 0)      { shapeXs[i] = width; }
		if (shapeYs[i] > height) { shapeYs[i] = 0; }
		if (shapeYs[i] < 0)      { shapeYs[i] = height; }
	}

}

function generateBorders()
{
	stroke(0);
	fill(0);

	rect(0,0,width,10);
	rect(0,0,10,height);
	rect(0,height-10,width,10);
	rect(width-10,0,10,height);
}

function generateExit()
{
	fill(300,239,1)
	square(485,300,70)

	fill(0,0,0)
	textSize(29)
	text("Exit ->", width-100,height-260)

}

function winMessage()
{
	if(characterX > width && characterY > width-260)
	{
		fill(0);
		stroke(5);
		textSize(40);
		text("You Win", width/2-50, height/2-50);
	}
}

function mouseClicked()
{
	mouseShapeX = mouseX;
	mouseShapeY = mouseY;
}

function getRandomNumber(number)
{
	return Math.floor(Math.random()*number)+10;

}

