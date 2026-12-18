const r = require("raylib");
const { ground } = require("../entities/ground");
const { dino } = require("../entities/dino");
const { createObstacleFactory } = require("../entities/obstacle");

const dinosaur = dino();
const surface = ground();
const obstacleFactory = createObstacleFactory();

const createGameState = () => ({
  RUNNING: "running",
  GAMEOVER: "game_over",
  CURRENT: "running",
});

const createGame = () => {
  const screen = { width: 1000, height: 500, title: "Dino", fps: 60 };
  const gravity = { x: 0, y: 2160 };
  const ground = surface.createGround(
    0,
    screen.height,
    screen.width,
    6,
    r.BLACK,
  );
  const dino = dinosaur.createDino(
    200,
    32,
    48,
    ground.start.y,
    ground.groundOffset,
    -760,
    false,
    r.DARKGREEN,
  );
  const obstacles = obstacleFactory.createObstacles(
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
