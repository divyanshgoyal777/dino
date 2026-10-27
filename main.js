const sketch = require("./sketch");

function loop(world) {
  console.log(world);
  while (sketch.running()) {
    sketch.update(world.gravity, world.dino, world.obstacles);
    sketch.draw(world);
  }
}

function main() {
  const world = sketch.setup();
  loop(world);
  sketch.teardown();
}

main();
