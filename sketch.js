const r = require("raylib");
const g = require("./ground");
const d = require("./dino")
const o = require("./obstacle")

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const world = { width: 1024, height: 256 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Dino");
  r.SetTargetFPS(60);

  const groundY = world.height - world.height / 5;

  const ground = g.createGround(0, groundY, world.width, groundY, 6, r.BLACK);
  const groundOffset = 0.4 * ground.thickness;

  const dino = d.createDino(200, ground.start.y - 48 - groundOffset, 32, 48, r.DARKGREEN);

  dino.prevPos = ground.start.y - dino.height - groundOffset;
  dino.initialVelocity = -5;
  dino.currentVelocity = -5;
  dino.gravity = 9.8;
  dino.isJump = false;

  const obs1 = o.createObstacle(400, 32, 48, r.RED);
  const obs2 = o.createObstacle(600, 16, 32, r.RED);
  const obs3 = o.createObstacle(700, 48, 64, r.RED);

  obs1.y = ground.start.y - obs1.height - groundOffset;
  obs2.y = ground.start.y - obs2.height - groundOffset;
  obs3.y = ground.start.y - obs3.height - groundOffset;

  const obstacles = { obs1, obs2, obs3 };

  return { ground, dino, obstacles };
}

function update(ground, dino, obstacles) {
  const key = r.GetKeyPressed();

  if (d.isJumpKeyPressed(key)) {
    d.startJump(dino);
  }

  d.updateDinoJump(dino);
}

function draw(ground, dino, obstacles) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  g.drawGround(ground);
  d.drawDino(dino);
  o.drawObstacle(obstacles.obs1);
  o.drawObstacle(obstacles.obs2);
  o.drawObstacle(obstacles.obs3);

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
