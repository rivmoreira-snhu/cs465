const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
require('../../app_api/models/travlr');
const Trip = mongoose.model('Trip'); 

const adminLogin = (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === 'admin123') {
    const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET || 'secret', {
      expiresIn: '1h'
    });
    res.cookie('token', token, { httpOnly: true });
    res.redirect('/admin/list');
  } else {
    res.status(401).send('Invalid credentials');
  }
};

const adminPage = (req, res) => {
  res.render('adminlogin', { title: 'Admin Login' });
};

const adminList = async function (req, res) {
  const token = req.cookies.token;
console.log('===Received token:', token);
  if (!token) {
    return res.status(403).send('Forbidden');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    console.log("decoded " , decoded)
    if (decoded.role === 'admin') {
      const trips = await Trip.find({});
      res.render('admin-list', { title: 'Admin Panel', trips });
    } else {
      res.status(403).send('Forbidden');
    }
  } catch (err) {
    console.log("ERROR ", err)
    res.status(403).send('Invalid token');
  }
};


module.exports = { adminLogin, adminPage, adminList };
