const asyncHandler = require('express-async-handler');
const Service = require('../models/Service');

// @desc create service
// @route POST /api/services
// @access provider|admin
const createService = asyncHandler(async (req, res) => {
	const { title, description, category, price, duration } = req.body;
	const providerId = req.user._id;
	const service = await Service.create({ title, description, category, price, duration, providerId });
	res.status(201).json(service);
});

// @desc list services
// @route GET /api/services
// @access public
const listServices = asyncHandler(async (req, res) => {
	const { category, providerId } = req.query;
	const filter = {};
	if (category) filter.category = category;
	if (providerId) filter.providerId = providerId;
	const services = await Service.find(filter).populate('providerId', 'name email');
	res.json(services);
});

// @desc get service
// @route GET /api/services/:id
// @access public
const getService = asyncHandler(async (req, res) => {
	const service = await Service.findById(req.params.id).populate('providerId', 'name email');
	if (!service) {
		res.status(404);
		throw new Error('Service not found');
	}
	res.json(service);
});

// @desc update service
// @route PUT /api/services/:id
// @access provider|admin
const updateService = asyncHandler(async (req, res) => {
	const service = await Service.findById(req.params.id);
	if (!service) {
		res.status(404);
		throw new Error('Service not found');
	}
	// allow provider owner or admin
	if (req.user.role !== 'admin' && service.providerId.toString() !== req.user._id.toString()) {
		res.status(403);
		throw new Error('Not authorized to update this service');
	}
	const { title, description, category, price, duration } = req.body;
	service.title = title || service.title;
	service.description = description || service.description;
	service.category = category || service.category;
	service.price = price || service.price;
	service.duration = duration || service.duration;
	const updated = await service.save();
	res.json(updated);
});

// @desc delete service
// @route DELETE /api/services/:id
// @access provider|admin
const deleteService = asyncHandler(async (req, res) => {
	const service = await Service.findById(req.params.id);
	if (!service) {
		res.status(404);
		throw new Error('Service not found');
	}
	if (req.user.role !== 'admin' && service.providerId.toString() !== req.user._id.toString()) {
		res.status(403);
		throw new Error('Not authorized to delete this service');
	}
	await service.remove();
	res.json({ message: 'Service removed' });
});

module.exports = {
	createService,
	listServices,
	getService,
	updateService,
	deleteService,
};

