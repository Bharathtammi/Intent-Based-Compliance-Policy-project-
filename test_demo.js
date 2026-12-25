const assert = require('node:assert/strict');
const { evaluateConfig, SAMPLE } = require('./demo.js');
assert.deepEqual(evaluateConfig(SAMPLE).map(r => r.status), ['PASS','FAIL','REVIEW']);
assert.deepEqual(evaluateConfig('ip ssh version 2\nno cdp run').map(r => r.status), ['PASS','PASS','REVIEW']);
assert.equal(evaluateConfig('  ip ssh version 2')[0].status,'FAIL');
assert.equal(evaluateConfig('ip ssh version 2\nip ssh version 1')[0].status,'REVIEW');
assert.equal(evaluateConfig('! no cdp run')[1].status,'FAIL');
console.log('5 offline demo tests passed');
