const r = require("raylib");

const createObstacleFactory = function () {
  const getRandom = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  const getCactusSize = (pixelGrid) => ({
    width: getRandom(2, 3) * pixelGrid,
    height: getRandom(3, 5) * pixelGrid,
  });

  const createObstacle = (
    x,
    width,
    height,
    groundY,
    groundOffset,
    velocity,
    pixelGrid,
    color,
  ) => {
    const obstacleY = groundY - height - groundOffset;

    return {
      x,
      y: obstacleY,
      width,
      height,
      velocity: { x: velocity, y: 0 },
      pixelGrid,
      color,
    };
  };

  const drawObstacle = (obstacle, color) => {
    const { x, y, width, height } = obstacle;
    const pixel = obstacle.pixelGrid / 4;
    const bodyWidth = Math.max(pixel * 2, width * 0.4);
    const bodyX = x + (width - bodyWidth) / 2;

    r.DrawRectangle(bodyX, y, bodyWidth, height, color);

    if (height > pixel * 5) {
      r.DrawRectangle(x, y + height * 0.4, bodyX - x + pixel, pixel, color);
      r.DrawRectangle(x, y + height * 0.2, pixel, height * 0.2, color);
    }

    if (height > pixel * 7) {
      r.DrawRectangle(
        bodyX + bodyWidth - pixel,
        y + height * 0.6,
        width - (bodyX - x) - bodyWidth + pixel,
        pixel,
        color,
      );

      r.DrawRectangle(
        x + width - pixel,
        y + height * 0.4,
        pixel,
        height * 0.2,
        color,
      );
    }
  };

  const moveObstacle = (obstacle, dt) =>
    (obstacle.x -= obstacle.velocity.x * dt);

  const recycleObstacles = (obstacles, ground) => {
    while (obstacles.length > 0 && obstacles[0].x + obstacles[0].width < 0) {
      const obstacle = obstacles.shift();

      const gap = getRandom(280, 450);
      const { width, height } = getCactusSize(obstacle.pixelGrid);
      const lastObstacle = obstacles[obstacles.length - 1];

      obstacles.push(
        createObstacle(
          lastObstacle.x + lastObstacle.width + gap,
          width,
          height,
          ground.start.y,
          ground.groundOffset,
          obstacle.velocity.x,
          obstacle.pixelGrid,
          obstacle.color,
        ),
      );
    }
  };

  return {
    createObstacles: function (
      n,
      screenWidth,
      groundY,
      groundOffset,
      velocity,
      pixelGrid,
      color,
    ) {
      const obstacles = [];
      let nextX = screenWidth + 100;

      for (let i = 0; i < n; i++) {
        const { width, height } = getCactusSize(pixelGrid);
        const gap = getRandom(280, 450);

        obstacles.push(
          createObstacle(
            nextX,
            width,
            height,
            groundY,
            groundOffset,
            velocity,
            pixelGrid,
            color,
          ),
        );

        nextX += width + gap;
      }

      return obstacles;
    },

    drawObstacles: function (obstacles) {
      for (const obstacle of obstacles) {
        drawObstacle(obstacle, obstacle.color);
      }
    },

    updateObstacles: function (obstacles, ground, dt) {
      for (const obstacle of obstacles) {
        moveObstacle(obstacle, dt);
      }

      recycleObstacles(obstacles, ground);
    },
  };
};

module.exports = {
  createObstacleFactory,
};
