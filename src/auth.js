const bcrypt = require('bcryptjs');
const { validateEmail, validatePassword } = require('./validation');
const { AuthenticationError, ValidationError } = require('./errors');
const { signToken, verifyToken } = require('./token');

class AuthService {
  constructor(options) {
    const { users, secret, auditLogger, rateLimiter } = options || {};
    if (!users) {
      throw new Error('users store is required');
    }
    if (!secret) {
      throw new Error('JWT secret is required');
    }

    this.users = users;
    this.secret = secret;
    this.auditLogger = auditLogger || null;
    this.rateLimiter = rateLimiter || null;
  }

  _log(eventType, details) {
    if (this.auditLogger) {
      this.auditLogger.log(eventType, details);
    }
  }

  register({ email, password, role = 'viewer' }) {
    const normalizedEmail = validateEmail(email);
    validatePassword(password);

    if (!['admin', 'developer', 'viewer'].includes(role)) {
      throw new ValidationError('Invalid role');
    }

    const passwordHash = bcrypt.hashSync(password, 10);
    const user = this.users.addUser({
      email: normalizedEmail,
      passwordHash,
      role
    });

    this._log('user_registered', { userId: user.id, email: user.email, role: user.role });

    return {
      id: user.id,
      email: user.email,
      role: user.role
    };
  }

  login({ email, password }) {
    const normalizedEmail = validateEmail(email);
    if (typeof password !== 'string' || password.trim().length === 0) {
      throw new AuthenticationError('Invalid credentials');
    }

    if (this.rateLimiter && this.rateLimiter.isBlocked(normalizedEmail)) {
      this._log('login_failed', { email: normalizedEmail, reason: 'rate_limited' });
      throw new AuthenticationError('Too many login attempts');
    }

    const user = this.users.getUserByEmail(normalizedEmail);
    const passwordMatches = user && bcrypt.compareSync(password, user.passwordHash);

    if (!passwordMatches) {
      const rateStatus = this.rateLimiter ? this.rateLimiter.recordFailure(normalizedEmail) : null;
      this._log('login_failed', {
        email: normalizedEmail,
        reason: 'invalid_credentials',
        blocked: rateStatus ? rateStatus.blocked : false
      });

      if (rateStatus && rateStatus.blocked) {
        throw new AuthenticationError('Too many login attempts');
      }

      throw new AuthenticationError('Invalid credentials');
    }

    if (this.rateLimiter) {
      this.rateLimiter.recordSuccess(normalizedEmail);
    }

    const token = signToken(
      {
        sub: String(user.id),
        email: user.email,
        role: user.role
      },
      this.secret
    );

    this._log('login_success', { userId: user.id, email: user.email, role: user.role });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    };
  }

  verify(token) {
    const decoded = verifyToken(token, this.secret);
    const user = this.users.getUserByEmail(decoded.email);
    this._log('token_verified', { userId: user ? user.id : decoded.sub, email: decoded.email });

    return {
      valid: true,
      user: user
        ? {
            id: user.id,
            email: user.email,
            role: user.role
          }
        : {
            id: Number(decoded.sub),
            email: decoded.email,
            role: decoded.role
          },
      decoded
    };
  }
}

module.exports = AuthService;
