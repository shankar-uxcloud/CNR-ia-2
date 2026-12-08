import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DRAWING_STORAGE_KEY, LEGACY_DRAWING_STORAGE_KEY, MAX_DRAWING_STORAGE_CHARS,
  readDrawingRecords, writeDrawingRecord, serializeMemoryWithFallback,
} from './learningMemoryStorage.js';

class MemoryStorage {
  values = new Map();
  failWrites = false;
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { if (this.failWrites) throw new Error('QuotaExceededError'); this.values.set(key, String(value)); }
  removeItem(key) { this.values.delete(key); }
}

test('drawing storage keeps independent diagram records', () => {
  const storage = new MemoryStorage();
  writeDrawingRecord(storage, 'soilFoodSecurity', 'data:image/jpeg;base64,AAAA', 10);
  writeDrawingRecord(storage, 'landUsePlanning', 'data:image/jpeg;base64,BBBB', 20);
  const records = readDrawingRecords(storage);
  assert.deepEqual(Object.keys(records).sort(), ['landUsePlanning', 'soilFoodSecurity']);
  assert.equal(records.soilFoodSecurity.image, 'data:image/jpeg;base64,AAAA');
});

test('drawing storage migrates the legacy single-record key', () => {
  const storage = new MemoryStorage();
  storage.setItem(LEGACY_DRAWING_STORAGE_KEY, JSON.stringify({ diagramId: 'riverLinking', image: 'data:image/jpeg;base64,CCCC', savedAt: 30 }));
  assert.equal(readDrawingRecords(storage).riverLinking.image, 'data:image/jpeg;base64,CCCC');
  writeDrawingRecord(storage, 'basinImbalance', 'data:image/jpeg;base64,DDDD', 40);
  assert.equal(storage.getItem(LEGACY_DRAWING_STORAGE_KEY), null);
  assert.ok(storage.getItem(DRAWING_STORAGE_KEY));
});

test('drawing storage rejects a single drawing above the configured size bound', () => {
  const storage = new MemoryStorage();
  assert.throws(() => writeDrawingRecord(storage, 'oversized', 'data:image/jpeg;base64,' + 'A'.repeat(MAX_DRAWING_STORAGE_CHARS + 1), 50));
});

test('drawing storage exposes quota failures for a single retained drawing', () => {
  const storage = new MemoryStorage();
  storage.failWrites = true;
  assert.throws(() => writeDrawingRecord(storage, 'soilFoodSecurity', 'data:image/jpeg;base64,AAAA', 60), /QuotaExceededError/);
});

test('memory serialization bounds recall text and history while retaining assessment metadata', () => {
  const progress = { 'core10:q01': { status: 'remembered', attempts: 9, difficulty: 'hard', recallText: 'x'.repeat(1000000), history: Array.from({ length: 30 }, (_, index) => ({ at: index, status: 'partial' })) } };
  const parsed = JSON.parse(serializeMemoryWithFallback(progress));
  assert.equal(parsed['core10:q01'].status, 'remembered');
  assert.equal(parsed['core10:q01'].difficulty, 'hard');
  assert.ok(parsed['core10:q01'].recallText.length <= 1200);
  assert.ok(parsed['core10:q01'].history.length <= 5);
});
