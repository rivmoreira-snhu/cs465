const mongoose = require('mongoose');
require('../models/travlr');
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

// POST: /api/trips
const tripsAddTrip = async (req, res) => {
  try {
    const { code, name, length, start, endDate, resort, perPerson, image, description } = req.body;
    const created = await Trip.create({ code, name, length, start, endDate, resort, perPerson, image, description });
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: 'Error adding trip', error: err });
  }
};

// PUT: /api/trips/:tripCode
const tripsUpdateTrip = async (req, res) => {
  try {
    const { tripCode } = req.params;
    if (!tripCode) return res.status(400).json({ message: 'tripCode is required' });

    const updated = await Trip.findOneAndUpdate(
      { code: tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        endDate: req.body.endDate,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { new: true }
    ).exec();

    if (!updated) return res.status(404).json({ message: `Trip ${tripCode} not found` });
    return res.status(201).json(updated);
  } catch (err) {
    return res.status(400).json(err);
  }
};

const tripsDeleteTrip = async (req, res) => {
  try {
    const { tripCode } = req.params;
    if (!tripCode) return res.status(400).json({ message: 'tripCode is required' });

    const removed = await Trip.findOneAndDelete({ code: tripCode }).exec();
    if (!removed) return res.status(404).json({ message: `Trip ${tripCode} not found` });
    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting trip', error: err });
  }
};


module.exports = { getTrips, tripsByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };