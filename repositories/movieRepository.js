// MovieRepository: data access for Movie model
const Movie = require('../models/Movie');

module.exports = {
  async search(query, { limit = 20, skip = 0 } = {}) {
    if (!query) return Movie.find({}).limit(limit).skip(skip).lean();
    const re = new RegExp(query, 'i');
    return Movie.find({ $or: [{ title: re }, { genre: re }] }).limit(limit).skip(skip).lean();
  },

  async findById(id) {
    return Movie.findById(id).lean();
  },
};
