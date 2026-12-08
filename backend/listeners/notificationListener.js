const parcelEvents = require('../events/parcelEvents');
function initNotificationListener() {
  parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
    try {
      console.log(`[NOTIFY] start ${new Date().toISOString()} trackingId=${trackingId} destination=${destinationCity} email=${customerEmail}`);
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log(`[NOTIFY] done ${new Date().toISOString()} trackingId=${trackingId}`);
    } catch (error) { console.error('[NOTIFY] error', error.message); }
  });
}
module.exports = { initNotificationListener };
