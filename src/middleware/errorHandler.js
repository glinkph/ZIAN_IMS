// Centralized error handler so we return consistent JSON error responses.

function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Server error' });
}

module.exports = { errorHandler };
