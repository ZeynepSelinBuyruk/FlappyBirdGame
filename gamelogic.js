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

//pipes get faster with every point, up to twice the starting speed
function pipeSpeed(score) {
    return Math.min(1.1 + score * 0.04, 2.2);
}

//the gap gets smaller with every point, down to a size that is still fair
function pipeGap(score, boardHeight) {
    return Math.max(boardHeight * 0.48 - score * 4, boardHeight * 0.33);
}

//the browser uses these as globals, the tests load them with require
if (typeof module !== "undefined") {
    module.exports = { detectCollision, hasPassed, isOutOfBounds, pipeSpeed, pipeGap };
}
