const mongoose = require('mongoose');
require('../../app_server/models/room');
const Room = mongoose.model('Room');

mongoose.connect('mongodb://localhost/travlr');

const rooms = [
  {
    name: 'Deluxe Beach Suite',
    description: 'Ocean view, king bed, balcony',
    price: 299
  },
  {
    name: 'Garden Villa',
    description: 'Private garden, queen bed',
    price: 199
  },
  {
    name: 'Economy Room',
    description: 'Basic room with twin beds',
    price: 99
  }
];

Room.insertMany(rooms)
  .then(() => {
    console.log('Rooms successfully seeded!');
    return mongoose.connection.close();
  })
  .catch(err => {
    console.error('Seeding error:', err);
    mongoose.connection.close();
  });
