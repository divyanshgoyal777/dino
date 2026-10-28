const geometry = require("./geometry");

const testCases = [
    {
        title: "No collision",
        dino: { x: 100, y: 100, width: 100, height: 100 },
        obstacle: { x: 250, y: 100, width: 50, height: 100 },
        expectedResult: false,
    },
    {
        title: "Collision from right",
        dino: { x: 100, y: 100, width: 100, height: 100 },
        obstacle: { x: 200, y: 100, width: 50, height: 100 },
        expectedResult: true,
    },
    {
        title: "Collision from left",
        dino: { x: 100, y: 100, width: 100, height: 100 },
        obstacle: { x: 50, y: 100, width: 50, height: 100 },
        expectedResult: true,
    },
    {
        title: "Collision from top",
        dino: { x: 100, y: 200, width: 100, height: 100 },
        obstacle: { x: 100, y: 100, width: 50, height: 100 },
        expectedResult: true,
    },
    {
        title: "Collision from bottom",
        dino: { x: 100, y: 0, width: 100, height: 100 },
        obstacle: { x: 100, y: 100, width: 50, height: 50 },
        expectedResult: true,
    },
];

// function test(result, expected) {
//     if (result === expected) {
//         console.log("✅ Passed");
//     } else {
//         console.log("❌ Failed");
//         console.log("Expected:", expected);
//         console.log("Received:", result);
//     }
// }

function testFn(title, result, expected) {
    const isPassed = result === expected;
    const statusSymbol = isPassed ? "✅" : "❌";
    const message = isPassed ? "" : `\nExpected: ${expected} \nReceived: ${result}`;

    console.log(`${statusSymbol} ${title} ${message}`);
}

function testCollision(testCases) {
    for (const testCase of testCases) {
        console.log('-------------------------')
        testFn(testCase.title, geometry.checkCollisionRecs(testCase.dino, testCase.obstacle), testCase.expectedResult);
    }
}

testCollision(testCases);