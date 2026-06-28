const InMemoryRateLimiter = require('../src/rateLimiter');

describe('rate limiter', () => {
  test('blocks after repeated attempts', () => {
    const limiter = new InMemoryRateLimiter({ limit: 2, windowMs: 60_000 });

    expect(limiter.recordFailure('login@example.com').blocked).toBe(false);
    expect(limiter.recordFailure('login@example.com').blocked).toBe(true);
    expect(limiter.check('login@example.com').blocked).toBe(true);
  });
});
