const test = require('node:test');
const assert = require('node:assert');
const { greet } = require('./greet');
test('greet returns a greeting', () => {
assert.strictEqual(greet('Azure'), 'こんにちは、Azureさん！');
});