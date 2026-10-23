const r = require("raylib");

function drawGround(ground) {
    r.DrawLineEx(ground.start, ground.end, ground.thickness, r.BLACK);
}

module.exports = {
    drawGround,
}