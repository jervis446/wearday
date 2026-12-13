/** Shown for any failed sign-in redirect. Never show text taken from the URL: anyone can write that. */
export const SIGN_IN_FAILED = 'Sign-in didn’t finish. It was cancelled or the link expired.';

type Params = { error?: string; error_code?: string; error_description?: string };

/** What a sign-in redirect's parameters say: the person cancelled, something failed, or no error (null). */
export function redirectFailure({ error, error_code, error_description }: Params): 'cancelled' | 'failed' | null {
  if (error === 'access_denied' && !error_code) return 'cancelled';
  return error || error_code || error_description ? 'failed' : null;
}
