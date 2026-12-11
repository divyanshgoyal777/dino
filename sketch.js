const r = require("raylib");
const g = require("./ground");
const d = require("./dino");
const o = require("./obstacle");
const geometry = require("./geometry");

const running = () => {
  return !r.WindowShouldClose();
};

const setup = () => {
  const WIDTH = 1000;
  const HEIGHT = 500;
  const FPS = 60;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "Dino");
  r.SetTargetFPS(FPS);

  const gravity = { x: 0, y: 2160 };

  const ground = g.createGround(0, HEIGHT, WIDTH, 6, r.BLACK);
  const dino = d.createDino(
    200,
    32,
    48,
    ground.start.y,
    ground.groundOffset,
    -760,
    false,
    r.DARKGREEN,
  );
  const obstacles = o.createObstacles(
    5,
    WIDTH,
    ground.start.y,
    ground.groundOffset,
    300,
    16,
    r.RED,
  );

  return { WIDTH, HEIGHT, gravity, ground, dino, obstacles, isGameOver: false };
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

  if (d.isJumpKeyPressed(key)) {
    d.startJump(dino);
  }

  d.updateDinoJump(dino, gravity, dt);
  o.updateObstacles(obstacles, ground, dt);
};

const drawLogs = (dino, obstacles, gravity) => {
  r.DrawText(`Dino: (${dino.x}, ${dino.y.toFixed(2)})`, 10, 420, 16, r.BLACK);
  r.DrawText(
    `Obstacle 1: (${obstacles[0].x.toFixed(2)}, ${obstacles[0].y.toFixed(2)})`,
    200,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Obstacle 2: (${obstacles[1].x.toFixed(2)}, ${obstacles[1].y.toFixed(2)})`,
    450,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Obstacle 3: (${obstacles[2].x.toFixed(2)}, ${obstacles[2].y.toFixed(2)})`,
    700,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Velocity: ${dino.currentVelocity.y.toFixed(2)}`,
    10,
    450,
    16,
    r.BLACK,
  );
  r.DrawText(`Gravity: (${gravity.x}, ${gravity.y})`, 200, 450, 16, r.BLACK);
  r.DrawText(`dt: ${r.GetFrameTime()}`, 400, 450, 16, r.BLACK);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const { isGameOver, gravity, ground, dino, obstacles } = world;

  g.drawGround(ground);
  o.drawObstacles(obstacles);
  d.drawDino(dino);

  drawLogs(dino, obstacles, gravity);

  if (isGameOver) {
    r.DrawText("GAME OVER!", 300, 200, 60, r.RED);
  }

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
