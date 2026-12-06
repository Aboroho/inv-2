import assert from 'node:assert/strict';
import test from 'node:test';
import { createHealthStatus } from '../src/health/health-response';

test('createHealthStatus returns a deterministic liveness response with an ISO timestamp', () => {
  const timestamp = new Date('2026-12-06T12:00:00.000Z');
  assert.deepEqual(createHealthStatus(timestamp), {
    status: 'ok',
    service: 'business-api',
    timestamp: '2026-12-06T12:00:00.000Z',
  });
});
