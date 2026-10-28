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

function resetObstacleX(obstacle, screenWidth) {
    if (obstacle.x + obstacle.width <= 0) obstacle.x = screenWidth;
}

function moveObstacle(obstacle, obstaclesVelocity, screenWidth, dt) {
    resetObstacleX(obstacle, screenWidth);
    obstacle.x -= obstaclesVelocity * dt;
}

function updateObstacles(obstacles, obstaclesVelocity, screenWidth, dt) {
    for (const obs of obstacles) {
        moveObstacle(obs, obstaclesVelocity, screenWidth, dt);
    }
}

module.exports = {
    createObstacle,
    drawObstacles,
    updateObstacles,
}