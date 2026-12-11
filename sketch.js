const r = require("raylib");
const { createGround, drawGround } = require("./ground");
const {
  createDino,
  drawDino,
  startJump,
  isJumpKeyPressed,
  updateDinoJump,
} = require("./dino");
const {
  createObstacles,
  drawObstacles,
  updateObstacles,
} = require("./obstacle");
const geometry = require("./geometry");
const { drawLogs } = require("./drawLogs");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = {
    width: 1000,
    height: 500,
    title: "Dino",
    fps: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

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

  return { screen, gravity, ground, dino, obstacles, isGameOver: false };
};

const update = (world) => {
  const { dino, obstacles, gravity, ground } = world;
  const key = r.GetKeyPressed();
  const dt = r.GetFrameTime();

  if (world.isGameOver) return;

  if (geometry.isCollision(dino, obstacles)) {
    world.isGameOver = true;
    return;
  }

  if (isJumpKeyPressed(key)) {
    startJump(dino);
  }

  updateDinoJump(dino, gravity, dt);
  updateObstacles(obstacles, ground, dt);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const { isGameOver, gravity, ground, dino, obstacles } = world;

  drawGround(ground);
  drawObstacles(obstacles);
  drawDino(dino);

  drawLogs(dino, obstacles, gravity);

  if (isGameOver) {
    r.DrawText("GAME OVER!", 300, 200, 60, r.RED);
  }

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
