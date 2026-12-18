const { handleDinoJump, updateDinoJump } = require("../entities/dino");
const { updateGround } = require("../entities/ground");
const { updateObstacles } = require("../entities/obstacle.js");

const updateGame = (game, key, dt) => {
  const { dino, obstacles, gravity, ground } = game;

  updateGround(ground);
  updateDinoJump(dino, gravity, dt);
  updateObstacles(obstacles, ground, dt);

  handleDinoJump(dino, key);
};

module.exports = { updateGame };
