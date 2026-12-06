import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-rfc9457-problem', () => {
  assert.equal(mod.problemJson({ status: 422, title: 'Invalid' }).status, 422);
});
