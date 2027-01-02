import test from 'node:test';
import assert from 'node:assert/strict';
import { isMonthEnding } from '../src/lib/month-end.mjs';

const noon = day => new Date(`${day}T19:00:00Z`);
test('shows only in the last ten days of each month', () => {
  for (const [first, before] of [['2027-01-22', '2027-01-21'], ['2027-02-19', '2027-02-18'], ['2028-02-20', '2028-02-19'], ['2027-04-21', '2027-04-20'], ['2027-12-22', '2027-12-21']]) {
    assert.equal(isMonthEnding(noon(before)), false, before);
    assert.equal(isMonthEnding(noon(first)), true, first);
  }
  assert.equal(isMonthEnding(noon('2027-01-31')), true);
  assert.equal(isMonthEnding(noon('2027-02-01')), false);
});
test('follows the clinic clock, not the visitor’s', () => {
  assert.equal(isMonthEnding(new Date('2027-02-01T05:00:00Z')), true);
  assert.equal(isMonthEnding(new Date('2027-02-01T08:00:00Z')), false);
});
