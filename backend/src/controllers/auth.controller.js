const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register user or provider
// @route   POST /api/auth/register
// @access  Public
const register = asyncHandler(async (req, res) => {
	const { name, email, password, role } = req.body;
	const existing = await User.findOne({ email });
	if (existing) {
		res.status(400);
		throw new Error('User already exists');
	}
	const user = await User.create({ name, email, password, role });
	res.status(201).json({
		_id: user._id,
		name: user.name,
		email: user.email,
		role: user.role,
		token: generateToken(user._id),
	});
});

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
	const { email, password } = req.body;
	const user = await User.findOne({ email });
	if (user && (await user.matchPassword(password))) {
		res.json({
			_id: user._id,
			name: user.name,
			email: user.email,
			role: user.role,
			token: generateToken(user._id),
		});
	} else {
		res.status(401);
		throw new Error('Invalid email or password');
	}
});

module.exports = {
	register,
	login,
};

