const express = require('express');
const router = express.Router();

const adminApiRouter = require('./app_api/routes/admin');
app.use('/api/admin', adminApiRouter);


module.exports = router;