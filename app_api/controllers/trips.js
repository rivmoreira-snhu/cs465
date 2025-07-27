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

module.exports = {
  getTrips
};