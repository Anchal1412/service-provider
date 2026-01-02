const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const connectDB = require('../config/db');
const Service = require('../models/Service');

const SERVICES = [
  {
    title: 'Electrician',
    description: 'Skilled electrician for wiring, fittings, switches and small electrical repairs at home.',
    category: 'Home Services',
    price: 499,
    duration: 60,
  },
  {
    title: 'Plumber',
    description: 'Plumbing services including leak repairs, fittings, pipe replacement and maintenance.',
    category: 'Home Services',
    price: 599,
    duration: 60,
  },
  {
    title: 'AC Repair & Servicing',
    description: 'Comprehensive AC servicing and repair: gas top-up, cleaning, fault diagnosis.',
    category: 'Appliance Repair',
    price: 799,
    duration: 120,
  },
  {
    title: 'Women Salon at Home',
    description: 'At-home salon services for women including hair, makeup, and basic beauty treatments.',
    category: 'Beauty & Wellness',
    price: 899,
    duration: 90,
  },
];

async function seedServices() {
  await connectDB();
  try {
    const titles = SERVICES.map((s) => s.title);
    const existing = await Service.find({ title: { $in: titles } }).select('title').lean();
    const existingTitles = new Set(existing.map((e) => e.title));
    const toInsert = SERVICES.filter((s) => !existingTitles.has(s.title));

    if (toInsert.length === 0) {
      console.log('No new services to add. All predefined services already exist.');
      return;
    }

    await Service.insertMany(toInsert);
    console.log(`Inserted ${toInsert.length} services:`);
    toInsert.forEach((s) => console.log('- ' + s.title));
  } catch (err) {
    console.error('Error seeding services:', err);
    throw err;
  } finally {
    // close mongoose connection
    const mongoose = require('mongoose');
    await mongoose.connection.close();
  }
}

if (require.main === module) {
  seedServices()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

module.exports = seedServices;
