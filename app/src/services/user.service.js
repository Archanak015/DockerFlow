const crypto = require('crypto');
const ApiError = require('../utils/apiError');
const { usersTotalGauge } = require('../config/metrics');

const createInitialUsers = () => [
  {
    id: '1',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    role: 'admin',
    createdAt: '2026-01-10T09:00:00.000Z',
    updatedAt: '2026-01-10T09:00:00.000Z',
  },
  {
    id: '2',
    name: 'Maya Patel',
    email: 'maya.patel@example.com',
    role: 'engineer',
    createdAt: '2026-01-12T10:30:00.000Z',
    updatedAt: '2026-01-12T10:30:00.000Z',
  },
  {
    id: '3',
    name: 'Liam Carter',
    email: 'liam.carter@example.com',
    role: 'viewer',
    createdAt: '2026-01-15T14:45:00.000Z',
    updatedAt: '2026-01-15T14:45:00.000Z',
  },
];

class UserService {
  constructor() {
    this.users = new Map();
    this.reset();
  }

  reset() {
    this.users.clear();
    for (const user of createInitialUsers()) {
      this.users.set(user.id, { ...user });
    }
    this._syncMetrics();
  }

  _syncMetrics() {
    usersTotalGauge.set(this.users.size);
  }

  async findAll() {
    return Array.from(this.users.values());
  }

  async findById(id) {
    const user = this.users.get(id);
    if (!user) {
      throw new ApiError(404, `User with id '${id}' not found`);
    }
    return user;
  }

  async create(payload) {
    for (const existing of this.users.values()) {
      if (existing.email === payload.email) {
        throw new ApiError(409, `User with email '${payload.email}' already exists`);
      }
    }

    const now = new Date().toISOString();
    const user = {
      id: crypto.randomUUID(),
      name: payload.name,
      email: payload.email,
      role: payload.role || 'engineer',
      createdAt: now,
      updatedAt: now,
    };

    this.users.set(user.id, user);
    this._syncMetrics();
    return user;
  }

  async update(id, payload) {
    const existing = await this.findById(id);

    if (payload.email && payload.email !== existing.email) {
      for (const user of this.users.values()) {
        if (user.id !== id && user.email === payload.email) {
          throw new ApiError(409, `User with email '${payload.email}' already exists`);
        }
      }
    }

    const updated = {
      ...existing,
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    this.users.set(id, updated);
    return updated;
  }

  async delete(id) {
    const existing = await this.findById(id);
    this.users.delete(id);
    this._syncMetrics();
    return existing;
  }
}

module.exports = new UserService();
