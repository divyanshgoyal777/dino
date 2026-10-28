const r = require("raylib");

function createDino(x, y, width, height, color) {
    return { x, y, width, height, color };
}

function drawDino(dino) {
    r.DrawRectangle(dino.x, dino.y, dino.width, dino.height, dino.color);
}

function startJump(dino) {
    dino.isJump = true;
}

function updateDinoJump(dino, gravity) {
    if (dino.isJump) {
        jumpDino(dino, gravity);
    }
}

function isJumpKeyPressed(key) {
    const wKey = 87;
    const spacebarKey = 32;
    const upArrowKey = 265;

    return key === wKey || key === spacebarKey || key === upArrowKey;
}

function resetDino(dino) {
    if (dino.y >= dino.initialY) {
        dino.y = dino.initialY;
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
    }
}

function jumpDino(dino, gravity) {
    if (!dino.isJump) return;

    const dt = r.GetFrameTime();
    dino.currentVelocity -= gravity * dt;
    dino.y -= dino.currentVelocity * dt;

    resetDino(dino);
}

function checkHorizontalOverlap(rect1, rect2) {
    const rect1Right = rect1.x + rect1.width;
    const rect2Right = rect2.x + rect2.width;

    return rect1.x <= rect2Right && rect2.x <= rect1Right;
}

function checkVerticalOverlap(rect1, rect2) {
    const rect1Bottom = rect1.y + rect1.height;
    const rect2Bottom = rect2.y + rect2.height;

    return rect1.y <= rect2Bottom && rect2.y <= rect1Bottom;
}

function checkCollisionRecs(rect1, rect2) {
    const overlapsHorizontally = checkHorizontalOverlap(rect1, rect2);
    const overlapsVertically = checkVerticalOverlap(rect1, rect2);

    return overlapsHorizontally && overlapsVertically;
}

function isCollision(dino, obstacles) {
    for (const obs of obstacles) {
        if (checkCollisionRecs(dino, obs)) return true;
    }
    return false;
}

module.exports = {
    createDino,
    drawDino,
    startJump,
    isJumpKeyPressed,
    updateDinoJump,
    checkCollisionRecs,
    isCollision,
}