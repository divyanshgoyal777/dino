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

  const obstacleY = world.ground.start.y - 32;

  world.obstacle = {
    x: 600,
    y: obstacleY,
    width: 16,
    height: 32,
  }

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
  o.drawObstacle(world.obstacle)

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
