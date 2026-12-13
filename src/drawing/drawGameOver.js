const r = require("raylib");

const drawGameOver = (screen) => {
  const centerX = screen.width / 2;
  const centerY = screen.height / 2;

  r.DrawRectangle(0, 0, screen.width, screen.height, {
    r: 0,
    g: 0,
    b: 0,
    a: 100,
  });

  const panelWidth = 440;
  const panelHeight = 190;
  const panelX = centerX - panelWidth / 2;
  const panelY = centerY - panelHeight / 2;

  r.DrawRectangle(panelX, panelY, panelWidth, panelHeight, r.WHITE);
  r.DrawRectangleLines(panelX, panelY, panelWidth, panelHeight, r.BLACK);

  const title = "GAME OVER!";
  const titleSize = 48;

  r.DrawText(
    title,
    centerX - r.MeasureText(title, titleSize) / 2,
    panelY + 25,
    titleSize,
    r.RED,
  );

  const restart = "PRESS R TO RESTART";
  const restartSize = 22;

  r.DrawText(
    restart,
    centerX - r.MeasureText(restart, restartSize) / 2,
    panelY + 120,
    restartSize,
    r.DARKGRAY,
  );
};

module.exports = { drawGameOver };
