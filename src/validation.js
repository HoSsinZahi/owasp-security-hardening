const { ValidationError } = require('./errors');

const DEFAULT_MAX_LENGTH = 1000;

function assertString(value, fieldName) {
  if (typeof value !== 'string') {
    throw new ValidationError(`${fieldName} must be a string`);
  }
  if (value.trim().length === 0) {
    throw new ValidationError(`${fieldName} cannot be empty`);
  }
}

function validateMaxLength(value, fieldName, maxLength = DEFAULT_MAX_LENGTH) {
  if (value.length > maxLength) {
    throw new ValidationError(`${fieldName} is too long`);
  }
}

function rejectScriptTags(value, fieldName) {
  if (/<\s*script\b/i.test(value)) {
    throw new ValidationError(`${fieldName} contains disallowed script content`);
  }
}

function rejectSqlInjectionStylePayloads(value, fieldName) {
  const sqlPatterns = [
    /(\bunion\b\s+\bselect\b)/i,
    /(\bselect\b.+\bfrom\b)/i,
    /(\binsert\b.+\binto\b)/i,
    /(\bupdate\b.+\bset\b)/i,
    /(\bdelete\b\s+\bfrom\b)/i,
    /(\bdrop\b\s+\btable\b)/i,
    /(--|\/\*|\*\/)/,
    /(['"]\s*or\s*['"]?1['"]?\s*=\s*['"]?1['"]?)/i,
    /(\bor\b\s+1=1\b)/i,
    /(\bexec\b\s*\()/i
  ];

  if (sqlPatterns.some((pattern) => pattern.test(value))) {
    throw new ValidationError(`${fieldName} contains disallowed SQL-like content`);
  }
}

function validateEmail(email) {
  assertString(email, 'Email');
  validateMaxLength(email, 'Email', 254);

  const normalized = email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(normalized)) {
    throw new ValidationError('Email format is invalid');
  }

  rejectScriptTags(normalized, 'Email');
  rejectSqlInjectionStylePayloads(normalized, 'Email');

  return normalized.toLowerCase();
}

function validatePassword(password) {
  assertString(password, 'Password');
  validateMaxLength(password, 'Password', 128);

  if (password.length < 12) {
    throw new ValidationError('Password must be at least 12 characters long');
  }
  if (!/[a-z]/.test(password)) {
    throw new ValidationError('Password must include a lowercase letter');
  }
  if (!/[A-Z]/.test(password)) {
    throw new ValidationError('Password must include an uppercase letter');
  }
  if (!/\d/.test(password)) {
    throw new ValidationError('Password must include a number');
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    throw new ValidationError('Password must include a special character');
  }

  rejectScriptTags(password, 'Password');
  rejectSqlInjectionStylePayloads(password, 'Password');

  return password;
}

function validateInput(value, options = {}) {
  const { fieldName = 'Input', maxLength = DEFAULT_MAX_LENGTH } = options;
  assertString(value, fieldName);
  validateMaxLength(value, fieldName, maxLength);
  rejectScriptTags(value, fieldName);
  rejectSqlInjectionStylePayloads(value, fieldName);
  return value.trim();
}

module.exports = {
  validateEmail,
  validatePassword,
  validateInput,
  assertString,
  validateMaxLength,
  rejectScriptTags,
  rejectSqlInjectionStylePayloads
};
