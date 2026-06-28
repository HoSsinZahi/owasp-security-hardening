const { getOwaspChecklist } = require('../src/owaspChecklist');

describe('owasp checklist', () => {
  test('returns the expected hardening controls', () => {
    const checklist = getOwaspChecklist();
    const labels = checklist.map((item) => item.label);

    expect(labels).toEqual([
      'Authentication',
      'Authorization',
      'Input validation',
      'Cryptographic protection',
      'Secure headers',
      'Rate limiting',
      'Logging and monitoring',
      'Error handling',
      'Dependency awareness',
      'Least privilege'
    ]);
  });
});
