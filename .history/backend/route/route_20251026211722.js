const express = require('express');
const { GetSignup } = require('../controller/authcontroller');
const router = express.Router();

router.post('/signup',GetSignup);

module.exports = router;