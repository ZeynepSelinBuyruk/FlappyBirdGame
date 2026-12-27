//rules of the game that do not need the canvas

function detectCollision(a, b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x &&
           a.y < b.y + b.height &&
           a.y + a.height > b.y;
}

function hasPassed(bird, pipe) {
    return !pipe.passed && bird.x > pipe.x + pipe.width;
}

function isOutOfBounds(bird, boardHeight) {
    return bird.y <= 0 || bird.y + bird.height >= boardHeight;
}

//the browser uses these as globals, the tests load them with require
if (typeof module !== "undefined") {
    module.exports = { detectCollision, hasPassed, isOutOfBounds };
}
