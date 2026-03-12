const asyncHandler = require('express-async-handler');
const Temple = require('../models/Temple');
const Slot = require('../models/Slot');
const User = require('../models/User');

// @desc    Seed database with sample temples and slots
// @route   POST /api/seed
// @access  Public (for development only)
const seedDatabase = asyncHandler(async (req, res) => {
  // Find or create a system organizer
  let organizer = await User.findOne({ email: 'organizer@darshanease.com' });
  if (!organizer) {
    organizer = await User.create({
      name: 'Temple Organizer',
      email: 'organizer@darshanease.com',
      password: 'organizer123',
      role: 'organizer',
    });
  }

  // Check if temples already exist
  const existingCount = await Temple.countDocuments();
  if (existingCount > 0) {
    return res.status(200).json({ message: `Database already has ${existingCount} temples. Skipping seed.` });
  }

  const templesData = [
    {
      name: 'Kashi Vishwanath Temple',
      location: 'Varanasi, Uttar Pradesh',
      description: 'One of the most famous Hindu temples dedicated to Lord Shiva. It is located in Varanasi, also known as Kashi, which is considered one of the holiest cities in Hinduism. The temple stands on the western bank of the holy River Ganges and is one of the twelve Jyotirlingas.',
      amenities: ['Parking', 'Wheelchair Access', 'Locker Room', 'Prasad Counter'],
    },
    {
      name: 'Tirupati Balaji Temple',
      location: 'Tirupati, Andhra Pradesh',
      description: 'Sri Venkateswara Temple dedicated to Lord Venkateswara, a form of Vishnu, is the richest Hindu temple in the world. Located in the hill town of Tirumala at Tirupati in Andhra Pradesh, it attracts millions of devotees every year.',
      amenities: ['Free Darshan', 'Special Darshan', 'Laddu Prasadam', 'Accommodation'],
    },
    {
      name: 'Jagannath Temple',
      location: 'Puri, Odisha',
      description: 'An important Hindu temple dedicated to Lord Jagannath, a form of Vishnu. It is an important pilgrimage destination and one of the four sacred Char Dham. The annual Rath Yatra, or chariot festival, held in honour of Lord Jagannath is famous worldwide.',
      amenities: ['Parking', 'Prasad', 'Guide Service', 'Shoe Storage'],
    },
    {
      name: 'Meenakshi Amman Temple',
      location: 'Madurai, Tamil Nadu',
      description: 'A historic Hindu temple located on the southern bank of the Vaigai River in Madurai. It is dedicated to Meenakshi, a form of Parvati, and her consort Sundareshwar, a form of Shiva. The temple is at the center of the ancient temple city of Madurai.',
      amenities: ['Museum', 'Guide', 'Photography Allowed', 'Wheelchair Access'],
    },
    {
      name: 'Somnath Temple',
      location: 'Veraval, Gujarat',
      description: 'Believed to be the first among the twelve Jyotirlinga shrines of Shiva. The temple is located at the shore of the Arabian Sea in Prabhas Patan, Veraval. Rebuilt multiple times throughout history, it stands as a symbol of Indian resilience.',
      amenities: ['Light & Sound Show', 'Parking', 'Museum', 'Garden'],
    },
    {
      name: 'Golden Temple',
      location: 'Amritsar, Punjab',
      description: 'Sri Harmandir Sahib, also known as the Golden Temple, is the holiest Gurdwara and the most important pilgrimage site of Sikhism. The temple is built around a man-made pool that was completed by the fourth Sikh Guru, Guru Ram Das.',
      amenities: ['Langar (Free Kitchen)', 'Sarovar', 'Museum', 'Accommodation'],
    },
  ];

  const temples = [];
  for (const t of templesData) {
    const temple = await Temple.create({ ...t, organizer: organizer._id });
    temples.push(temple);
  }

  // Create slots for each temple (next 7 days, 3 slots per day)
  const slotTimes = [
    { startTime: '06:00 AM', endTime: '08:00 AM' },
    { startTime: '10:00 AM', endTime: '12:00 PM' },
    { startTime: '04:00 PM', endTime: '06:00 PM' },
  ];

  for (const temple of temples) {
    for (let day = 1; day <= 7; day++) {
      const date = new Date();
      date.setDate(date.getDate() + day);

      for (const time of slotTimes) {
        await Slot.create({
          temple: temple._id,
          date,
          startTime: time.startTime,
          endTime: time.endTime,
          totalCapacity: 100,
          availableSeats: 100,
        });
      }
    }
  }

  res.status(201).json({
    message: `Seeded ${temples.length} temples with slots for the next 7 days!`,
    temples: temples.map(t => ({ id: t._id, name: t.name })),
  });
});

module.exports = { seedDatabase };