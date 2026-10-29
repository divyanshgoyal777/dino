const r = require("raylib");

function createObstacle(x, width, height, groundY, groundOffset, color) {
    const y = groundY - height - groundOffset;

    return { x, y: y, width, height, color };
}

function createObstacles(n, screenWidth, groundY, groundOffset, color) {
    const obstacles = [];
    let nextX = screenWidth + 100;

    for (let i = 0; i < n; i++) {
        const width = 20 + Math.random() * 25;
        const height = 32 + Math.random() * 28;

        obstacles.push(createObstacle(nextX, width, height, groundY, groundOffset, color));

        nextX += width + 180 + Math.random() * 170;
    }

    return obstacles;
}

function drawObstacle(obstacle, color) {
    r.DrawRectangleRec(obstacle, color);
}

function drawObstacles(obstacles) {
    for (const obs of obstacles) {
        drawObstacle(obs, obs.color);
    }
}

function moveObstacle(obstacle, obstaclesVelocity, dt) {
    obstacle.x -= obstaclesVelocity * dt;
}

function updateObstacles(obstacles, obstaclesVelocity, dt) {
    for (const obs of obstacles) {
        moveObstacle(obs, obstaclesVelocity, dt);
    }
}

function recycleObstacles(obstacles, ground) {
    for (const obstacle of obstacles) {
        if (obstacle.x + obstacle.width < 0) {
            let rightmostX = 0;

            for (const other of obstacles) {
                rightmostX = Math.max(rightmostX, other.x + other.width);
            }

            const gap = 180 + Math.random() * 170;
            const width = 20 + Math.random() * 25;
            const height = 32 + Math.random() * 28;

            obstacle.x = rightmostX + gap;
            obstacle.width = width;
            obstacle.height = height;
            obstacle.y = ground.start.y - height - ground.groundOffset;
        }
    }
}

module.exports = {
    createObstacle,
    createObstacles,
    drawObstacles,
    updateObstacles,
    recycleObstacles,
};
