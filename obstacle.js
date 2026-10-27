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

function moveObstacle(obstacle) {
    const dt = r.GetFrameTime();
    obstacle.x -= obstacle.velocity * dt;
}

function moveObstacles(obstacles) {
    for (const obs of obstacles) {
        moveObstacle(obs);
    }
}

module.exports = {
    createObstacle,
    drawObstacle,
    drawObstacles,
    moveObstacle,
    moveObstacles,
}