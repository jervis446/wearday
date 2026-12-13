import assert from 'node:assert/strict';
import { test } from 'node:test';

import { redirectFailure } from '../src/lib/authError.ts';

test('redirectFailure tells a cancel from a failure', () => {
  assert.equal(redirectFailure({}), null);
  assert.equal(redirectFailure({ error: 'access_denied', error_description: 'x' }), 'cancelled');
  assert.equal(redirectFailure({ error: 'access_denied', error_code: 'otp_expired' }), 'failed');
  assert.equal(redirectFailure({ error: 'invalid_request', error_code: 'bad_oauth_state' }), 'failed');
  assert.equal(redirectFailure({ error_code: 'bad_oauth_callback' }), 'failed');
  assert.equal(redirectFailure({ error_description: 'anything' }), 'failed');
});
