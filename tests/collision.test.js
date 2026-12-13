const assert = require("node:assert");
const { describe, it } = require("node:test");
const { checkCollisionRecs } = require("../src/utils/geometry");

describe("Collision Detection", () => {
  it("No collision should return false", () => {
    const dino = { x: 100, y: 100, width: 100, height: 100 };
    const obstacle = { x: 250, y: 100, width: 50, height: 100 };

    assert.strictEqual(checkCollisionRecs(dino, obstacle), false);
  });

  it("Collision from right should return true", () => {
    const dino = { x: 100, y: 100, width: 100, height: 100 };
    const obstacle = { x: 200, y: 100, width: 50, height: 100 };

    assert.strictEqual(checkCollisionRecs(dino, obstacle), true);
  });

  it("Collision from left should return true", () => {
    const dino = { x: 100, y: 100, width: 100, height: 100 };
    const obstacle = { x: 50, y: 100, width: 50, height: 100 };

    assert.strictEqual(checkCollisionRecs(dino, obstacle), true);
  });

  it("Collision from top should return true", () => {
    const dino = { x: 100, y: 200, width: 100, height: 100 };
    const obstacle = { x: 100, y: 100, width: 50, height: 100 };

    assert.strictEqual(checkCollisionRecs(dino, obstacle), true);
  });

  it("Collision from bottom should return true", () => {
    const dino = { x: 100, y: 0, width: 100, height: 100 };
    const obstacle = { x: 100, y: 100, width: 50, height: 50 };

    assert.strictEqual(checkCollisionRecs(dino, obstacle), true);
  });
});
