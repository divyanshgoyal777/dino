const { ground } = require("../entities/ground");
const { dino } = require("../entities/dino");
const { createObstacleFactory } = require("../entities/obstacle");
const { drawLogs } = require("./drawLogs");
const { drawGameOver } = require("./drawGameOver");

const dinosaur = dino();
const surface = ground();
const obstacleFactory = createObstacleFactory();

const drawGame = (world) => {
  const { isGameOver, gravity, ground, dino, obstacles, screen } = world;

  obstacleFactory.drawObstacles(obstacles);
  surface.drawGround(ground);
  dinosaur.drawDino(dino);

  drawLogs(dino, obstacles, gravity);

  if (isGameOver) drawGameOver(screen);
};

module.exports = { drawGame };
