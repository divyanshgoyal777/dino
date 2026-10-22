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
    }
  };

  world.dino = {
    x: 200,
    y: world.ground.start.y - 48,
    width: 32,
    height: 48,
    prevPos: world.ground.start.y - 48,
    maxJump: world.ground.start.y - 100,
    velocity: 3,
    isJump: false,
    jumpingUp: true,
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

  world.obstacles.obs1.y = world.ground.start.y - world.obstacles.obs1.height;
  world.obstacles.obs2.y = world.ground.start.y - world.obstacles.obs2.height;
  world.obstacles.obs3.y = world.ground.start.y - world.obstacles.obs3.height;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Dino");
  r.SetTargetFPS(60);

  return world;
}

function update(world) {
  if (r.IsKeyPressed(r.KEY_SPACE) && !world.dino.isJump) {
    world.dino.isJump = true;
  }
  if (world.dino.isJump) {
    d.jumpDino(world.dino);
  }
}

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  g.drawGround(world.ground);
  d.drawDino(world.dino);
  o.drawObstacle(world.obstacles.obs1);
  o.drawObstacle(world.obstacles.obs2);
  o.drawObstacle(world.obstacles.obs3);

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
