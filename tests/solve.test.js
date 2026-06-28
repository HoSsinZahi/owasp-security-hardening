const solve = require('../src/solve');

describe('solve workflow', () => {
  test('returns a complete structured result object', () => {
    const result = solve();

    expect(result.user).toMatchObject({
      email: 'developer@example.com',
      role: 'developer'
    });
    expect(result.login.success).toBe(true);
    expect(result.verification.valid).toBe(true);
    expect(result.authorization).toMatchObject({
      allowed: true,
      action: 'deploy'
    });
    expect(result.validation.safeInput).toBe('Safe payload');
    expect(result.unsafeInputError).toContain('script content');
    expect(result.headers['X-Content-Type-Options']).toBe('nosniff');
    expect(result.rateLimit.blocked).toBe(true);
    expect(result.auditLogs.length).toBeGreaterThan(0);
    expect(result.score.score).toBe(100);
  });
});
