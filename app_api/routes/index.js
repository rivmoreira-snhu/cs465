const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');
const travelController = require('../controllers/travel');

router.get('/travel', travelController.travelList);
router.get('/trips', tripsController.getTrips);
router.get('/trips/:tripCode', tripsController.tripsByCode);

module.exports = router;