const r = require("raylib");
const g = require("./ground");
const d = require("./dino")

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const world = {
    width: 1024,
    height: 256,
  }
  const groundY = world.height - 100;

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
