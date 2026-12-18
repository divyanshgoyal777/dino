const { isCollision } = require("../utils/geometry");

const handleGameOver = (game) => {
  if (game.isGameOver) return true;

  if (isCollision(game.dino, game.obstacles)) {
    game.isGameOver = true;
    game.state.CURRENT = game.state.GAMEOVER;

    return true;
  }

  return false;
};

module.exports = { handleGameOver };
