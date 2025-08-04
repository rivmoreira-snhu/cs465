const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({});
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving trips, trips.js", error: err });
  }
};

const tripsByCode = async (req, res) => {
  try {
    const { tripCode } = req.params;
    if (!tripCode) return res.status(400).json({ message: 'tripCode is required' });

    const trip = await Trip.findOne({ code: tripCode }).lean();
    if (!trip) return res.status(404).json({ message: `Trip ${tripCode} not found` });

    return res.status(200).json(trip);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving trip', error: err });
  }
};

module.exports = { getTrips, tripsByCode };