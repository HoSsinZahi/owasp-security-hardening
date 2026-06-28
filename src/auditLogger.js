class AuditLogger {
  constructor() {
    this.events = [];
  }

  log(eventType, details = {}) {
    const event = {
      eventType,
      details: { ...details },
      timestamp: new Date().toISOString()
    };
    this.events.push(event);
    return { ...event, details: { ...event.details } };
  }

  getLogs() {
    return this.events.map((event) => ({ ...event, details: { ...event.details } }));
  }

  clear() {
    this.events = [];
  }
}

module.exports = AuditLogger;
