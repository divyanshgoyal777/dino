const r = require("raylib");

function createObstacle(x, width, height, color) {
    return { x, width, height, color };
}

function drawObstacle(obstacle) {
    r.DrawRectangle(obstacle.x, obstacle.y, obstacle.width, obstacle.height, obstacle.color);
}

module.exports = {
    createObstacle,
    drawObstacle,
}