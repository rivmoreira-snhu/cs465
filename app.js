const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');
const { allowInsecurePrototypeAccess } = require('@handlebars/allow-prototype-access');
const Handlebars = require('handlebars');
const cookieParser = require('cookie-parser');
const adminRouter = require('./app_server/routes/admin');
const cors = require('cors');
const app = express();
app.use(cors());

app.use(cookieParser());

// Connect to MongoDB
require('./app_api/models/db');
require('./app_api/models/travlr');
require('./app_api/models/db');

// Parse JSON and form bodies for POST/PUT
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API router
const apiRouter = require('./app_api/routes/index');
app.use(
  '/api', 
  (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    next();
  },
  apiRouter);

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
app.use('/admin', adminRouter);

// Start
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App is up! Server is running on http://localhost:${port}`);
});
