const r = require("raylib");

function createDino(x, y, width, height, color) {
    return { x, y, width, height, color };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function jumpDino(dino) {
    if (!dino.isJump) return;

    dino.currentVelocity += dino.gravity * r.GetFrameTime();
    dino.y += dino.currentVelocity;

    if (dino.y >= dino.prevPos) {
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
    }
}

module.exports = {
    createDino,
    drawDino,
    jumpDino,
}