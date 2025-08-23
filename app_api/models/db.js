const mongoose = require('mongoose');
const dbURL = 'mongodb://localhost/travlr';
require('./rooms');


mongoose.connect(dbURL);

mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURL}`);
});

mongoose.connection.on('error', err => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

process.on('SIGINT', () => {
  mongoose.connection.close(() => {
    console.log('Mongoose disconnected through app termination');
    process.exit(0);
  });
});
