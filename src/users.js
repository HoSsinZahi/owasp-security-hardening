const { ConflictError } = require('./errors');

class UsersStore {
  constructor() {
    this.usersByEmail = new Map();
    this.nextId = 1;
  }

  normalizeEmail(email) {
    return String(email).trim().toLowerCase();
  }

  addUser({ email, passwordHash, role }) {
    const normalizedEmail = this.normalizeEmail(email);

    if (this.usersByEmail.has(normalizedEmail)) {
      throw new ConflictError('Email already exists');
    }

    const user = {
      id: this.nextId++,
      email: normalizedEmail,
      passwordHash,
      role,
      createdAt: new Date().toISOString()
    };

    this.usersByEmail.set(normalizedEmail, user);
    return { ...user };
  }

  getUserByEmail(email) {
    const normalizedEmail = this.normalizeEmail(email);
    const user = this.usersByEmail.get(normalizedEmail);
    return user ? { ...user } : null;
  }

  getAllUsers() {
    return Array.from(this.usersByEmail.values()).map((user) => ({ ...user }));
  }
}

module.exports = UsersStore;
