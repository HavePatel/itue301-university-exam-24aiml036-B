import React from 'react';

const STATUS_COLORS = {
  booked: { backgroundColor: '#dbeafe', color: '#1d4ed8' },
  'in-transit': { backgroundColor: '#ffedd5', color: '#c2410c' },
  'out-for-delivery': { backgroundColor: '#f3e8ff', color: '#7e22ce' },
  delivered: { backgroundColor: '#dcfce7', color: '#15803d' },
  cancelled: { backgroundColor: '#e5e7eb', color: '#4b5563' },
};

const ParcelCard = ({ _id, trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) => {
  const isExpress = serviceType === 'express';

  return (
    <div className="parcel-card">
      <div className="pc-left">
        <div className="pc-tracking">{trackingId}</div>
        <div className="pc-city">{destinationCity}</div>
        <div className="pc-service">
          {serviceType}
          {isExpress && <span className="pc-express-badge">EXPRESS</span>}
        </div>
      </div>

      <div className="pc-middle">
        <div className="pc-weight">{weightKg} kg</div>
        <span className={`pc-status-badge pc-status-${status}`} style={STATUS_COLORS[status] || STATUS_COLORS.cancelled}>
          {status.replace(/-/g, ' ')}
        </span>
        <div className="pc-charge">₹{charge}</div>
      </div>

      <div className="pc-right">
        {status === 'booked' && onCancel && (
          <button
            className="sp-btn-cancel"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export { ParcelCard };
