const UsersStore = require('./users');
const AuthService = require('./auth');
const { authorize } = require('./authorization');
const { validateInput } = require('./validation');
const { getSecurityHeaders } = require('./securityHeaders');
const InMemoryRateLimiter = require('./rateLimiter');
const AuditLogger = require('./auditLogger');
const { getOwaspChecklist } = require('./owaspChecklist');
const { calculateSecurityScore } = require('./securityScore');

function solve() {
  const users = new UsersStore();
  const auditLogger = new AuditLogger();
  const rateLimiter = new InMemoryRateLimiter({ limit: 3, windowMs: 60_000 });
  const auth = new AuthService({
    users,
    secret: 'solve-workflow-secret',
    auditLogger,
    rateLimiter
  });

  const registeredUser = auth.register({
    email: 'developer@example.com',
    password: 'Str0ng!Password123',
    role: 'developer'
  });

  const loginResult = auth.login({
    email: 'developer@example.com',
    password: 'Str0ng!Password123'
  });

  const verifiedToken = auth.verify(loginResult.token);

  let authorizationResult;
  try {
    authorizationResult = authorize(verifiedToken.user, 'deploy');
  } catch (error) {
    authorizationResult = {
      allowed: false,
      error: error.message
    };
  }

  const safeInput = validateInput('Safe payload', { fieldName: 'Comment', maxLength: 100 });

  let unsafeInputError;
  try {
    validateInput("<script>alert('x')</script>", { fieldName: 'Comment', maxLength: 100 });
  } catch (error) {
    unsafeInputError = error.message;
    auditLogger.log('input_rejected', { fieldName: 'Comment', reason: error.message });
  }

  const headers = getSecurityHeaders();

  const blockedAttempts = [];
  for (const password of ['wrong1', 'wrong2', 'wrong3']) {
    try {
      auth.login({
        email: 'developer@example.com',
        password
      });
    } catch (error) {
      blockedAttempts.push(error.message);
    }
  }

  const checklist = getOwaspChecklist();
  const score = calculateSecurityScore(checklist);

  return {
    user: registeredUser,
    login: {
      success: true,
      token: loginResult.token
    },
    verification: verifiedToken,
    authorization: authorizationResult,
    validation: {
      safeInput
    },
    unsafeInputError,
    headers,
    rateLimit: {
      blocked: rateLimiter.check('developer@example.com').blocked,
      failedAttempts: blockedAttempts
    },
    auditLogs: auditLogger.getLogs(),
    checklist,
    score
  };
}

module.exports = solve;
