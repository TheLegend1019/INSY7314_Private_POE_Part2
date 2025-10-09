import app from './app';

// JWT secret fail-fast validation
const badSecrets = new Set(['changeme', 'secret', 'example', 'jwtsecret', 'devsecret', 'change_me']);
const jwtSecret = process.env.JWT_SECRET || '';
if (!jwtSecret || jwtSecret.length < 32 || badSecrets.has(jwtSecret.toLowerCase())) {
  // Fail fast in prod-like environments; in tests, allow override via TEST_ALLOW_WEAK_SECRET
  if (!process.env.TEST_ALLOW_WEAK_SECRET) {
    console.error('[FATAL] Strong JWT_SECRET required. Set a 32+ char random value.');
    process.exit(1);
  }
}

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${PORT}`);
});
