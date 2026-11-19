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
    const { initialVelocity, currentVelocity } = dino;

    if (!dino.isJump) {
        dino.isJump = true;
        initialVelocity.x = currentVelocity.x;
        initialVelocity.y = currentVelocity.y;
    }
};

const resetDino = function (dino) {
    const { initialVelocity } = dino;

    if (dino.y >= dino.initialY) {
        dino.y = dino.initialY;
        initialVelocity.x = 0;
        initialVelocity.y = 0;
        dino.isJump = false;
    }
};

const jumpDino = function (dino, gravity, dt) {
    const { initialVelocity } = dino;

    if (!dino.isJump) return;

    initialVelocity.x += gravity.x * dt;
    initialVelocity.y += gravity.y * dt;

    dino.x += initialVelocity.x * dt;
    dino.y += initialVelocity.y * dt;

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