const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(403).send('Access token expired');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    console.log("Decoded token:", decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT error:", err.message);
    res.status(400).send('Invalid token');
  }
};

module.exports = { authenticate };
