const r = require("raylib");

const DARKRED = {
    r: 175,
    g: 50,
    b: 60,
    a: 255,
}

function drawObstacle(obstacle) {
    r.DrawRectangle(obstacle.x, obstacle.y, obstacle.width, obstacle.height, DARKRED);
}

module.exports = {
    drawObstacle,
}