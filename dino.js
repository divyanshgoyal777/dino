const r = require("raylib");

const createDino = function (x, width, height, groundY, groundOffset, velocity, isJump, color) {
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
};

const drawDino = function (dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
};

const startJump = function (dino) {
    if (!dino.isJump) {
        dino.isJump = true;
        dino.initialVelocity.x = dino.currentVelocity.x;
        dino.initialVelocity.y = dino.currentVelocity.y;
    }
};

const resetDino = function (dino) {
    if (dino.y >= dino.initialY) {
        dino.y = dino.initialY;
        dino.initialVelocity.x = 0;
        dino.initialVelocity.y = 0;
        dino.isJump = false;
    }
};

const jumpDino = function (dino, gravity, dt) {
    if (!dino.isJump) return;

    dino.initialVelocity.x += gravity.x * dt;
    dino.initialVelocity.y += gravity.y * dt;

    dino.x += dino.initialVelocity.x * dt;
    dino.y += dino.initialVelocity.y * dt;

    resetDino(dino);
};

const updateDinoJump = function (dino, gravity, dt) {
    if (dino.isJump) jumpDino(dino, gravity, dt);
};

const isJumpKeyPressed = function (key) {
    const wKey = 87;
    const spacebarKey = 32;
    const upArrowKey = 265;

    return [wKey, spacebarKey, upArrowKey].includes(key);
};

module.exports = {
    createDino,
    drawDino,
    startJump,
    isJumpKeyPressed,
    updateDinoJump,
};