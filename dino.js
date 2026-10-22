const r = require("raylib");

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, r.DARKGREEN);
}

module.exports = {
    drawDino,
}