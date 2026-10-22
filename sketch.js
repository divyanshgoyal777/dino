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

  const groundY = world.height - 60;

  world.ground = {
    start: {
      x: 0,
      y: groundY,
    },
    end: {
      x: world.width,
      y: groundY,
    }
  };

  const dinoY = world.ground.start.y - 48;

  world.dino = {
    x: 200,
    y: dinoY,
    width: 32,
    height: 48,
  }


  world.obstacle1 = {
    x: 400,
    width: 32,
    height: 48,
  }

  world.obstacle1.y = world.ground.start.y - world.obstacle1.height;

  world.obstacle2 = {
    x: 600,
    width: 16,
    height: 32,
  }

  world.obstacle2.y = world.ground.start.y - world.obstacle2.height;

  world.obstacle3 = {
    x: 700,
    width: 48,
    height: 64,
  }

  world.obstacle3.y = world.ground.start.y - world.obstacle3.height;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Dino");
  r.SetTargetFPS(60);

  return world;
}

function update() { }

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  g.drawGround(world.ground);
  d.drawDino(world.dino);
  o.drawObstacle(world.obstacle1);
  o.drawObstacle(world.obstacle2);
  o.drawObstacle(world.obstacle3);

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
