class InMemoryRateLimiter {
  constructor(options = {}) {
    this.limit = options.limit || 5;
    this.windowMs = options.windowMs || 60_000;
    this.attempts = new Map();
  }

  _now() {
    return Date.now();
  }

  _getRecord(key) {
    const record = this.attempts.get(key);
    if (!record) {
      return { count: 0, resetAt: this._now() + this.windowMs };
    }

    if (record.resetAt <= this._now()) {
      return { count: 0, resetAt: this._now() + this.windowMs };
    }

    return record;
  }

  isBlocked(key) {
    const record = this._getRecord(key);
    return record.count >= this.limit;
  }

  recordFailure(key) {
    const record = this._getRecord(key);
    record.count += 1;
    this.attempts.set(key, record);

    return {
      blocked: record.count >= this.limit,
      remaining: Math.max(0, this.limit - record.count),
      resetAt: record.resetAt
    };
  }

  recordSuccess(key) {
    this.attempts.delete(key);
    return { blocked: false, remaining: this.limit, resetAt: null };
  }

  check(key) {
    const record = this._getRecord(key);
    return {
      blocked: record.count >= this.limit,
      remaining: Math.max(0, this.limit - record.count),
      resetAt: record.resetAt
    };
  }
}

module.exports = InMemoryRateLimiter;
