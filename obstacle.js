const r = require("raylib");

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

function createObstacle(x, width, height, groundY, groundOffset, velocity, color) {
    const obstacleY = groundY - height - groundOffset;

    return { x, y: obstacleY, width, height, velocity, color };
}

function createObstacles(n, screenWidth, groundY, groundOffset, velocity, color) {
    const obstacles = [];
    const pixelGrid = 16;
    let nextX = screenWidth + 100;

    for (let i = 0; i < n; i++) {
        const width = getRandom(1, 4) * pixelGrid;
        const height = getRandom(1, 4) * pixelGrid;

        obstacles.push(createObstacle(nextX, width, height, groundY, groundOffset, velocity, color));

        const gap = getRandom(180, 350);
        nextX += width + gap;
    }

    return obstacles;
}

function drawObstacle(obstacle, color) {
    r.DrawRectangleRec(obstacle, color);
}

function drawObstacles(obstacles) {
    for (const obstacle of obstacles) {
        drawObstacle(obstacle, obstacle.color);
    }
}

function moveObstacle(obstacle, dt) {
    obstacle.x -= obstacle.velocity * dt;
}

function updateObstacles(obstacles, dt) {
    for (const obstacle of obstacles) {
        moveObstacle(obstacle, dt);
    }
}

function recycleObstacles(obstacles, ground) {
    const pixelGrid = 16;

    for (const obstacle of obstacles) {
        if (obstacle.x + obstacle.width < 0) {
            let rightmostX = 0;

            for (const other of obstacles) {
                rightmostX = Math.max(rightmostX, other.x + other.width);
            }

            const gap = getRandom(180, 350);
            const width = getRandom(1, 4) * pixelGrid;
            const height = getRandom(1, 4) * pixelGrid;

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
