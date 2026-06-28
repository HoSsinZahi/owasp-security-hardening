const CONTROL_DEFINITIONS = [
  {
    key: 'authentication',
    label: 'Authentication',
    enabled: true,
    recommendation: 'Use verified credentials, password hashing, and token-based sessions.'
  },
  {
    key: 'authorization',
    label: 'Authorization',
    enabled: true,
    recommendation: 'Apply role-based access control and least privilege.'
  },
  {
    key: 'input_validation',
    label: 'Input validation',
    enabled: true,
    recommendation: 'Validate, length-limit, and reject dangerous payloads.'
  },
  {
    key: 'cryptographic_protection',
    label: 'Cryptographic protection',
    enabled: true,
    recommendation: 'Hash passwords with bcrypt and sign tokens with strong secrets.'
  },
  {
    key: 'secure_headers',
    label: 'Secure headers',
    enabled: true,
    recommendation: 'Send security-focused HTTP headers by default.'
  },
  {
    key: 'rate_limiting',
    label: 'Rate limiting',
    enabled: true,
    recommendation: 'Throttle repeated authentication attempts.'
  },
  {
    key: 'logging_and_monitoring',
    label: 'Logging and monitoring',
    enabled: true,
    recommendation: 'Record security events and review them regularly.'
  },
  {
    key: 'error_handling',
    label: 'Error handling',
    enabled: true,
    recommendation: 'Return clear errors without exposing secrets or internals.'
  },
  {
    key: 'dependency_awareness',
    label: 'Dependency awareness',
    enabled: true,
    recommendation: 'Track and update packages, especially security-sensitive ones.'
  },
  {
    key: 'least_privilege',
    label: 'Least privilege',
    enabled: true,
    recommendation: 'Give each role only the permissions it needs.'
  }
];

function getOwaspChecklist() {
  return CONTROL_DEFINITIONS.map((control) => ({ ...control }));
}

module.exports = {
  CONTROL_DEFINITIONS,
  getOwaspChecklist
};
