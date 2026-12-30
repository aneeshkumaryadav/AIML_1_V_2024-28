const { validationResult, matchedData } = require('express-validator');
module.exports = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({ success: false, message: 'Student registration failed',
      errors: result.array({ onlyFirstError: true }).map((e) => ({ field: e.path, message: e.msg })) });
  }
  req.validated = matchedData(req, { locations: ['body'] }); // drops unknown fields
  next();
};
