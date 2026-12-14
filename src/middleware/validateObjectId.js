// A MongoDB ObjectId is exactly 24 hexadecimal characters
module.exports = (req, res, next) => {
  if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
    return res.status(400).json({ error: 'Invalid task ID format' });
  }
  next();
};
