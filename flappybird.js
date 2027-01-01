//board
let board;
let boardWidth = 360;
let boardHeight = 640;
let context;

//bird
let birdWidth = 34;
let birdHeight = 24;
let birdX = boardWidth / 2;
let birdY = boardHeight / 2;
let birdImg;

let bird = {
    x: birdX,
    y: birdY,
    width: birdWidth,
    height: birdHeight
}

//physics
let velocityY = -2; //bird jump speed, start with slight upward
let gravity = 0.24; //much slower fall

//pipes
let pipeArray = [];
let pipeWidth = 64;
let pipeHeight = 512;
let pipeX = boardWidth;
let pipeY = 0;

let topPipeImg;
let bottomPipeImg;
let startButton;
let pauseButton;

//game loop
let gameRunning = false;
let gameOver = false;
let gameStarted = false;
let paused = false;
let score = 0;
let bestScore = Number(localStorage.getItem("bestScore")) || 0;
let animationId;
let lastTime = 0;
let frameTime = 1000 / 60; //speeds below are per frame at 60 fps

window.onload = function() {
    board = document.getElementById("board");
    board.width = boardWidth;
    board.height = boardHeight;
    context = board.getContext("2d");
    startButton = document.getElementById("start-button");
    pauseButton = document.getElementById("pause-button");

    //load image
    birdImg = new Image();
    birdImg.src = "./flappybird.png";

    topPipeImg = new Image();
    topPipeImg.src = "./toppipe.png";

    bottomPipeImg = new Image();
    bottomPipeImg.src = "./bottompipe.png";

    //draw initial start screen once images are ready
    birdImg.onload = function() {
        drawStartScreen();
        setStartButtonVisible(true, "start");
    }

    startButton.addEventListener("click", function(e) {
        e.stopPropagation();
        jump();
    });

    pauseButton.addEventListener("click", function() {
        setPaused(!paused);
        pauseButton.blur(); //so that space makes the bird jump again
    });
}

//update function
function update(time) {
    if (gameOver) {
        //draw game over
        context.fillStyle = "red";
        context.textAlign = "center";
        context.font = "45px Courier";
        context.fillText("Game Over", boardWidth / 2, boardHeight / 2 - 40);
        context.fillStyle = "white";
        context.font = "24px Courier";
        context.fillText("Score: " + score, boardWidth / 2, boardHeight / 2);
        context.fillText("Best: " + bestScore, boardWidth / 2, boardHeight / 2 + 30);
        context.textAlign = "left";
        setStartButtonVisible(true, "gameover");
        return;
    }

    //how many 60 fps frames have passed, capped so a slow frame cannot skip a pipe
    let frames = lastTime ? Math.min((time - lastTime) / frameTime, 3) : 1;
    lastTime = time;

    //clear canvas
    context.clearRect(0, 0, board.width, board.height);

    //apply gravity with a fall speed cap
    velocityY = Math.min(velocityY + gravity * frames, 6);
    bird.y += velocityY * frames;

    //draw bird
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);

    //label under bird
    context.fillStyle = "white";
    context.font = "16px Arial";
    context.textAlign = "center";
    context.fillText("şakir", bird.x + bird.width / 2, bird.y + bird.height + 18);
    context.textAlign = "left";

    //pipes
    for (let i = 0; i < pipeArray.length; i++) {
        let pipe = pipeArray[i];
        pipe.x -= pipeSpeed(score) * frames;
        context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);

        if (hasPassed(bird, pipe)) {
            pipe.passed = true;
            if (pipe.img == topPipeImg) {
                score++; //increase score when bird passes a top pipe (every pipe pair)
                saveBestScore();
            }
        }

        //collision
        if (detectCollision(bird, pipe)) {
            gameRunning = false;
            gameOver = true;
        }
    }

    //draw score on top of the pipes
    context.fillStyle = "white";
    context.font = "20px Arial";
    context.fillText("Score: " + score, 10, 30);

    //clear pipes
    while (pipeArray.length > 0 && pipeArray[0].x < -pipeWidth) {
        pipeArray.shift();
    }

    //spawn pipes
    if (pipeArray.length == 0 || pipeArray[pipeArray.length - 1].x < boardWidth - 250) {
        createPipe();
    }

    //check boundaries
    if (isOutOfBounds(bird, boardHeight)) {
        gameRunning = false;
        gameOver = true;
    }

    animationId = requestAnimationFrame(update);
}

//keep the best score for the next visit
function saveBestScore() {
    if (score > bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);
    }
}

//start screen renderer
function drawStartScreen() {
    context.clearRect(0, 0, board.width, board.height);
    bird.x = birdX;
    bird.y = birdY;
    context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    context.fillStyle = "white";
    context.font = "16px Arial";
    context.textAlign = "center";
    context.fillText("şakir", bird.x + bird.width / 2, bird.y + bird.height + 18);
    context.textAlign = "left"; //reset for in-game use
}

//pause and resume
function setPaused(value) {
    if (!gameRunning || paused == value) {
        return;
    }
    paused = value;
    pauseButton.textContent = paused ? "▶" : "II";
    pauseButton.setAttribute("aria-label", paused ? "Resume" : "Pause");
    if (paused) {
        cancelAnimationFrame(animationId);
        context.fillStyle = "white";
        context.font = "45px Courier";
        context.textAlign = "center";
        context.fillText("Paused", boardWidth / 2, boardHeight / 2);
        context.textAlign = "left";
    } else {
        lastTime = 0; //do not count the time spent paused
        animationId = requestAnimationFrame(update);
    }
}

//jump function
function jump() {
    if (paused) {
        setPaused(false);
        return;
    }
    if (!gameStarted || gameOver) {
        startGame();
    }
    if (!gameRunning) {
        return; //guard if startGame failed for some reason
    }
    velocityY = -7; //moderate jump
}

function startGame() {
    if (gameRunning) {
        return;
    }
    gameStarted = true;
    gameOver = false;
    score = 0;
    pipeArray = [];
    bird.x = birdX;
    bird.y = birdY;
    velocityY = 0;
    lastTime = 0;
    gameRunning = true;
    setStartButtonVisible(false);
    cancelAnimationFrame(animationId); //never run two loops at once
    animationId = requestAnimationFrame(update);
}

function setStartButtonVisible(visible, mode = "start") {
    if (!startButton) return;
    pauseButton.style.display = visible ? "none" : "block"; //only during a game
    if (!visible) {
        startButton.style.display = "none";
        return;
    }
    startButton.textContent = "Start";
    startButton.style.display = "block";
    startButton.style.top = mode === "gameover" ? "60%" : "50%";
}

//pipe functions
function createPipe() {
    let randomPipeY = pipeY - pipeHeight / 4 - Math.random() * (pipeHeight / 2);
    let openingSpace = pipeGap(score, boardHeight);

    let topPipe = {
        img: topPipeImg,
        x: pipeX,
        y: randomPipeY,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    }
    pipeArray.push(topPipe);

    let bottomPipe = {
        img: bottomPipeImg,
        x: pipeX,
        y: randomPipeY + pipeHeight + openingSpace,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    }
    pipeArray.push(bottomPipe);
}

//event listeners
document.addEventListener("keydown", function(e) {
    if (e.code == "Space") {
        e.preventDefault(); //no page scroll, and no extra click on a focused start button
        if (!e.repeat) {
            jump();
        }
    }
    if (e.code == "KeyP" && !e.repeat) {
        setPaused(!paused);
    }
});

//pause when the player switches to another tab
document.addEventListener("visibilitychange", function() {
    if (document.hidden) {
        setPaused(true);
    }
});

//pointerdown covers mouse and touch, and reacts sooner than click
document.addEventListener("pointerdown", function(e) {
    if (e.target != startButton && e.target != pauseButton) {
        jump();
    }
});

