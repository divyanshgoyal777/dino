const r = require("raylib");

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, r.DARKGREEN);
}

function jumpDino(dino) {
    if (dino.jumpingUp) {
        dino.y -= dino.velocity;
        if (dino.y <= dino.maxJump) {
            dino.y = dino.maxJump;
            dino.jumpingUp = false;
        }
    } else {
        dino.y += dino.velocity;
        if (dino.y >= dino.prevPos) {
            dino.y = dino.prevPos;
            dino.isJump = false;
            dino.jumpingUp = true;
        }
    }
}

module.exports = {
    drawDino,
    jumpDino,
}