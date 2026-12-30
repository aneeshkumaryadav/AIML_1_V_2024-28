const mongoose = require('mongoose');
const req = { type: String, required: true, trim: true, maxlength: 100 };
const opt = { type: String, trim: true, maxlength: 500 };

const schema = new mongoose.Schema({
  fullName: req, fatherName: req, motherName: req,
  dateOfBirth: { type: Date, required: true },
  gender: { ...req, enum: ['Male', 'Female', 'Other'] },
  email: { ...req, lowercase: true, unique: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  mobileNumber: { ...req, match: /^[6-9]\d{9}$/ },
  alternateMobileNumber: { ...opt, match: /^([6-9]\d{9})?$/ },
  registrationNumber: { ...req, uppercase: true, unique: true },
  courseName: req, department: req, semester: req, academicYear: req, collegeName: req,
  address: { houseNumber: req, street: req, city: req, state: req, postalCode: req, country: req },
  additionalComments: opt,
}, { timestamps: true });

module.exports = mongoose.model('Student', schema, 'student_record');
