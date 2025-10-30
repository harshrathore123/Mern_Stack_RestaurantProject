const express = require('express');
const { PostSignup } = require('../controller/authcontroller');
const router = express.Router();

router.post('/signup',PostSignupSignup);

module.exports = router;