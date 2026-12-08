require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const hubs = [
    { name: 'Ahmedabad Central', city: 'Ahmedabad', pincode: '380001', isOperational: true },
    { name: 'Surat Hub', city: 'Surat', pincode: '395003', isOperational: true },
    { name: 'Vadodara East', city: 'Vadodara', pincode: '390005', isOperational: false },
  ];
  for (const hub of hubs) await Hub.updateOne({ name: hub.name }, { $set: hub }, { upsert: true });
  console.log('Three sample hubs are available.');
  await mongoose.disconnect();
})().catch(async error => { console.error(error.message); await mongoose.disconnect(); process.exitCode = 1; });
