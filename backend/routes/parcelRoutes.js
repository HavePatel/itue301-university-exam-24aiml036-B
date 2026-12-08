const router = require('express').Router();
const Parcel = require('../models/Parcel');
const Customer = require('../models/Customer');
const validateParcel = require('../middleware/validateParcel');
const authorize = require('../middleware/authorize');
const parcelEvents = require('../events/parcelEvents');
const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

router.post('/', authorize('customer'), validateParcel, async (req, res, next) => {
  try {
    const parcel = await Parcel.create({ ...req.body, customerId: req.user.id });
    const customer = await Customer.findById(req.user.id).select('email');
    parcelEvents.emit('parcel-booked', { trackingId: parcel.trackingId, destinationCity: parcel.destinationCity, customerEmail: customer?.email || 'unknown' });
    res.status(201).json({ success: true, parcel });
  } catch (error) { next(error); }
});
router.get('/my', authorize('customer'), async (req, res, next) => {
  try { const parcels = await Parcel.find({ customerId: req.user.id }).sort({ createdAt: -1 }).populate('originHubId', 'name city'); res.json({ success: true, parcels }); } catch (error) { next(error); }
});
router.patch('/:id/cancel', authorize('customer'), async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
    if (String(parcel.customerId) !== req.user.id) return res.status(403).json({ success: false, message: 'You do not own this parcel' });
    if (parcel.status !== 'booked') return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
    parcel.status = 'cancelled'; await parcel.save(); res.json({ success: true, parcel });
  } catch (error) { next(error); }
});
router.patch('/:id/status', authorize('agent'), async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
    const currentIndex = FLOW.indexOf(parcel.status);
    const nextIndex = FLOW.indexOf(req.body.status);
    if (currentIndex < 0 || nextIndex !== currentIndex + 1) return res.status(400).json({ success: false, message: 'Status must move forward exactly one step' });
    parcel.status = req.body.status; await parcel.save(); res.json({ success: true, parcel });
  } catch (error) { next(error); }
});
module.exports = router;
