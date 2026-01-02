const asyncHandler = require('express-async-handler');
const { instance: razorpay, verifySignature } = require('../config/razorpay');
const Booking = require('../models/Booking');

// @desc create razorpay order for a booking
// @route POST /api/payments/order
// @access user
const createOrder = asyncHandler(async (req, res) => {
	const { bookingId } = req.body;
	const booking = await Booking.findById(bookingId).populate('serviceId');
	if (!booking) {
		res.status(404);
		throw new Error('Booking not found');
	}
	if (booking.paymentStatus === 'paid') {
		res.status(400);
		throw new Error('Booking already paid');
	}
	const amount = Math.round((booking.serviceId.price || 0) * 100); // in paise
	const options = {
		amount,
		currency: 'INR',
		receipt: `receipt_${booking._id}`,
	};
	const order = await razorpay.orders.create(options);
	booking.razorpayOrderId = order.id;
	await booking.save();
	res.json({ order });
});

// @desc verify payment and update booking
// @route POST /api/payments/verify
// @access public (called by client after payment)
const verifyPayment = asyncHandler(async (req, res) => {
	const { order_id, payment_id, signature, bookingId } = req.body;
	const valid = verifySignature(order_id, payment_id, signature);
	if (!valid) {
		res.status(400);
		throw new Error('Invalid payment signature');
	}
	const booking = await Booking.findById(bookingId);
	if (!booking) {
		res.status(404);
		throw new Error('Booking not found');
	}
	booking.paymentStatus = 'paid';
	booking.razorpayPaymentId = payment_id;
	if (booking.status === 'pending') booking.status = 'confirmed';
	await booking.save();
	res.json({ success: true, booking });
});

module.exports = {
	createOrder,
	verifyPayment,
};

