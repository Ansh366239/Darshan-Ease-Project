const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    temple: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Temple',
    },
    slot: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Slot',
    },
    numberOfDevotees: {
      type: Number,
      required: [true, 'Please specify the number of devotees'],
      min: 1,
    },
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['Confirmed', 'Cancelled', 'Completed'],
      default: 'Confirmed',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Booking', bookingSchema);