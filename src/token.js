const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('./errors');

function signToken(payload, secret, options = {}) {
  if (!secret) {
    throw new Error('JWT secret is required');
  }

  return jwt.sign(payload, secret, {
    expiresIn: options.expiresIn || '1h',
    issuer: options.issuer || 'owasp-security-hardening',
    audience: options.audience || 'backend-application'
  });
}

function verifyToken(token, secret, options = {}) {
  try {
    return jwt.verify(token, secret, {
      issuer: options.issuer || 'owasp-security-hardening',
      audience: options.audience || 'backend-application'
    });
  } catch (error) {
    throw new AuthenticationError('Invalid or expired token');
  }
}

module.exports = {
  signToken,
  verifyToken
};
