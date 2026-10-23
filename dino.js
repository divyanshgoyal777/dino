const r = require("raylib");

function createDino(x, y, width, height, color) {
    return { x, y, width, height, color };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function jumpDino(dino) {
    if (dino.isJump) {
        dino.y -= dino.velocity;
    }
    if (dino.y <= dino.maxJump) {
        dino.velocity = -dino.velocity;
    }
    if (dino.y > dino.prevPos) {
        dino.y = dino.prevPos;
        dino.velocity = -dino.velocity;
        dino.isJump = false;
    }
}

module.exports = {
    createDino,
    drawDino,
    jumpDino,
}