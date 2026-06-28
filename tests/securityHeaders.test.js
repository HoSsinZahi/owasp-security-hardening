const { getSecurityHeaders } = require('../src/securityHeaders');

describe('security headers', () => {
  test('returns recommended security headers', () => {
    const headers = getSecurityHeaders();

    expect(headers).toMatchObject({
      'Content-Security-Policy': expect.any(String),
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'Permissions-Policy': expect.any(String)
    });
  });
});
