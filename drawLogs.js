const r = require("raylib");

const drawLogs = (dino, obstacles, gravity) => {
  r.DrawText(`Dino: (${dino.x}, ${dino.y.toFixed(2)})`, 10, 420, 16, r.BLACK);
  r.DrawText(
    `Obstacle 1: (${obstacles[0].x.toFixed(2)}, ${obstacles[0].y.toFixed(2)})`,
    200,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Obstacle 2: (${obstacles[1].x.toFixed(2)}, ${obstacles[1].y.toFixed(2)})`,
    450,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Obstacle 3: (${obstacles[2].x.toFixed(2)}, ${obstacles[2].y.toFixed(2)})`,
    700,
    420,
    16,
    r.BLACK,
  );
  r.DrawText(
    `Velocity: ${dino.currentVelocity.y.toFixed(2)}`,
    10,
    450,
    16,
    r.BLACK,
  );
  r.DrawText(`Gravity: (${gravity.x}, ${gravity.y})`, 200, 450, 16, r.BLACK);
  r.DrawText(`dt: ${r.GetFrameTime()}`, 400, 450, 16, r.BLACK);
};

module.exports = { drawLogs };
