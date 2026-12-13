const { isCollision } = require("../utils/geometry");

const handleGameOver = (world) => {
  if (world.isGameOver) return true;

  if (isCollision(world.dino, world.obstacles)) {
    world.isGameOver = true;
    world.state.CURRENT = world.state.GAMEOVER;

    return true;
  }

  return false;
};

module.exports = { handleGameOver };
