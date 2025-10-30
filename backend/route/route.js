const express = require('express');
const { PostSignup, PostLogin } = require('../controller/authcontroller');
const router = express.Router();

router.post('/signup',PostSignup);
router.post('/login',PostLogin);
module.exports = router;