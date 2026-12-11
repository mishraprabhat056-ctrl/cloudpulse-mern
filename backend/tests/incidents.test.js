import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = 'http://127.0.0.1:5000/api';
let createdId;

test('GET /api/health returns OK status', async () => {
  const res = await fetch(`${BASE_URL}/health`);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.status, 'OK');
});

test('POST /api/incidents rejects title shorter than 5 chars', async () => {
  const res = await fetch(`${BASE_URL}/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Down',
      service: 'Compute Engine',
      severity: 'High',
      description: 'Short title validation test',
    }),
  });
  assert.equal(res.status, 400);
});

test('POST -> PATCH -> DELETE full incident lifecycle', async () => {
  // 1. Create
  const createRes = await fetch(`${BASE_URL}/incidents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Automated test: Auth token latency spike',
      service: 'Auth Gateway',
      severity: 'Critical',
      description: 'Integration test verifying SLA deadline and timeline.',
    }),
  });
  const created = await createRes.json();
  assert.equal(createRes.status, 201);
  assert.ok(created.data._id);
  assert.ok(created.data.slaDeadline);
  assert.equal(created.data.timeline.length, 1);
  createdId = created.data._id;

  // 2. Transition status to Resolved
  const patchRes = await fetch(`${BASE_URL}/incidents/${createdId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Resolved', note: 'Rolled back gateway config' }),
  });
  const updated = await patchRes.json();
  assert.equal(patchRes.status, 200);
  assert.equal(updated.data.status, 'Resolved');
  assert.equal(updated.data.timeline.length, 2);

  // 3. Delete cleanup
  const delRes = await fetch(`${BASE_URL}/incidents/${createdId}`, { method: 'DELETE' });
  assert.equal(delRes.status, 200);
});