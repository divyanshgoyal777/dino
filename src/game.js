const r = require("raylib");
const { ground } = require("./entities/ground");
const { dino } = require("./entities/dino");
const { obstacle } = require("./entities/obstacle");
const { drawLogs } = require("./drawing/drawLogs");
const { drawGameOver } = require("./drawing/drawGameOver");

const d = dino();
const g = ground();
const o = obstacle();

const createGameState = () => ({
  RUNNING: "running",
  GAMEOVER: "game_over",
  CURRENT: "running",
});

const game = function () {
  return {
    create: function () {
      const screen = { width: 1000, height: 500, title: "Dino", fps: 60 };
      const gravity = { x: 0, y: 2160 };
      const ground = g.create(0, screen.height, screen.width, 6, r.BLACK);
      const dino = d.create(
        200,
        32,
        48,
        ground.start.y,
        ground.groundOffset,
        -760,
        false,
        r.DARKGREEN,
      );
      const obstacles = o.create(
        5,
        screen.width,
        ground.start.y,
        ground.groundOffset,
        300,
        16,
        r.RED,
      );
      const state = createGameState();

      return {
        screen,
        gravity,
        ground,
        dino,
        obstacles,
        state,
        isGameOver: false,
      };
    },

    draw: function (world) {
      const { isGameOver, gravity, ground, dino, obstacles, screen } = world;

      o.draw(obstacles);
      g.draw(ground);
      d.draw(dino);

      drawLogs(dino, obstacles, gravity);

      if (isGameOver) drawGameOver(screen);
    },

    update: function (world, key, dt) {
      const { dino, obstacles, gravity, ground } = world;

      g.update(ground);
      d.updateJump(dino, gravity, dt);
      o.update(obstacles, ground, dt);

      d.handleJump(dino, key);
    },
  };
};

module.exports = { game };
