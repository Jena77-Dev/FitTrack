// controllers/loginController.js
const { User, validateLogin } = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const loginController = async (req, res) => {
  try {
    console.log("Login request body:", req.body); 
    // const { error } = validateLogin(req.body);

    // if (error) {
    //   return res.status(400).send({ message: error.details[0].message });
    // }

    const { email, password } = req.body;
    console.log("Email:", email, "Password exists:", !!password); 

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ 
        message: 'Invalid email or password' 
      });
    }

    // Check if email is verified
    if (!user.verified) {
      return res.status(401).json({ 
        message: 'Please verify your email before logging in' 
      });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ 
        message: 'Invalid email or password' 
      });
    }

    // Create JWT token
    const token = user.generateAuthToken();
    // const token = jwt.sign(
    //   { 
    //     userId: user._id, 
    //     email: user.email,
    //     role: user.role 
    //   },
    //   process.env.JWT_SECRET,
    //   { expiresIn: '7d' }
    // );

    // Send response
    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// module.exports = loginController ;
module.exports = { loginController };