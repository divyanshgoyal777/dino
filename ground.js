const r = require("raylib");

function drawGround(ground) {
    r.DrawLineEx(ground.start, ground.end, 5, r.BLACK);
}

module.exports = {
    drawGround,
}