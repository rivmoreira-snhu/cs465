const mongoose = require('mongoose');
const Room = mongoose.model('Room');

const roomsList = async function (req, res) {
  try {
    const rooms = await Room.find({});
    console.log("ROOMS ",rooms)
    res.render('rooms-list', {
      title: 'Rooms',
      rooms: rooms
    });
  } catch (err) {
    res.status(500).send(err);
  }
};

const allRoomsList = async function (req, res) {
  try {
    const rooms = await Room.find({});
    console.log("ALL ROOMS ",rooms)
    res.status(200).json(rooms);
  } catch (err) {
    res.status(500).send(err);
  }
};

module.exports = {
  roomsList,
  allRoomsList
};
