// routes/userRoute.js
const express = require('express');
const registerController = require('../controller/registerController');
const { loginController } = require('../controller/loginController');
const { verifyEmail, resendVerificationEmail } = require('../controller/emailVerifyController');

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get('/verify-email/:token', verifyEmail);
router.post('/resend-verification', resendVerificationEmail); 

module.exports = router;