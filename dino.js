const r = require("raylib");

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, r.DARKGREEN);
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
    drawDino,
    jumpDino,
}