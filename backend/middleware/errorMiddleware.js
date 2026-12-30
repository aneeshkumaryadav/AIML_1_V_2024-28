module.exports = (err, req, res, next) => {
  let status = 500, message = 'Something went wrong. Please try again.', errors = [];
  if (err.type === 'entity.parse.failed') [status, message] = [400, 'Invalid JSON in request body'];
  else if (err.type === 'entity.too.large') [status, message] = [413, 'Request is too large'];
  else if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0];
    status = 409;
    message = field === 'email' ? 'This email is already registered' : 'This registration number is already registered';
    errors = [{ field, message }];
  } else if (err.name === 'ValidationError') {
    status = 400; message = 'Student registration failed';
    errors = Object.values(err.errors).map((e) => ({ field: e.path, message: 'Invalid value' }));
  }
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message, errors });
};
