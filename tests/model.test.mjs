import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSheet } from '../model.mjs';
test('uses defaults for a blank form', () => {
  assert.deepEqual(normalizeSheet({}), {title:'Attendance sheet',date:'',location:'',paper:'A4',rows:16,columns:['#','Name','Signature']});
});
test('limits rows, controls paper sizes, and enables optional columns', () => {
  assert.deepEqual(normalizeSheet({paper:'Letter',rows:70,arrival:'on',organization:'on'}).columns,['#','Name','Organization','Arrival time','Signature']);
  assert.equal(normalizeSheet({paper:'injected',rows:'2'}).paper, 'A4');
  assert.equal(normalizeSheet({rows:2}).rows, 5);
  assert.equal(normalizeSheet({rows:70}).rows, 24);
  assert.equal(normalizeSheet({title:'x'.repeat(100)}).title.length, 70);
});
