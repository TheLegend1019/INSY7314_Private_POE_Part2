const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const validate = require('../middleware/inputValidator');

const router = express.Router();

router.post('/register', validate, async (req, res) => {
  const { fullName, idNumber, accountNumber, password } = req.body;
  const user = new User({ fullName, idNumber, accountNumber, password });
  await user.save();
  res.status(201).json({ message: 'Registered successfully' });
});

router.post('/login', async (req, res) => {
  const { accountNumber, password } = req.body;
  const user = await User.findOne({ accountNumber });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ message: 'Invalid login' });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;
