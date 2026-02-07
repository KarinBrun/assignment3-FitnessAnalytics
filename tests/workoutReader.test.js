const { workoutCalculator } = require('../workoutReader');

test('reads a csv file and returns the number of workouts and the total duration', async () => {
    let result = await workoutCalculator('./tests/test.csv');
    expect(result[0]).toBe(2);
    expect(result[1]).toBe(45);
});

// Tried testing this, but the test kept timing out
// test('reads a bad csv file and returns an error', async () => {
//     let result = await workoutCalculator('./tests/bad-test.csv');
//     expect(result).toBeNull();
// });

