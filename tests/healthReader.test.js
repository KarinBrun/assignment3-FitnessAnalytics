const { healthMetricsFile } = require('../healthReader');

test('reads a JSON file and returns the number of entries', async () => {
    let result = await healthMetricsFile('./tests/test.json');
    expect(result).toBe(1);
});

test('reads a bad JSON file and returns an error', async () => {
    let result = await healthMetricsFile('./tests/bad-test.json');
    expect(result).toBeNull();
});

