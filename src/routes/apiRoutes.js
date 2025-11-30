const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { validateFriend } = require('../middlewares/validator');

router.post('/add-friend', validateFriend, apiController.addFriend);

module.exports = router;