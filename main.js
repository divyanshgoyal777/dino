const r = require("raylib");
const { game } = require("./src/game");
const { isCollision } = require("./src/utils/geometry");

const g = game();

const initializeScreen = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const teardown = () => r.CloseWindow();

const handleGameOver = (game) => {
  if (game.isGameOver) return true;

  if (isCollision(game.dino, game.obstacles)) {
    game.isGameOver = true;
    game.state.CURRENT = game.state.GAMEOVER;

    return true;
  }

  return false;
};

const handleRestart = (game, key) => {
  if (!game.isGameOver || key !== r.KEY_R) return false;

  Object.assign(game, g.create());

  return true;
};

const update = (world) => {
  const key = r.GetKeyPressed();
  const dt = r.GetFrameTime();

  if (handleRestart(world, key)) return;

  switch (world.state.CURRENT) {
    case world.state.RUNNING:
      g.update(world, key, dt);
      handleGameOver(world);
      break;

    case world.state.GAMEOVER:
      break;
  }
};

const main = () => {
  const world = g.create();

  initializeScreen(world.screen);

  while (!r.WindowShouldClose()) {
    update(world);

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    g.draw(world);

    r.EndDrawing();
  }

  teardown();
};

main();
