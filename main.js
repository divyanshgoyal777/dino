const sketch = require("./sketch");

function loop(ground, dino, obstacles) {
  while (sketch.running()) {
    sketch.update(ground, dino, obstacles);
    sketch.draw(ground, dino, obstacles);
  }
}

function main() {
  const { ground, dino, obstacles } = sketch.setup();
  loop(ground, dino, obstacles);
  sketch.teardown();
}

main();
