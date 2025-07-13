module.exports.travelPage = function (req, res) {
  res.render('travel', {
    title: 'Travel Page',
    diveSites: [
      {
        name: 'Gale Reef',
        image: 'reef1.jpg',
        description1: 'Sed et augue lorem. In sit amet placerat arcu...',
        description2: 'Sed consequat libero ut turpis venenatis ut aliquam...'
      },
      {
        name: 'Dawson’s Reef',
        image: 'reef2.jpg',
        description1: 'Integer magna leo, posuere et dignissim vitae...',
        description2: 'vulputate, vulputate at est. Morbi aliquet viverra...'
      },
      {
        name: 'Claire’s REEF',
        image: 'reef3.jpg',
        description1: 'Donec sed felis risus. Nulla facilisi...',
        description2: 'Vulputate eget libero. In hac habitasse platea...'
      }
    ]
  });
};
