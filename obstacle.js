const r = require("raylib");

function createObstacle(x, width, height, color) {
    return { x, width, height, color };
}

function drawObstacle(obstacle, color) {
    r.DrawRectangleRec(obstacle, color);
}

function drawObstacles(obstacles) {
    for (const obs of obstacles) {
        drawObstacle(obs, obs.color);
    }
}

module.exports = {
    createObstacle,
    drawObstacle,
    drawObstacles,
}