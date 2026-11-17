const r = require("raylib");

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

function createObstacle(x, width, height, groundY, groundOffset, velocity, pixelGrid, color) {
    const obstacleY = groundY - height - groundOffset;

    return { x, y: obstacleY, width, height, velocity: { x: velocity, y: 0 }, pixelGrid, color };
}

function createObstacles(n, screenWidth, groundY, groundOffset, velocity, pixelGrid, color) {
    const obstacles = [];
    let nextX = screenWidth + 100;

    for (let i = 0; i < n; i++) {
        const width = getRandom(1, 4) * pixelGrid;
        const height = getRandom(1, 4) * pixelGrid;
        const gap = getRandom(180, 350);

        obstacles.push(createObstacle(nextX, width, height, groundY, groundOffset, velocity, pixelGrid, color));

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
    obstacle.x -= obstacle.velocity.x * dt;
}

function updateObstacles(obstacles, ground, dt) {
    for (const obstacle of obstacles) {
        moveObstacle(obstacle, dt);
    }

    recycleObstacles(obstacles, ground);
}

function recycleObstacles(obstacles, ground) {
    for (const obstacle of obstacles) {
        if (obstacle.x + obstacle.width < 0) {
            obstacles.shift();

            const gap = getRandom(180, 350);
            const width = getRandom(1, 4) * obstacle.pixelGrid;
            const height = getRandom(1, 4) * obstacle.pixelGrid;
            const lastObstacle = obstacles[obstacles.length - 1];

            obstacles.push(createObstacle(lastObstacle.x + gap, width, height, ground.start.y, ground.groundOffset, 300, 16, r.RED));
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
