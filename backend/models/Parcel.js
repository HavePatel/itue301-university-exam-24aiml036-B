const mongoose = require('mongoose');

const parcelSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      required: [true, 'Tracking ID is required'],
      unique: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: [true, 'Customer ID is required'],
    },
    originHubId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hub',
      required: [true, 'Origin Hub ID is required'],
    },
    destinationCity: {
      type: String,
      required: [true, 'Destination city is required'],
      trim: true,
    },
    weightKg: {
      type: Number,
      required: [true, 'Weight in kg is required'],
      min: [0.1, 'Weight must be at least 0.1 kg'],
      max: [30, 'Weight must not exceed 30 kg'],
    },
    serviceType: {
      type: String,
      enum: ['standard', 'express'],
      default: 'standard',
    },
    charge: {
      type: Number,
      required: [true, 'Charge is required'],
      min: [0, 'Charge must be at least 0'],
    },
    status: {
      type: String,
      enum: ['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'],
      default: 'booked',
    },
  },
  { timestamps: true }
);

// Compound index
parcelSchema.index({ customerId: 1, createdAt: -1 });

// Set required derived fields before Mongoose runs schema validation.
parcelSchema.pre('validate', function () {
  if (this.isNew) {
    const baseCharge = 50 + 20 * this.weightKg;
    this.charge = Math.round(baseCharge * (this.serviceType === 'express' ? 1.5 : 1));
    if (!this.trackingId) this.trackingId = `SP${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
  }
});

// Static method to calculate charge
parcelSchema.statics.calculateCharge = function (weightKg, serviceType) {
  const baseCharge = 50 + 20 * weightKg;
  let charge = baseCharge;
  if (serviceType === 'express') {
    charge = Math.round(baseCharge * 1.5);
  } else {
    charge = Math.round(baseCharge);
  }
  return charge;
};

// Validate status transition
parcelSchema.methods.validateStatusTransition = function (newStatus) {
  const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
  const currentIndex = FLOW.indexOf(this.status);
  const newIndex = FLOW.indexOf(newStatus);

    if (currentIndex < 0 || newIndex !== currentIndex + 1) {
    throw new Error('Status can only move one step at a time');
  }
};

const Parcel = mongoose.model('Parcel', parcelSchema);
module.exports = Parcel;
