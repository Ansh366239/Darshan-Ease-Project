
const mongoose = require('mongoose');

const templeSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a temple name'],
    },
    location: {
      type: String,
      required: [true, 'Please add a location'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    amenities: {
      type: [String],
      default: [],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Temple', templeSchema);
