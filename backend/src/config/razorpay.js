const Razorpay = require('razorpay');
const crypto = require('crypto');

const instance = new Razorpay({
	key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_your_key',
	key_secret: process.env.RAZORPAY_KEY_SECRET || 'your_secret',
});

module.exports = {
	instance,
	verifySignature: (order_id, payment_id, signature) => {
		const generated_signature = crypto
			.createHmac('sha256', instance.key_secret)
			.update(`${order_id}|${payment_id}`)
			.digest('hex');
		return generated_signature === signature;
	},
};
