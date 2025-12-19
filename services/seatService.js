// SeatService: seat availability & locking helpers
const seatRepository = require('../repositories/seatRepository');
const seatLockRepository = require('../repositories/seatLockRepository');
const { AppError } = require('../utils/errors');

module.exports = {
  async lockSeats({ showId, seats, userId, holdSeconds = 300 }) {
    const available = await seatRepository.checkAvailable(showId, seats);
    if (!available.ok) {
      throw new AppError('SEATS_UNAVAILABLE', 'Some requested seats are unavailable', 409, { unavailable: available.unavailable });
    }
    const lock = await seatLockRepository.create({ showId, seats, userId, holdSeconds });
    return lock;
  },

  async releaseLock(lockId) {
    await seatLockRepository.remove(lockId);
  },
};
