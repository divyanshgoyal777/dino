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

function moveObstacle(obstacle, obstaclesVelocity) {
    const dt = r.GetFrameTime();
    obstacle.x -= obstaclesVelocity * dt;
}

function moveObstacles(obstacles, obstaclesVelocity) {
    for (const obs of obstacles) {
        moveObstacle(obs, obstaclesVelocity);
    }
}

module.exports = {
    createObstacle,
    drawObstacle,
    drawObstacles,
    moveObstacle,
    moveObstacles,
}