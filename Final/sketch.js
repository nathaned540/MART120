var gameStarted = false;
var gameWon = false;
var winTime = 0;

var startTime = 0;
var currentTime = 0;
var bestTime = 0;
var newRecord = false;

var characterX = 100;
var characterY = 100;
var characterSize = 30;

var shapeXs = [];
var shapeYs = [];
var shapeLengths = [];
var shapeXSpeeds = [];
var shapeYSpeeds = [];
var shapeRs = [];
var shapeGs = [];
var shapeBs = [];

function setup()
{
	createCanvas(500, 600);

	  bestTime = Number(localStorage.getItem("bestTime")) || 0;

	for(var i = 0; i < 5; i++)
        {
            spawnObject(i);
		}
}

function draw()
{
	background(190,7,65);

	if (gameStarted == false)
	{
		playButton();
	}

	else if (gameWon == true)
	{
		winMessage();
	}

	else
	{
		movePlayer();

		playerCollison();

		createPlayer();

		createObjects();

		eatObjects();

		generateBorders();

		gameTimer();

		checkWin();

	}
	
}


function createPlayer()
{
	fill(45,69,91);
	circle(characterX,characterY,characterSize);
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


function createObjects()
{


	for (var i = 0; i <shapeXs.length; i++)
	{
		fill(shapeRs[i], shapeGs[i], shapeBs[i]);

		square(shapeXs[i],shapeYs[i],shapeLengths[i])

		shapeXs[i] += shapeXSpeeds[i]
		shapeYs[i] += shapeYSpeeds[i]

		objectCollisions(i);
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

function winMessage()
{
	characterX = width / 2;
    characterY = height / 2;

    createPlayer();

   // Win message
    fill(255);
    stroke(0);
    textSize(50);
    textAlign(CENTER,CENTER);
    text("You Win!", width/2, 220);

    // Completion time
    textSize(30);
    text("Time: " + currentTime.toFixed(2) + "s",
         width/2, 300);

    // New record message
    if(newRecord == true)
    {
        fill(255,215,0);
        textSize(35);
        text("NEW BEST TIME!", width/2, 380);
    }

    // Return to start screen
    if(millis() - winTime >= 3000)
    {
        resetGame();
    }
}


function spawnObject(i)
{
	shapeLengths[i] = random(10,50);

	shapeXs[i] = random(10, width - shapeLengths[i] - 10);
	shapeYs[i] = random(10, height - shapeLengths[i] - 10);

	shapeXSpeeds[i] = random([-4, -3, -2, 3, 4]);
	shapeYSpeeds[i] = random([-4, -3, -2, 3, 4]);

	shapeRs[i] = random(255);
	shapeBs[i] = random(255);
	shapeGs[i] = random(255);
}

function playerCollison()
{
	var radius = characterSize / 2;

	if (characterSize < width - 20)
	{
		if (characterX < radius + 10)
		{
			characterX = radius + 10;
		}
		
		if (characterX > width - radius - 10)
		{
			characterX = width - radius - 10;
		}
	}
	else
	{
		characterX = width / 2;
	}

	if (characterSize < height - 20)
	{
		if (characterY < radius + 10)
		{
			characterY = radius + 10;
		}

		if (characterY > height - radius - 10)
		{
			characterY = height - radius - 10;
		}
	}

	else
	{
		characterY = height / 2;
	}
	
}

function objectCollisions(i)
{
	if(shapeXs[i] < 10)
	{
		shapeXs[i] = 10;
		shapeXSpeeds[i] *= -1;
	}

	if(shapeXs[i] + shapeLengths[i] > width - 10)
	{
		shapeXs[i] = width - shapeLengths[i] - 10;
		shapeXSpeeds[i] *= -1;
	}

	if (shapeYs[i] < 10)
	{
		shapeYs[i] = 10;
		shapeYSpeeds[i] *= -1;
	}

	if (shapeYs[i] + shapeLengths[i] > height - 10)
	{
		shapeYs[i] = height - shapeLengths[i] - 10;
		shapeYSpeeds[i] *= -1;
	}
}

function eatObjects()
{
    for(var i = 0; i < shapeXs.length; i++)
    {
        var closestX = constrain(
            characterX,
            shapeXs[i],
            shapeXs[i] + shapeLengths[i]
        );

        var closestY = constrain(
            characterY,
            shapeYs[i],
            shapeYs[i] + shapeLengths[i]
        );

        var distance = dist(
            characterX,
            characterY,
            closestX,
            closestY
        );

        if(distance <= characterSize / 2)
        {
            growPlayer();
            spawnObject(i);
        }
    }
}

function growPlayer()
{
    characterSize += 10;
}

function playButton()
{
     // Game title
    fill(255);
    textSize(50);
    textAlign(CENTER,CENTER);
    text("Square Eater", width/2, 180);

	// Game Description
	


    // Play button
    fill(45,69,91);
    stroke(0);
    rect(150,250,200,80,15);

    // Play button text
    fill(255);
    textSize(35);
    text("PLAY", width/2, 290);

    // Best time
    fill(255,215,0);
    textSize(25);

	if(bestTime == 0)
    {
        text("Best Time: --", width/2, 390);
    }
    else
    {
        text("Best Time: " + bestTime.toFixed(2) + "s",
             width/2, 390);
    }

	 // Game description
    fill(255);
    textSize(20);
    textAlign(CENTER,CENTER);
    text("Race to eat squares and fill the screen", width/2, 460);
    text("as quick as possible!", width/2, 490);

	// Controls
	fill(255);
	textSize(16);
	text("Use WASD to move", width/2, 550);
}

function mouseClicked()
{
    if(gameStarted == false)
    {
        if(mouseX >= 150 && mouseX <= 350 &&
           mouseY >= 250 && mouseY <= 330)
        {
            gameStarted = true;
			startTime = millis();
        }
    }
}

function checkWin()
{
    var screenSize = dist(0,0,width,height);

    if(characterSize >= screenSize)
    {
        gameWon = true;
        winTime = millis();
		checkBestTime();
    }
}

function resetGame()
{
    characterX = 100;
    characterY = 100;
    characterSize = 30;

    gameStarted = false;
    gameWon = false;
    winTime = 0;

	startTime = 0;
    currentTime = 0;
    newRecord = false;

    for(var i = 0; i < 5; i++)
    {
        spawnObject(i);
    }
}

function gameTimer()
{
    currentTime = (millis() - startTime) / 1000;

    fill(255);
    stroke(0);
    textSize(25);
    textAlign(CENTER,CENTER);

    text("Time: " + currentTime.toFixed(2) + "s", width/2, 35);
}

function checkBestTime()
{
    if(bestTime == 0 || currentTime < bestTime)
    {
        bestTime = currentTime;

        newRecord = true;

        localStorage.setItem("bestTime", bestTime);
    }
}