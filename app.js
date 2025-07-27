const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');

const app = express();

// Connect to MongoDB
require('./app_api/models/db'); 
require('./app_api/models/travlr');

const apiRouter = require('./app_api/routes/index');
app.use('/api', apiRouter);

// Configure express-handlebars
app.engine('hbs', exphbs.engine({
  extname: 'hbs',
  defaultLayout: 'layout',
  layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
  partialsDir: path.join(__dirname, 'app_server', 'views', 'partials')
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routers
const travelerRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

app.use('/', travelerRouter);
app.use('/travel', travelRouter);

// Start
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App is up! Server is running on http://localhost:${port}`);
});
