const { calculateSecurityScore } = require('../src/securityScore');

describe('security score', () => {
  test('calculates score and missing controls', () => {
    const result = calculateSecurityScore([
      { key: 'authentication', label: 'Authentication', enabled: true },
      { key: 'authorization', label: 'Authorization', enabled: false, recommendation: 'Enable RBAC' },
      { key: 'input_validation', label: 'Input validation', enabled: true }
    ]);

    expect(result.score).toBe(67);
    expect(result.missingControls).toEqual(['Authorization']);
    expect(result.recommendations).toEqual(['Enable RBAC']);
  });
});
