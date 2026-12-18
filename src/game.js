const r = require("raylib");
const { createGame } = require("./core/createGame");
const { drawGame } = require("./drawing/drawGame");
const { updateGame } = require("./core/updateGame");
const { handleGameOver } = require("./core/gameOver");
const { handleRestart } = require("./core/restartGame");

const running = () => !r.WindowShouldClose();

const initializeScreen = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const setup = () => {
  const game = createGame();
  initializeScreen(game.screen);

  return game;
};

const update = (world) => {
  const key = r.GetKeyPressed();
  const dt = r.GetFrameTime();

  if (handleRestart(world, key)) return;

  switch (world.state.CURRENT) {
    case world.state.RUNNING:
      updateGame(world, key, dt);
      handleGameOver(world);
      break;
    case world.state.GAMEOVER:
      break;
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGame(world);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };
