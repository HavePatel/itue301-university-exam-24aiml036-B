const Hub = require('../models/Hub');

const validateParcel = async (req, res, next) => {
  const { destinationCity, weightKg, serviceType, originHubId } = req.body;

  // Check destinationCity
  if (typeof destinationCity !== 'string' || destinationCity.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Destination city is required' });
  }

  // Check weightKg is a valid number
  if (weightKg === undefined || !Number.isFinite(Number(weightKg)) || Number(weightKg) < 0.1 || Number(weightKg) > 30) {
    return res.status(400).json({ success: false, message: 'Weight must be a valid number' });
  }

  // Check serviceType is allowed
  if (!['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'Service type must be standard or express' });
  }

  // Check origin hub exists and is operational (only for booking)
  if (!originHubId) return res.status(400).json({ success: false, message: 'Origin hub is required' });
  if (originHubId) {
    const hub = await Hub.findById(originHubId);
    if (!hub) {
      return res.status(400).json({ success: false, message: 'Origin hub does not exist' });
    }
    if (!hub.isOperational) {
      return res.status(400).json({ success: false, message: 'Origin hub is not operational' });
    }
  }

  next();
};

module.exports = validateParcel;
