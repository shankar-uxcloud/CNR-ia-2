export const DRAWING_STORAGE_KEY = 'cnr-diagram-practice-v2';
export const LEGACY_DRAWING_STORAGE_KEY = 'cnr-diagram-practice-v1';
export const MAX_SAVED_DRAWINGS = 8;
export const MAX_DRAWING_STORAGE_CHARS = 1800000;
export const MAX_MEMORY_STORAGE_CHARS = 900000;

const parseObject = (value) => {
  try {
    const parsed = JSON.parse(value || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
};

export function readDrawingRecords(storage) {
  if (!storage) return {};
  const current = parseObject(storage.getItem(DRAWING_STORAGE_KEY));
  const valid = Object.fromEntries(Object.entries(current).filter(([id, record]) =>
    typeof id === 'string' && id.length > 0 && record && typeof record === 'object'
    && typeof record.image === 'string' && record.image.startsWith('data:image/')
    && Number.isFinite(record.savedAt),
  ));
  if (Object.keys(valid).length) return valid;
  const legacy = parseObject(storage.getItem(LEGACY_DRAWING_STORAGE_KEY));
  if (typeof legacy.diagramId === 'string' && typeof legacy.image === 'string' && legacy.image.startsWith('data:image/')) {
    return { [legacy.diagramId]: { diagramId: legacy.diagramId, image: legacy.image, savedAt: Number.isFinite(legacy.savedAt) ? legacy.savedAt : 0 } };
  }
  return {};
}

export function writeDrawingRecord(storage, diagramId, image, savedAt = Date.now()) {
  if (!storage || typeof storage.setItem !== 'function') throw new Error('Local storage is unavailable');
  if (typeof diagramId !== 'string' || !diagramId || typeof image !== 'string' || !image.startsWith('data:image/')) {
    throw new TypeError('A valid diagram id and image data are required');
  }
  const records = readDrawingRecords(storage);
  records[diagramId] = { diagramId, image, savedAt };
  const ordered = Object.entries(records).sort((a, b) => (b[1].savedAt || 0) - (a[1].savedAt || 0));
  let retained = ordered.slice(0, MAX_SAVED_DRAWINGS);
  while (retained.length > 1 && JSON.stringify(Object.fromEntries(retained)).length > MAX_DRAWING_STORAGE_CHARS) retained.pop();
  while (retained.length) {
    const payload = JSON.stringify(Object.fromEntries(retained));
    if (payload.length > MAX_DRAWING_STORAGE_CHARS) throw new Error('Drawing exceeds the local storage limit');
    try {
      storage.setItem(DRAWING_STORAGE_KEY, payload);
      try { storage.removeItem(LEGACY_DRAWING_STORAGE_KEY); } catch { /* legacy cleanup is best-effort */ }
      return { saved: true, retained: retained.length, removed: ordered.length - retained.length };
    } catch (error) {
      if (retained.length <= 1) throw error;
      retained.pop();
    }
  }
  throw new Error('Unable to save drawing');
}

export function serializeMemoryWithFallback(memory) {
  const initial = JSON.stringify(memory || {});
  if (initial.length <= MAX_MEMORY_STORAGE_CHARS) return initial;
  const compact = Object.fromEntries(Object.entries(memory || {}).map(([id, value]) => [id, {
    ...value,
    recallText: typeof value?.recallText === 'string' ? value.recallText.slice(0, 1200) : '',
    history: Array.isArray(value?.history) ? value.history.slice(-5) : [],
  }]));
  let serialized = JSON.stringify(compact);
  if (serialized.length <= MAX_MEMORY_STORAGE_CHARS) return serialized;
  const minimal = Object.fromEntries(Object.entries(compact).map(([id, value]) => [id, {
    ...value, recallText: '', history: Array.isArray(value.history) ? value.history.slice(-3) : [],
  }]));
  serialized = JSON.stringify(minimal);
  if (serialized.length > MAX_MEMORY_STORAGE_CHARS) throw new Error('Learning progress exceeds the local storage safety limit');
  return serialized;
}
