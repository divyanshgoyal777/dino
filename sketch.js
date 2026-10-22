const r = require("raylib");

function running() {
  return !r.WindowShouldClose();
}

function setup() {
  const world = {
    height: 1000,
    width: 1000,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(world.width, world.height, "Dino");
  r.SetTargetFPS(60);

  return world;
}

function update() { }

function draw(world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  r.DrawRectangle(10, 10, 100, 100, r.BLACK);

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
