// Express recognises error handlers by their four arguments
module.exports = (err, req, res, next) => {
  // Full details only in the server console, never to the client
  console.error(err.stack || err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for ${err.path}` });
  }

  res
    .status(500)
    .json({ error: 'Internal Server Error. Please try again later.' });
};
