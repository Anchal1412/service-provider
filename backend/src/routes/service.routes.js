const express = require('express');
const router = express.Router();
const {
	createService,
	listServices,
	getService,
	updateService,
	deleteService,
} = require('../controllers/service.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorizeRoles } = require('../middleware/role.middleware');

router.route('/').get(listServices).post(protect, authorizeRoles('provider', 'admin'), createService);
router.route('/:id').get(getService).put(protect, authorizeRoles('provider', 'admin'), updateService).delete(protect, authorizeRoles('provider', 'admin'), deleteService);

module.exports = router;
