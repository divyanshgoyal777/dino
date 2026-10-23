const r = require("raylib");

function createDino(x, y, width, height, color) {
    return { x, y, width, height, color };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function jumpDino(dino) {
    if (!dino.isJump) return;
    const dt = r.GetFrameTime();
    const movementSpeed = 5;
    dino.velocity += dino.gravity * dt * movementSpeed;
    dino.y += dino.velocity * dt * movementSpeed;

    if (dino.y >= dino.prevPos) {
        dino.y = dino.prevPos;
        dino.velocity = 0;
        dino.isJump = false;
    }
}

module.exports = {
    createDino,
    drawDino,
    jumpDino,
}