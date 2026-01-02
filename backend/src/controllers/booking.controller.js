const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc book a service
// @route POST /api/bookings
// @access user
const bookService = asyncHandler(async (req, res) => {
	const { serviceId, bookingDate, timeSlot } = req.body;
	const service = await Service.findById(serviceId);
	if (!service) {
		res.status(404);
		throw new Error('Service not found');
	}
	const booking = await Booking.create({
		userId: req.user._id,
		serviceId: service._id,
		providerId: service.providerId,
		bookingDate,
		timeSlot,
		status: 'pending',
		paymentStatus: 'pending',
	});
	res.status(201).json(booking);
});

// @desc get bookings for user
// @route GET /api/bookings/user
// @access user
const getBookingsByUser = asyncHandler(async (req, res) => {
	const bookings = await Booking.find({ userId: req.user._id }).populate('serviceId').populate('providerId', 'name email');
	res.json(bookings);
});

// @desc get bookings for provider
// @route GET /api/bookings/provider
// @access provider
const getBookingsByProvider = asyncHandler(async (req, res) => {
	const bookings = await Booking.find({ providerId: req.user._id }).populate('serviceId').populate('userId', 'name email');
	res.json(bookings);
});

// @desc provider accept/reject booking
// @route POST /api/bookings/:id/respond
// @access provider
const respondToBooking = asyncHandler(async (req, res) => {
	const { action } = req.body; // 'accept' or 'reject'
	const booking = await Booking.findById(req.params.id);
	if (!booking) {
		res.status(404);
		throw new Error('Booking not found');
	}
	if (booking.providerId.toString() !== req.user._id.toString()) {
		res.status(403);
		throw new Error('Not authorized');
	}
	if (action === 'accept') {
		booking.status = 'confirmed';
	} else if (action === 'reject') {
		booking.status = 'cancelled';
	} else {
		res.status(400);
		throw new Error('Invalid action');
	}
	await booking.save();
	res.json(booking);
});

// @desc update booking status (e.g., completed, cancelled)
// @route PUT /api/bookings/:id/status
// @access provider|user
const updateBookingStatus = asyncHandler(async (req, res) => {
	const { status } = req.body;
	const booking = await Booking.findById(req.params.id);
	if (!booking) {
		res.status(404);
		throw new Error('Booking not found');
	}
	// provider or user can update under certain rules; keep simple: allow provider to set completed, user to cancel before confirmed
	if (req.user.role === 'provider' && booking.providerId.toString() === req.user._id.toString()) {
		booking.status = status;
	} else if (req.user.role === 'user' && booking.userId.toString() === req.user._id.toString()) {
		if (status === 'cancelled') booking.status = 'cancelled';
		else {
			res.status(403);
			throw new Error('Users can only cancel bookings');
		}
	} else if (req.user.role === 'admin') {
		booking.status = status;
	} else {
		res.status(403);
		throw new Error('Not authorized to update booking');
	}
	await booking.save();
	res.json(booking);
});

module.exports = {
	bookService,
	getBookingsByUser,
	getBookingsByProvider,
	respondToBooking,
	updateBookingStatus,
};

