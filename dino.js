const r = require("raylib");

function createDino(x, width, height, groundY, groundOffset, velocity, isJump, color) {
    const y = groundY - height - groundOffset;

    return {
        x,
        y, width,
        height,
        initialY: y,
        initialVelocity: velocity,
        currentVelocity: velocity,
        isJump,
        color,
    };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function startJump(dino) {
    dino.isJump = true;
}

function updateDinoJump(dino, gravity, dt) {
    if (dino.isJump) jumpDino(dino, gravity, dt);
}

function isJumpKeyPressed(key) {
    const wKey = 87;
    const spacebarKey = 32;
    const upArrowKey = 265;

    return key === wKey || key === spacebarKey || key === upArrowKey;
}

function resetDino(dino) {
    if (dino.y >= dino.initialY) {
        dino.y = dino.initialY;
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
    }
}

function jumpDino(dino, gravity, dt) {
    if (!dino.isJump) return;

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
};