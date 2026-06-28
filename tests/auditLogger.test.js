const AuditLogger = require('../src/auditLogger');

describe('audit logger', () => {
  test('stores and retrieves security events', () => {
    const logger = new AuditLogger();

    logger.log('user_registered', { email: 'audit@example.com' });
    logger.log('login_success', { email: 'audit@example.com' });

    const logs = logger.getLogs();

    expect(logs).toHaveLength(2);
    expect(logs[0]).toMatchObject({
      eventType: 'user_registered',
      details: { email: 'audit@example.com' }
    });
  });
});
