const test = require('node:test');
const assert = require('node:assert');
const { openDb } = require('../src/db');
const { findTickets } = require('../src/lookup');

test('find: tìm theo một phần biển số', () => {
  assert.deepStrictEqual(findTickets(openDb(), '29B1').map((t) => t.code), ['V001', 'V004']);
});

test('find: biển số không có trong sổ thì trả mảng rỗng', () => {
  assert.deepStrictEqual(findTickets(openDb(), '99Z9'), []);
});
