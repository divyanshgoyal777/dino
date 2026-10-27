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

// function findingMin() {
//     let min = Infinity;

//     for (const num of array) {
//         min = Math.min(min, num);
//     }

//     console.log("height: ", min);
// }

function resetDino(dino) {
    if (dino.y >= dino.prevPos) {
        // findingMin()
        // console.log("time", dino.totalJumpTime);
        dino.y = dino.prevPos;
        dino.currentVelocity = dino.initialVelocity;
        dino.isJump = false;
        dino.totalJumpTime = 0;
    }
}

// const array = [];

function jumpDino(dino, gravity) {
    if (!dino.isJump) return;

    const dt = r.GetFrameTime();
    // dino.totalJumpTime += dt;
    dino.currentVelocity -= gravity * dt;
    dino.y -= dino.currentVelocity * dt;
    // array.push(dino.y);

    resetDino(dino);
}

module.exports = {
    createDino,
    drawDino,
    startJump,
    isJumpKeyPressed,
    updateDinoJump,
}