const r = require("raylib");
const { createGame } = require("./createGame");

const handleRestart = (world, key) => {
  if (!world.isGameOver || key !== r.KEY_R) return false;

  Object.assign(world, createGame());

  return true;
};

module.exports = { handleRestart };
