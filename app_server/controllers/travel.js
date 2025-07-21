const fs = require('fs');
const path = require('path');

module.exports.travelPage = function (req, res) {
  const tripsPath = path.join(__dirname, '../data/trips.json');
  const tripsData = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));
  res.render('travel', {
    title: 'Travlr Getaways',
    trips: tripsData
  });
};
