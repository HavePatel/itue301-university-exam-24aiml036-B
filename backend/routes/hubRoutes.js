const router = require('express').Router();
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const cache = new NodeCache({ stdTTL: 60 });
const KEY = 'hubs:all';
router.get('/', async (req, res, next) => {
  try { const hubs = cache.get(KEY); if (hubs) { res.set('X-Cache', 'HIT'); return res.json({ success: true, hubs }); } const fresh = await Hub.find().sort({ name: 1 }); cache.set(KEY, fresh); res.set('X-Cache', 'MISS').json({ success: true, hubs: fresh }); } catch (error) { next(error); }
});
router.patch('/:id', authGuard, authorize('agent'), async (req, res, next) => {
  try { if (typeof req.body.isOperational !== 'boolean') return res.status(400).json({ success: false, message: 'isOperational must be a boolean' }); const hub = await Hub.findByIdAndUpdate(req.params.id, { isOperational: req.body.isOperational }, { new: true, runValidators: true }); if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' }); cache.del(KEY); res.json({ success: true, hub }); } catch (error) { next(error); }
});
module.exports = router;
