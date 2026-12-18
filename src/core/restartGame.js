const r = require("raylib");
const { createGame } = require("./createGame");

const handleRestart = (game, key) => {
  if (!game.isGameOver || key !== r.KEY_R) return false;

  Object.assign(game, createGame());

  return true;
};

module.exports = { handleRestart };
