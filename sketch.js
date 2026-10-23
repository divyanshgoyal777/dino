const r = require("raylib");
const g = require("./ground");
const d = require("./dino")
const o = require("./obstacle")

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const world = {
    width: 1024,
    height: 256,
  }

  world.ground = {
    start: {
      x: 0,
      y: 200,
    },
    end: {
      x: world.width,
      y: 200,
    },
    thickness: 6,
  };

  const groundOffset = 0.5 * world.ground.thickness;

  world.dino = {
    x: 200,
    y: world.ground.start.y - 48 - groundOffset,
    width: 32,
    height: 48,
    prevPos: world.ground.start.y - 48 - groundOffset,
    maxJump: world.ground.start.y - 120 - groundOffset,
    velocity: 3,
    isJump: false,
  };

  world.obstacles = {
    obs1: {
      x: 400,
      width: 32,
      height: 48,
    },
    obs2: {
      x: 600,
      width: 16,
      height: 32,
    },
    obs3: {
      x: 700,
      width: 48,
      height: 64,
    }
  }

  world.obstacles.obs1.y = world.ground.start.y - world.obstacles.obs1.height - groundOffset;
  world.obstacles.obs2.y = world.ground.start.y - world.obstacles.obs2.height - groundOffset;
  world.obstacles.obs3.y = world.ground.start.y - world.obstacles.obs3.height - groundOffset;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Dino");
  r.SetTargetFPS(60);

  return world;
}

function update(ground, dino, obstacles) {
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    dino.isJump = true;
  }
  d.jumpDino(dino);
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
