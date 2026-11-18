const checkHorizontalOverlap = function (rect1, rect2) {
  const rect1Right = rect1.x + rect1.width;
  const rect2Right = rect2.x + rect2.width;

  return rect1.x <= rect2Right && rect2.x <= rect1Right;
};

const checkVerticalOverlap = function (rect1, rect2) {
  const rect1Bottom = rect1.y + rect1.height;
  const rect2Bottom = rect2.y + rect2.height;

  return rect1.y <= rect2Bottom && rect2.y <= rect1Bottom;
};

const checkCollisionRecs = function (rect1, rect2) {
  const overlapsHorizontally = checkHorizontalOverlap(rect1, rect2);
  const overlapsVertically = checkVerticalOverlap(rect1, rect2);

  return overlapsHorizontally && overlapsVertically;
};

const isCollision = function (dino, obstacles) {
  for (const obstacle of obstacles) {
    if (checkCollisionRecs(dino, obstacle)) return true;
  }
  return false;
};

module.exports = {
  checkCollisionRecs,
  isCollision,
};
