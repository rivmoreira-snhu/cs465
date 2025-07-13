module.exports.travelerList = function(req, res) {
  res.render('traveler-list', {
    title: 'Travlr Getaways',
    pageHeader: {
      title: 'Travlr Getaways',
      strapline: 'Book your dream trip today'
    },
    travelers: [
      {name: 'First Traveler', location: 'DC', price: '$2,000'},
      {name: 'Second Traveler', location: 'NYC', price: '$3,200'}
    ]
  });
};
