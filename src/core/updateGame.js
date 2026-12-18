const { dino } = require("../entities/dino");
const { ground } = require("../entities/ground");
const { createObstacleFactory } = require("../entities/obstacle.js");

const dinosaur = dino();
const surface = ground();
const obstacleFactory = createObstacleFactory();

const updateGame = (world, key, dt) => {
  const { dino, obstacles, gravity, ground } = world;

  surface.updateGround(ground);
  dinosaur.updateDinoJump(dino, gravity, dt);
  obstacleFactory.updateObstacles(obstacles, ground, dt);

  dinosaur.handleDinoJump(dino, key);
};

module.exports = { updateGame };
