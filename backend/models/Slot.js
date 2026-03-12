
const mongoose = require('mongoose');

const slotSchema = mongoose.Schema(
  {
    temple: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Temple',
    },
    date: {
      type: Date,
      required: [true, 'Please add a date for the slot'],
    },
    startTime: {
      type: String,
      required: [true, 'Please add a start time'], // e.g., "08:00 AM"
    },
    endTime: {
      type: String,
      required: [true, 'Please add an end time'], // e.g., "10:00 AM"
    },
    totalCapacity: {
      type: Number,
      required: [true, 'Please add total capacity'],
    },
    availableSeats: {
      type: Number,
      required: [true, 'Please add available seats'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Slot', slotSchema);
