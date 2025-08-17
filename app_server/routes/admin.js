const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin');

router.get('/', adminController.adminPage);
router.post('/', adminController.adminLogin);
router.get('/list', adminController.adminList);


module.exports = router;