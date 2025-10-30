const express = require('express');
const router = express.Router();

router.post('/signup',GetSignup);

module.exports = router;