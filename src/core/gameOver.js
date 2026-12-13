const { isCollision } = require("../utils/geometry");

const handleGameOver = (world) => {
  if (world.isGameOver) return true;

  if (isCollision(world.dino, world.obstacles)) {
    world.isGameOver = true;
    return true;
  }

  return false;
};

module.exports = { handleGameOver };
