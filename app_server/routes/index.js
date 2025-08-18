const express = require('express');
const router = express.Router();
const travelController = require('../controllers/travel');
const ctrlRooms = require('../controllers/rooms');
router.get('/travel', travelController.travelList);

router.get('/rooms', ctrlRooms.roomsList);
router.get('/all/rooms', ctrlRooms.allRoomsList);



module.exports = router;