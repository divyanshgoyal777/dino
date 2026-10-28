const r = require("raylib");

function createObstacle(x, width, height, groundY, groundOffset, color) {
    const y = groundY - height - groundOffset;

    return { x, y: y, width, height, color };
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
    obstacle.x = screenWidth;
}

function moveObstacle(obstacle, obstaclesVelocity, screenWidth, dt) {
    if (obstacle.x + obstacle.width <= 0) resetObstacleX(obstacle, screenWidth);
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