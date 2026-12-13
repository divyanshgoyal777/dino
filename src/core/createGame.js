const r = require("raylib");
const { createGround } = require("../entities/ground");
const { createDino } = require("../entities/dino");
const { createObstacles } = require("../entities/obstacle");

const createGameState = () => ({
  RUNNING: "running",
  GAMEOVER: "game_over",
  CURRENT: "running",
});

const createGame = () => {
  const screen = { width: 1000, height: 500, title: "Dino", fps: 60 };
  const gravity = { x: 0, y: 2160 };
  const ground = createGround(0, screen.height, screen.width, 6, r.BLACK);
  const dino = createDino(
    200,
    32,
    48,
    ground.start.y,
    ground.groundOffset,
    -760,
    false,
    r.DARKGREEN,
  );
  const obstacles = createObstacles(
    5,
    screen.width,
    ground.start.y,
    ground.groundOffset,
    300,
    16,
    r.RED,
  );
  const state = createGameState();

  return { screen, gravity, ground, dino, obstacles, state, isGameOver: false };
};

module.exports = { createGame };
