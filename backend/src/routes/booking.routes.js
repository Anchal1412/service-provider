const express = require('express');
const router = express.Router();
const {
	bookService,
	getBookingsByUser,
	getBookingsByProvider,
	respondToBooking,
	updateBookingStatus,
} = require('../controllers/booking.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorizeRoles } = require('../middleware/role.middleware');

router.post('/', protect, authorizeRoles('user'), bookService);
router.get('/user', protect, authorizeRoles('user'), getBookingsByUser);
router.get('/provider', protect, authorizeRoles('provider'), getBookingsByProvider);
router.post('/:id/respond', protect, authorizeRoles('provider'), respondToBooking);
router.put('/:id/status', protect, updateBookingStatus);

module.exports = router;
