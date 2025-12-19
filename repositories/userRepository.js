// UserRepository: data access for User model
const User = require('../models/User');

module.exports = {
  async findByEmail(email) {
    return User.findOne({ email });
  },

  async create({ name, email, password }) {
    const user = new User({ name, email, password });
    await user.save();
    return user;
  },
};
