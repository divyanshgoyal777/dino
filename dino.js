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

function updateDinoJump(dino, gravity) {
    if (dino.isJump) {
        jumpDino(dino, gravity);
    }
}

function isJumpKeyPressed(key) {
    const wKey = 87;
    const spacebarKey = 32;
    const upArrowKey = 265;
    return key === wKey || key === spacebarKey || key === upArrowKey;
}

function resetDino(dino) {
    if (dino.y >= dino.prevPos) {
        dino.y = dino.prevPos;
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
    }
}

function jumpDino(dino, gravity) {
    if (!dino.isJump) return;

    const dt = r.GetFrameTime();
    dino.currentVelocity -= gravity * dt;
    dino.y -= dino.currentVelocity * dt;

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