const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/', apiController.getHome);     
router.get('/add', apiController.getForm);   
router.get('/list', apiController.getList);  

module.exports = router;