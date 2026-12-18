const r = require("raylib");

const ground = function () {
  return {
    createGround: function (startX, screenHeight, endX, thickness, color) {
      const groundY = screenHeight * 0.8;

      return {
        start: {
          x: startX,
          y: groundY,
        },
        end: {
          x: endX,
          y: groundY,
        },
        thickness,
        color,
        groundOffset: thickness * 0.1,
        scrollOffset: 0,
        speed: 5,
        bumps: [],
        nextBumpX: startX,
      };
    },

    updateGround: function (ground) {
      ground.scrollOffset += ground.speed;

      ground.bumps.forEach((bump) => {
        bump.x -= ground.speed;
      });

      ground.bumps = ground.bumps.filter(
        (bump) => bump.x > ground.start.x - 10,
      );

      while (ground.nextBumpX < ground.end.x + 30) {
        const height = Math.random() < 0.35 ? Math.random() * 5 : 0;

        ground.bumps.push({
          x: ground.nextBumpX,
          y: ground.start.y + height,
        });

        ground.nextBumpX += 8 + Math.random() * 12;
      }

      ground.nextBumpX -= ground.speed;
    },

    drawGround: function (ground) {
      const points = [
        { x: ground.start.x, y: ground.start.y },
        ...ground.bumps,
        { x: ground.end.x, y: ground.end.y },
      ];

      for (let i = 0; i < points.length - 1; i++) {
        r.DrawLineEx(points[i], points[i + 1], ground.thickness, ground.color);
      }
    },
  };
};

module.exports = {
  ground,
};
