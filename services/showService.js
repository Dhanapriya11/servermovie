// ShowService: list shows for a movie, fetch seatmap
// NOTE: This is a skeleton; add models Show/Screen/Theater as needed.
const showRepository = require('../repositories/showRepository');
const seatRepository = require('../repositories/seatRepository');

module.exports = {
  async listShowsForMovie(movieId, opts = {}) {
    return showRepository.findByMovie(movieId, opts);
  },

  async getSeatMap(showId) {
    const layout = await showRepository.getLayout(showId);
    const seats = await seatRepository.listByShow(showId);
    return { showId, layout, seats };
  },
};
