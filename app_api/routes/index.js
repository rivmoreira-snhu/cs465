const express = require('express');
const router = express.Router();
const tripsController = require('../controllers/trips');
const travelController = require('../controllers/travel');
const auth = require('../controllers/auth');


router.get('/travel', travelController.travelList);
router
  .route('/trips')
  .get(tripsController.getTrips)
  .post(tripsController.tripsAddTrip);
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsByCode)
  .put(tripsController.tripsUpdateTrip)
  .delete(tripsController.tripsDeleteTrip);
router
  .post('/trips', auth.authenticate, tripsController.tripsAddTrip);


module.exports = router;