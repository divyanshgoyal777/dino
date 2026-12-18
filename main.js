const game = require("./src/game");

const loop = (dinoGame) => {
  while (game.running()) {
    game.update(dinoGame);
    game.draw(dinoGame);
  }
};

const main = () => {
  const dinoGame = game.setup();
  loop(dinoGame);
  game.teardown();
};

main();
