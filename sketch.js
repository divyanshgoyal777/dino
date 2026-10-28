const r = require("raylib");
const g = require("./ground");
const d = require("./dino")
const o = require("./obstacle")
const geometry = require("./geometry")

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const width = 1524;
  const height = 500;
  const fps = 60;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, "Dino");
  r.SetTargetFPS(fps);

  const gravity = 2160;
  const groundY = height * 0.8;

  const ground = g.createGround(0, groundY, width, groundY, 6, r.BLACK);

  const groundOffset = ground.thickness * 0.4;
  const dinoHeight = 48;
  const dinoY = groundY - dinoHeight - groundOffset;

  const dino = d.createDino(200, dinoY, 32, dinoHeight, r.DARKGREEN);

  dino.initialY = dinoY;
  dino.initialVelocity = 660;
  dino.currentVelocity = dino.initialVelocity;
  dino.isJump = false;

  const obstacles = [
    o.createObstacle(450, 32, 48, r.RED),
    o.createObstacle(650, 32, 48, r.RED),
    o.createObstacle(900, 32, 48, r.RED),
    o.createObstacle(1200, 32, 48, r.RED),
    o.createObstacle(1400, 32, 48, r.RED),
    o.createObstacle(1600, 32, 48, r.RED),
  ];

  for (const obstacle of obstacles) {
    obstacle.y = groundY - obstacle.height - groundOffset;
  }

  return {
    width,
    height,
    gravity,
    ground,
    dino,
    obstacles,
    obstaclesVelocity: 300,
    isGameOver: false,
  };
}

function update(world) {
  if (world.isGameOver) return;

  if (geometry.isCollision(world.dino, world.obstacles)) {
    world.isGameOver = true;
    return;
  }

  const key = r.GetKeyPressed();

  if (d.isJumpKeyPressed(key)) {
    d.startJump(world.dino);
  }

  const dt = r.GetFrameTime();
  d.updateDinoJump(world.dino, world.gravity, dt);
  o.updateObstacles(world.obstacles, world.obstaclesVelocity, world.width, dt);
}

function drawLogs(dino, obstacles, gravity) {
  r.DrawText(`Dino: (${dino.x}, ${dino.y.toFixed(2)})`, 10, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 1: (${obstacles[0].x.toFixed(2)}, ${obstacles[0].y})`, 200, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 2: (${obstacles[1].x.toFixed(2)}, ${obstacles[1].y})`, 450, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 3: (${obstacles[2].x.toFixed(2)}, ${obstacles[2].y})`, 700, 420, 16, r.BLACK);
  r.DrawText(`Velocity: ${dino.currentVelocity.toFixed(2)}`, 10, 450, 16, r.BLACK);
  r.DrawText(`Gravity: ${gravity}`, 200, 450, 16, r.BLACK);
  r.DrawText(`dt: ${r.GetFrameTime()}`, 400, 450, 16, r.BLACK);
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  if (world.isGameOver) {
    r.DrawText("GAME OVER!", 300, 200, 60, r.RED)
  }

  g.drawGround(world.ground);
  d.drawDino(world.dino);
  o.drawObstacles(world.obstacles);

  drawLogs(world.dino, world.obstacles, world.gravity);

  r.EndDrawing();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};