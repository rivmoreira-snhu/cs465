const mongoose = require('mongoose');
const Trip = mongoose.model('Trip'); 

const travelList = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.render('travel', {
      title: 'Travel',
      trips
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error retrieving trips');
  }
};

module.exports = {
  travelList
};