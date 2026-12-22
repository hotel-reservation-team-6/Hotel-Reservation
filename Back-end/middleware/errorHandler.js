function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  if (res.headersSent) return next(err);

  // PostgreSQL error codes
  if (err.code === '23505') return res.status(409).json({ error: 'This record already exists.' });
  if (err.code === '23503') return res.status(400).json({ error: 'Related record not found.' });
  if (err.code === '23514') return res.status(400).json({ error: 'Some values are not allowed.' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });

  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Internal server error.' : err.message });
}

module.exports = errorHandler;
