const sketch = require("./sketch");

function loop(ground, dino, obstacles) {
  while (sketch.running()) {
    sketch.update(ground, dino, obstacles);
    sketch.draw(ground, dino, obstacles);
  }
}

function main() {
  const world = sketch.setup();
  loop(world.ground, world.dino, world.obstacles);
  sketch.teardown();
}

main();
