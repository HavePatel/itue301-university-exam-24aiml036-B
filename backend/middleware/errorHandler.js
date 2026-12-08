const errorHandler = (err, req, res, next) => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let details;

  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON request body';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    details = Object.values(err.errors).map(val => val.message);
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate field value entered. Please use different values.';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  } else if (err.message?.includes('Status can only move forward')) {
    statusCode = 400;
    message = err.message;
  } else if (err.message?.includes('can only move one step at a time')) {
    statusCode = 400;
    message = err.message;
  }

  res.status(statusCode).json({ success: false, message, ...(details ? { errors: details } : {}) });
};

module.exports = errorHandler;
