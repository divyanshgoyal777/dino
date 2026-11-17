const r = require("raylib");

function createDino(x, width, height, groundY, groundOffset, velocity, isJump, color) {
    const y = groundY - height - groundOffset;

    return {
        x,
        y,
        width,
        height,
        initialY: y,
        initialVelocity: { x: 0, y: 0 },
        currentVelocity: { x: 0, y: velocity },
        isJump,
        color,
    };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function startJump(dino) {
    if (!dino.isJump) {
        dino.isJump = true;
        dino.initialVelocity.x = dino.currentVelocity.x;
        dino.initialVelocity.y = dino.currentVelocity.y;
    }
}

function updateDinoJump(dino, gravity, dt) {
    if (dino.isJump) jumpDino(dino, gravity, dt);
}

function isJumpKeyPressed(key) {
    const wKey = 87;
    const spacebarKey = 32;
    const upArrowKey = 265;

    return [wKey, spacebarKey, upArrowKey].includes(key);
}

function resetDino(dino) {
    if (dino.y >= dino.initialY) {
        dino.y = dino.initialY;
        dino.initialVelocity.x = 0;
        dino.initialVelocity.y = 0;
        dino.isJump = false;
    }
}

function jumpDino(dino, gravity, dt) {
    if (!dino.isJump) return;

    dino.initialVelocity.x += gravity.x * dt;
    dino.initialVelocity.y += gravity.y * dt;

    dino.x += dino.initialVelocity.x * dt;
    dino.y += dino.initialVelocity.y * dt;

    resetDino(dino);
}

module.exports = {
    createDino,
    drawDino,
    startJump,
    isJumpKeyPressed,
    updateDinoJump,
};