const geometry = require("./geometry");

function test(title, result, expected) {
    const isPassed = areEqual(result, expected);
    const symbol = isPassed ? "✅" : "❌";
    const message = isPassed ? "" : `\nExpected: ${expected} \nReceived: ${result}`;

    console.log(`${symbol} ${title} ${message}`);
}

function areEqual(result, expected) {
    return result === expected;
}

function runTestCases(testCases) {
    const separator = '-------------------------';
    for (const testCase of testCases) {
        console.log(separator);

        const result = geometry.checkCollisionRecs(testCase.dino, testCase.obstacle);
        test(testCase.title, result, testCase.expectedResult);
    }
}


function main() {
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

    runTestCases(testCases);
}

main();