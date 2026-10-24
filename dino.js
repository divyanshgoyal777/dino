const r = require("raylib");

function createDino(x, y, width, height, color) {
    return { x, y, width, height, color };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function startJump(dino) {
    dino.isJump = true;
}

function updateDinoJump(dino) {
    if (dino.isJump) {
        jumpDino(dino);
    }
}

function isJumpKeyPressed(key) {
    return key === 32 || key === 265 || key === 87;
}

function resetDino(dino) {
    if (dino.y >= dino.prevPos) {
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
    }
}

function jumpDino(dino) {
    if (!dino.isJump) return;

    dino.currentVelocity += dino.gravity * r.GetFrameTime();
    dino.y += dino.currentVelocity;

    resetDino(dino);
}

module.exports = {
    createDino,
    drawDino,
    startJump,
    isJumpKeyPressed,
    updateDinoJump,
    jumpDino,
}