const { handleDinoJump, updateDinoJump } = require("../entities/dino");
const { updateGround } = require("../entities/ground");
const { updateObstacles } = require("../entities/obstacle.js");

const updateGame = (world, key, dt) => {
  const { dino, obstacles, gravity, ground } = world;

  updateGround(ground);
  updateDinoJump(dino, gravity, dt);
  updateObstacles(obstacles, ground, dt);

  handleDinoJump(dino, key);
};

module.exports = { updateGame };
