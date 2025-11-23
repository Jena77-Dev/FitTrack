const { User } = require('../models/userModel');
const { Token } = require("../models/tokenModel.js");


const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    console.log("Verify email endpoint hit");
    console.log("Token from params:", token);

    // Find token in database
    const tokenDoc = await Token.findOne({ token });
    
    if (!tokenDoc) {
      return res.status(400).json({ 
        message: 'Invalid or expired verification token' 
      });
    }

    // Find user and update verification status
    const user = await User.findById(tokenDoc.userId);
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    if (user.verified) {
      return res.status(400).json({ 
        message: 'Email already verified' 
      });
    }

    // Update user verification status
    user.verified = true;
    user.verificationLinkSent = false; // Reset this flag
    await user.save();

    // Delete the token after successful verification
    await Token.findByIdAndDelete(tokenDoc._id);

    res.status(200).json({ 
      message: 'Email verified successfully! You can now login.' 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Resend verification email
const resendVerificationEmail = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({ 
        message: 'User not found' 
      });
    }

    if (user.isVerified) {
      return res.status(400).json({ 
        message: 'Email already verified' 
      });
    }

    // Delete any existing tokens for this user
    await Token.deleteMany({ userId: user._id });

    // Create new verification token
    const crypto = require('crypto');
    const verificationToken = crypto.randomBytes(32).toString('hex');
    
    const token = new Token({
      userId: user._id,
      token: verificationToken
    });

    await token.save();

    // Send verification email
    const sendEmail = require('../utils/sendEmail');
    // const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
    // await sendEmail(user.email, 'Verify Your Email', verificationUrl);
    await sendEmail(user.email, 'Verify Your Email', verificationToken);

    res.status(200).json({ 
      message: 'Verification email sent successfully!' 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { verifyEmail, resendVerificationEmail };