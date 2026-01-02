const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
	{
		userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
		providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		bookingDate: { type: Date, required: true },
		timeSlot: { type: String },
		status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
		paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'pending' },
		razorpayOrderId: { type: String },
		razorpayPaymentId: { type: String },
	},
	{ timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);

