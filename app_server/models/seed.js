const mongoose = require('mongoose');
const Trip = require('../../app_api/models/travlr');
const fs = require('fs');

mongoose.connect('mongodb://localhost/travlr');

const data = JSON.parse(fs.readFileSync(__dirname + '/../data/trips.json', 'utf-8'));

Trip.deleteMany({})
  .then(() => Trip.insertMany(data))
  .then(() => {
    console.log('Database seeded!!!');
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
