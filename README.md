# OWASP Security Hardening Toolkit

This project is a small CommonJS Node.js toolkit that demonstrates core OWASP-style hardening controls for a backend service.

## What it includes

- Secure user registration and login
- bcryptjs password hashing
- JWT issuing and verification
- Role-based authorization
- Input validation for common attack patterns
- Recommended security headers
- In-memory rate limiting
- In-memory audit logging
- A simple OWASP hardening score calculator
- A complete `solve()` workflow that ties the modules together

## Install

```bash
npm install
```

## Test

```bash
npm test
```

## Design decisions

- CommonJS is used throughout so the code runs in standard Node.js environments without transpilation.
- The user store, audit logger, and rate limiter are in-memory to keep the project self-contained and easy to test locally.
- Validation is intentionally strict and rejects empty, oversized, script-tag, and SQL-injection-style payloads.
- JWTs are signed with a shared secret that you can inject when creating the auth service.
- The security score is based on enabled controls and returns both missing items and recommendations so it can be used as a checklist.

## File layout

- `src/auth.js` - registration, login, and token flow
- `src/users.js` - in-memory user store
- `src/token.js` - JWT helpers
- `src/authorization.js` - role checks
- `src/validation.js` - input validation
- `src/owaspChecklist.js` - OWASP control checklist
- `src/securityHeaders.js` - recommended security headers
- `src/rateLimiter.js` - in-memory rate limiter
- `src/auditLogger.js` - security event logging
- `src/securityScore.js` - scoring engine
- `src/solve.js` - end-to-end workflow

## Notes

This project is intentionally simple and local-only. It is meant to demonstrate security controls, not to replace a production-ready framework or security review.
