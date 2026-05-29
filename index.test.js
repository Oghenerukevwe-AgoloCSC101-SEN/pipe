const generateRandomNumber = require('./index');

test('generateRandomNumber should return a number between 1 and 100', () => {
    const result = generateRandomNumber();
    expect(result).toBeGreaterThanOrEqual(1);
    expect(result).toBeLessThanOrEqual(100);
});