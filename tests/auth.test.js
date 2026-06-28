const UsersStore = require('../src/users');
const AuthService = require('../src/auth');
const AuditLogger = require('../src/auditLogger');
const InMemoryRateLimiter = require('../src/rateLimiter');

describe('auth', () => {
  test('registers and logs in a user', () => {
    const users = new UsersStore();
    const auditLogger = new AuditLogger();
    const auth = new AuthService({
      users,
      secret: 'test-secret',
      auditLogger,
      rateLimiter: new InMemoryRateLimiter({ limit: 3, windowMs: 60_000 })
    });

    const user = auth.register({
      email: 'tester@example.com',
      password: 'Str0ng!Password123',
      role: 'viewer'
    });

    expect(user).toMatchObject({
      email: 'tester@example.com',
      role: 'viewer'
    });

    const login = auth.login({
      email: 'tester@example.com',
      password: 'Str0ng!Password123'
    });

    expect(login.token).toEqual(expect.any(String));
    expect(login.user.email).toBe('tester@example.com');
    expect(auditLogger.getLogs().map((event) => event.eventType)).toEqual([
      'user_registered',
      'login_success'
    ]);
  });

  test('rejects duplicate email registration', () => {
    const users = new UsersStore();
    const auth = new AuthService({ users, secret: 'test-secret' });

    auth.register({
      email: 'dup@example.com',
      password: 'Str0ng!Password123'
    });

    expect(() =>
      auth.register({
        email: 'dup@example.com',
        password: 'Str0ng!Password123'
      })
    ).toThrow('Email already exists');
  });

  test('rejects invalid login credentials', () => {
    const users = new UsersStore();
    const auth = new AuthService({ users, secret: 'test-secret' });

    auth.register({
      email: 'user@example.com',
      password: 'Str0ng!Password123'
    });

    expect(() =>
      auth.login({
        email: 'user@example.com',
        password: 'wrong-password'
      })
    ).toThrow('Invalid credentials');
  });
});
