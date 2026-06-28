const { authorize, hasPermission } = require('../src/authorization');

describe('authorization', () => {
  test('allows admin and developer access where expected', () => {
    expect(hasPermission('admin', 'manage_users')).toBe(true);
    expect(hasPermission('developer', 'deploy')).toBe(true);
    expect(authorize({ role: 'developer' }, 'deploy')).toEqual({
      allowed: true,
      role: 'developer',
      action: 'deploy'
    });
  });

  test('denies viewer access with a clear error', () => {
    expect(() => authorize({ role: 'viewer' }, 'deploy')).toThrow(
      'Role "viewer" cannot perform "deploy"'
    );
  });
});
