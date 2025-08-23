const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin');

router.get('/', adminController.adminPage);
router.get('/list', adminController.adminList);
router.post('/login', adminController.adminLogin);
router.get('/check', adminController.checkAdmin);

module.exports = router;