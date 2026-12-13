const { drawGround } = require("../entities/ground");
const { drawDino } = require("../entities/dino");
const { drawObstacles } = require("../entities/obstacle");
const { drawLogs } = require("./drawLogs");
const { drawGameOver } = require("./drawGameOver");

const drawGame = (world) => {
  const { isGameOver, gravity, ground, dino, obstacles, screen } = world;

  drawObstacles(obstacles);
  drawGround(ground);
  drawDino(dino);

  drawLogs(dino, obstacles, gravity);

  if (isGameOver) drawGameOver(screen);
};

module.exports = { drawGame };
