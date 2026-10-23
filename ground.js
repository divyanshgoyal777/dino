const r = require("raylib");

function createGround(startX, startY, endX, endY, thickness, color) {
    return {
        start: {
            x: startX,
            y: startY,
        },
        end: {
            x: endX,
            y: endY,
        },
        thickness,
        color,
    };
}

function drawGround(ground) {
    r.DrawLineEx(ground.start, ground.end, ground.thickness, ground.color);
}

module.exports = {
    createGround,
    drawGround,
}