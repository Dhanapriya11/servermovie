// MovieService: business logic for searching and fetching movies
const movieRepository = require('../repositories/movieRepository');

module.exports = {
  async searchMovies(query, opts = {}) {
    const q = (query || '').trim();
    return movieRepository.search(q, opts);
  },

  async getMovieById(id) {
    return movieRepository.findById(id);
  },
};
