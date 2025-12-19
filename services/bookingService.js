// BookingService: confirms bookings from locks and payment
const bookingRepository = require('../repositories/bookingRepository');
const seatLockRepository = require('../repositories/seatLockRepository');
const seatRepository = require('../repositories/seatRepository');
const { AppError } = require('../utils/errors');

module.exports = {
  async confirmBooking({ lockId, paymentRef, userId }) {
    const lock = await seatLockRepository.getById(lockId);
    if (!lock) throw new AppError('LOCK_EXPIRED', 'Seat lock not found or expired', 410);
    if (lock.userId.toString() !== userId.toString()) {
      throw new AppError('FORBIDDEN', 'Lock owned by different user', 403);
    }
    // idempotency could be enforced by unique constraint on (lockId)
    await seatRepository.markBooked(lock.showId, lock.seats);
    const booking = await bookingRepository.createFromLock({ lock, paymentRef, userId });
    await seatLockRepository.remove(lockId);
    return booking;
  },

  async getMyBookings(userId, opts = {}) {
    return bookingRepository.listByUser(userId, opts);
  },
};
