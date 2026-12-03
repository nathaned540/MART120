var characterX = 100;
var characterY = 100;

var shapeX = 100;
var shapeY = 100;
var shapeXSpeed;
var shapeYSpeed;


var shapeX2 = 50;
var shapeY2 = 30;
var shapeXSpeed2;
var shapeYSpeed2;

var mouseShapeX;
var mouseShapeY;

function setup()
{
	createCanvas(500, 600);

	shapeXSpeed = Math.floor(Math.random() * Math.floor(Math.random() * 5) + 1);
	shapeYSpeed = Math.floor(Math.random() * Math.floor(Math.random() * 5) + 1);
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
	fill(47,200,3);

	square(shapeX,shapeY,20)

	shapeXSpeed = Math.floor(Math.random() * Math.floor(Math.random() * 5) + 1);
	shapeYSpeed = Math.floor(Math.random() * Math.floor(Math.random() * 5) + 1);

	shapeX += shapeXSpeed
	shapeY += shapeYSpeed

	if (shapeX > width)
	{
		shapeX = 0
	}

	if (shapeX < 0)
	{
		shapeX = width
	}

	if (shapeY > height)
	{
		shapeY = 0
	}

	if (shapeY < 0)
	{
		shapeY = height
	}

	fill(700,600,700)
	square(shapeX2,shapeY2,50)

	
	shapeXSpeed2 = Math.floor(Math.random() * Math.floor(Math.random() * 2) + 1);
	shapeYSpeed2 = Math.floor(Math.random() * Math.floor(Math.random() * 2) + 1);

	shapeX2 += shapeXSpeed2
	shapeY2 += shapeYSpeed2

	if (shapeX2 > width)
	{
		shapeX2 = 0
	}

	if (shapeX2 < 0)
	{
		shapeX2 = width
	}

	if (shapeY2 > height)
	{
		shapeY2 = 0
	}

	if (shapeY2 < 0)
	{
		shapeY2 = height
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