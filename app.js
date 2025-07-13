const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

// Set view engine to HBS
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));
hbs.registerPartials(path.join(__dirname, 'app_server', 'views/partials'));

// Serve static files 
app.use(express.static(path.join(__dirname, 'public')));


// Import routers
const travelerRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
app.use('/', travelerRouter);
app.use('/travel', travelRouter);

// Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App is up! Server is running on http://localhost:${port}`);
});
