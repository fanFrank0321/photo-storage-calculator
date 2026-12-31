import assert from 'node:assert/strict';
import test from 'node:test';
import { photosThatFit, storageMB, photosToRemove } from '../src/photo-storage.mjs';

test('round down for available storage and up for a cleanup target', () => {
  assert.equal(photosThatFit(1, 3), 333);
  assert.equal(photosToRemove(1, 3), 334);
  assert.equal(storageMB(250, 4), 1000);
});

test('match the nine estimates in the Go Cleaner reference table', () => {
  const rows = [
    [1, 500, 250, 125],
    [5, 2500, 1250, 625],
    [10, 5000, 2500, 1250],
  ];
  for (const [gb, ...expected] of rows) {
    for (const [index, mb] of [2, 4, 8].entries()) {
      assert.equal(photosThatFit(gb, mb), expected[index]);
      assert.equal(photosToRemove(gb, mb), expected[index]);
      assert.equal(storageMB(expected[index], mb), gb * 1000);
    }
  }
});

test('handle fractional sizes and exact decimal boundaries', () => {
  assert.equal(photosToRemove(0.009, 0.036), 250);
  assert.equal(photosThatFit(0.009, 0.036), 250);
  assert.equal(photosToRemove(0.009001, 0.036), 251);
  assert.equal(storageMB(3, 2.5), 7.5);
});

test('distinguish zero from a small positive target', () => {
  assert.equal(photosThatFit(0, 4), 0);
  assert.equal(photosToRemove(0, 4), 0);
  assert.equal(storageMB(0, 4), 0);
  assert.equal(photosThatFit(0.001, 4), 0);
  assert.equal(photosToRemove(0.001, 4), 1);
  assert.equal(photosToRemove(Number.MIN_VALUE, 4), 1);
  assert.equal(photosThatFit(1, 0.001), 1000000);
});

test('reject missing, invalid and out-of-range inputs', () => {
  for (const calculate of [photosThatFit, photosToRemove, storageMB]) {
    for (const average of [0, -1, 0.0009, NaN, Infinity, '4', undefined]) {
      assert.throws(() => calculate(1, average), RangeError);
    }
    for (const value of [-1, NaN, Infinity, '1', undefined, Number.MAX_SAFE_INTEGER + 1]) {
      assert.throws(() => calculate(value, 4), RangeError);
    }
  }
  assert.throws(() => storageMB(1.5, 4), RangeError);
});

test('reject unsafe results', () => {
  assert.throws(() => photosThatFit(Number.MAX_SAFE_INTEGER, 1), RangeError);
  assert.throws(() => photosToRemove(Number.MAX_SAFE_INTEGER, 1), RangeError);
  assert.throws(() => storageMB(Number.MAX_SAFE_INTEGER, 2), RangeError);
});
