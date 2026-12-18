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

const update = (game) => {
  const key = r.GetKeyPressed();
  const dt = r.GetFrameTime();

  if (handleRestart(game, key)) return;

  switch (game.state.CURRENT) {
    case game.state.RUNNING:
      updateGame(game, key, dt);
      handleGameOver(game);
      break;
    case game.state.GAMEOVER:
      break;
  }
};

const draw = (game) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGame(game);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };
