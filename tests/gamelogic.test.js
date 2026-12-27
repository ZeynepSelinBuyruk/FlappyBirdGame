const test = require("node:test");
const assert = require("node:assert");
const { detectCollision, hasPassed, isOutOfBounds } = require("../gamelogic.js");

const pipe = { x: 100, y: 0, width: 64, height: 200, passed: false };

function birdAt(x, y) {
    return { x: x, y: y, width: 34, height: 24 };
}

test("bird inside a pipe collides", () => {
    assert.equal(detectCollision(birdAt(110, 100), pipe), true);
});

test("bird below or next to a pipe does not collide", () => {
    assert.equal(detectCollision(birdAt(110, 250), pipe), false);
    assert.equal(detectCollision(birdAt(20, 100), pipe), false);
});

test("bird only touching the edge does not collide", () => {
    assert.equal(detectCollision(birdAt(110, 200), pipe), false);
});

test("a pipe counts only after the bird is past it", () => {
    assert.equal(hasPassed(birdAt(164, 250), pipe), false);
    assert.equal(hasPassed(birdAt(165, 250), pipe), true);
});

test("a pipe counts once", () => {
    assert.equal(hasPassed(birdAt(200, 250), { ...pipe, passed: true }), false);
});

test("top and bottom of the board end the game", () => {
    assert.equal(isOutOfBounds(birdAt(0, 0), 640), true);
    assert.equal(isOutOfBounds(birdAt(0, 616), 640), true);
    assert.equal(isOutOfBounds(birdAt(0, 300), 640), false);
});
