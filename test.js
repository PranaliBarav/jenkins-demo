const add = require('./app');

console.log("Starting Tests");

if (add(2, 3) === 5) {
    console.log("Test 1 PASSED");
} else {
    console.log("Test 1 FAILED");
    process.exit(1);
}

if (add(10, 20) === 30) {
    console.log("Test 2 PASSED");
} else {
    console.log("Test 2 FAILED");
    process.exit(1);
}

console.log("All Tests Passed!");
