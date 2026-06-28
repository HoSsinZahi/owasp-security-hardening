const UsersStore = require('../src/users');
const AuthService = require('../src/auth');

describe('token', () => {
  test('verifies JWT tokens', () => {
    const users = new UsersStore();
    const auth = new AuthService({ users, secret: 'verify-secret' });

    auth.register({
      email: 'token@example.com',
      password: 'Str0ng!Password123',
      role: 'developer'
    });

    const login = auth.login({
      email: 'token@example.com',
      password: 'Str0ng!Password123'
    });

    const verified = auth.verify(login.token);

    expect(verified.valid).toBe(true);
    expect(verified.user).toMatchObject({
      email: 'token@example.com',
      role: 'developer'
    });
    expect(verified.decoded).toHaveProperty('sub');
  });
});
