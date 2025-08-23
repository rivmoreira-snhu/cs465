// /data/seedRooms.js

const mongoose = require('mongoose');
const Room = require('../app_api/models/rooms');
const rooms = require('../app_server/models/rooms.json');

mongoose.connect('mongodb://localhost/travlr');

Room.insertMany(rooms)
  .then(() => {
    console.log('Rooms inserted');
    process.exit();
  })
  .catch(err => console.error(err));
