const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');
const { allowInsecurePrototypeAccess } = require('@handlebars/allow-prototype-access');
const Handlebars = require('handlebars');

const app = express();

// Connect to MongoDB
require('./app_api/models/db');
require('./app_api/models/travlr');

// API router
const apiRouter = require('./app_api/routes/index');
app.use('/api', apiRouter);

// Configure express-handlebars WITH prototype access
app.engine('hbs', exphbs.engine({
  extname: 'hbs',
  defaultLayout: 'layout',
  layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'app_server', 'views', 'partials'),
  handlebars: allowInsecurePrototypeAccess(Handlebars)
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Frontend routers
const travelerRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

app.use('/', travelerRouter);
app.use('/travel', travelRouter);

// Start
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App is up! Server is running on http://localhost:${port}`);
});
