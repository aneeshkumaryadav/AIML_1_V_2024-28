require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const Student = require('./models/Student');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100,
  message: { success: false, message: 'Too many requests. Please try again later.', errors: [] } }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/students', require('./routes/studentRoutes'));
app.use(require('./middleware/notFoundMiddleware'));
app.use(require('./middleware/errorMiddleware'));

(async () => {
  try {
    await connectDB();
    await Student.init(); // unique indexes exist before the first request
    const port = process.env.PORT;
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  } catch (err) {
    console.error('Startup failed:', err.message);
    process.exit(1);
  }
})();
