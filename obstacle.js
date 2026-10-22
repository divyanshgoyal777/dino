const r = require("raylib");

function drawObstacle(obstacle) {
    r.DrawRectangle(obstacle.x, obstacle.y, obstacle.width, obstacle.height, r.RED);
}

module.exports = {
    drawObstacle,
}