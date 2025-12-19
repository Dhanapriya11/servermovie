// BookingRepository: data access for Booking model
const Booking = require('../models/Booking');

module.exports = {
  async createFromLock({ lock, paymentRef, userId }) {
    const booking = new Booking({
      user: userId,
      movie: lock.movieId || lock.show?.movieId,
      showId: lock.showId,
      seats: lock.seats,
      amount: lock.amount || 0,
      status: 'CONFIRMED',
      paymentRef,
    });
    await booking.save();
    return booking.toObject();
  },

  async listByUser(userId, { limit = 50, skip = 0 } = {}) {
    return Booking.find({ user: userId }).sort({ createdAt: -1 }).limit(limit).skip(skip).lean();
  },
};
