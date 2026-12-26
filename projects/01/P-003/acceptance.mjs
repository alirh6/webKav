import assert from 'node:assert/strict';
import { frontier } from './solution.mjs';

export function accept({ records, errors }) {
  assert.deepEqual(records, [
    { anchor: 1, url: 'http://127.0.0.1/rail/trips/IR42?date=2025-04-02&class=2' },
    { anchor: 3, url: 'http://127.0.0.1/rail/routes/list?page=2&via=QOM&via=YZD' },
  ]);
  assert.deepEqual(errors.map(e => e.code), ['DUPLICATE', 'EMPTY_OR_FRAGMENT', 'OUT_OF_SCOPE', 'OUT_OF_SCOPE', 'OUT_OF_SCOPE']);
  const fresh = frontier('<a href="?page=1#top"></a><a href="?page=3"></a><a href="/railway/"></a><a href="?other=x"></a><a href="http://["></a>');
  assert.deepEqual(fresh.records, [{ anchor: 2, url: 'http://127.0.0.1/rail/routes/list?page=3' }]);
  assert.deepEqual(fresh.errors.map(e => e.code), ['DUPLICATE', 'OUT_OF_SCOPE', 'UNKNOWN_QUERY', 'INVALID_URL']);
}
