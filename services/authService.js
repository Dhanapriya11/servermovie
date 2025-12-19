// AuthService: registration and login orchestration
const userRepository = require('../repositories/userRepository');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const { AppError } = require('../utils/errors');

const JWT_SECRET = process.env.JWT_SECRET || 'changeme-in-env';

function sign(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

module.exports = {
  async register({ name, email, password }) {
    const existing = await userRepository.findByEmail(email);
    if (existing) throw new AppError('EMAIL_TAKEN', 'Email already registered', 409);
    const hash = await bcrypt.hash(password, 10);
    const user = await userRepository.create({ name, email, password: hash });
    const token = sign(user);
    return { user, token };
  },

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user) throw new AppError('INVALID_CREDENTIALS', 'Invalid credentials', 401);
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new AppError('INVALID_CREDENTIALS', 'Invalid credentials', 401);
    const token = sign(user);
    return { user, token };
  },
};
