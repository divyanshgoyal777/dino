const r = require("raylib");

function createGround(startX, screenHeight, endX, thickness, color) {
    const groundY = screenHeight * 0.8;

    return {
        start: {
            x: startX,
            y: groundY,
        },
        end: {
            x: endX,
            y: groundY,
        },
        thickness,
        color,
        groundOffset: thickness * 0.4,
    };
}

function drawGround(ground) {
    r.DrawLineEx(ground.start, ground.end, ground.thickness, ground.color);
}

module.exports = {
    createGround,
    drawGround,
};