const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {
    // Return all users except the current logged-in user
    const users = await User.find({ _id: { $ne: req.user.id } }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
