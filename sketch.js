const r = require("raylib");
const g = require("./ground");
const d = require("./dino")
const o = require("./obstacle")

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const world = { width: 1024, height: 500, title: "Dino", fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, world.title);
  r.SetTargetFPS(world.fps);

  // const gravity = 0.7 * world.fps * world.fps;
  const gravity = 2160;

  const groundHeightDivisor = 5;
  const groundY = world.height - world.height / groundHeightDivisor;

  const ground = g.createGround(0, groundY, world.width, groundY, 6, r.BLACK);

  const groundOffsetRatio = 0.4;
  const groundOffset = groundOffsetRatio * ground.thickness;
  const dinoHeight = 48
  const dinoY = ground.start.y - dinoHeight - groundOffset;

  const dino = d.createDino(200, dinoY, 32, 48, r.DARKGREEN);

  dino.prevPos = dinoY;
  // dino.initialVelocity = 12 * world.fps;
  dino.initialVelocity = 660;
  dino.currentVelocity = dino.initialVelocity;
  dino.isJump = false;
  // dino.totalJumpTime = 0;

  const obs1 = o.createObstacle(400, 32, 48, r.RED);
  const obs2 = o.createObstacle(600, 16, 32, r.RED);
  const obs3 = o.createObstacle(700, 48, 64, r.RED);

  obs1.y = ground.start.y - obs1.height - groundOffset;
  obs2.y = ground.start.y - obs2.height - groundOffset;
  obs3.y = ground.start.y - obs3.height - groundOffset;

  const obstaclesVelocity = 5 * world.fps;

  const obstacles = [obs1, obs2, obs3];

  return { gravity, ground, dino, obstacles, obstaclesVelocity };
}

function update(gravity, dino, obstacles, obstaclesVelocity) {
  const key = r.GetKeyPressed();

  if (d.isJumpKeyPressed(key)) {
    d.startJump(dino);
  }

  d.updateDinoJump(dino, gravity);
  o.updateObstacles(obstacles, obstaclesVelocity);
}

function drawLogs(world) {
  const obs = world.obstacles;

  r.DrawText(`Dino: (${world.dino.x}, ${world.dino.y.toFixed(2)})`, 10, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 1: (${obs[0].x.toFixed(2)}, ${obs[0].y})`, 200, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 2: (${obs[1].x.toFixed(2)}, ${obs[1].y})`, 450, 420, 16, r.BLACK);
  r.DrawText(`Obstacle 3: (${obs[2].x.toFixed(2)}, ${obs[2].y})`, 700, 420, 16, r.BLACK);
  r.DrawText(`Velocity: ${world.dino.currentVelocity.toFixed(2)}`, 10, 450, 16, r.BLACK);
  r.DrawText(`Gravity: ${world.gravity}`, 200, 450, 16, r.BLACK);
  r.DrawText(`dt: ${r.GetFrameTime()}`, 400, 450, 16, r.BLACK);
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  g.drawGround(world.ground);
  d.drawDino(world.dino);
  o.drawObstacles(world.obstacles)
  drawLogs(world);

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
