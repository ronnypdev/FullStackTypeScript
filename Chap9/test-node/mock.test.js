import { test, mock } from 'node:test';
import assert from 'node:assert';
test('mock single function', () => {
  const oldEnough = mock.fn((a) => {
    return false;
  });
  assert.equal(oldEnough(), false);
  mock.reset();
});

function oldEnough(age) {
  if (age > 21) return true;
  return false;
}
