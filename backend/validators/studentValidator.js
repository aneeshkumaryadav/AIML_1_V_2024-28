const { body } = require('express-validator');

const required = (field, label) => body(field)
  .exists({ values: 'falsy' }).withMessage(`${label} is required`).bail()
  .isString().withMessage(`${label} must be text`).bail()
  .trim().notEmpty().withMessage(`${label} is required`).bail()
  .isLength({ max: 100 }).withMessage(`${label} is too long`).bail();
const optional = (field) => body(field).optional({ values: 'falsy' })
  .isString().bail().trim();
const mobile = /^[6-9]\d{9}$/;

module.exports = [
  required('fullName', 'Full name'), required('fatherName', "Father's name"), required('motherName', "Mother's name"),
  required('dateOfBirth', 'Date of birth').isISO8601({ strict: true }).withMessage('Enter a valid date').bail()
    .custom((v) => {
      const d = new Date(v), limit = new Date();
      limit.setFullYear(limit.getFullYear() - 15);
      return d <= limit && d.getFullYear() >= 1900;
    }).withMessage('Student must be at least 15 years old'),
  required('gender', 'Gender').isIn(['Male', 'Female', 'Other']).withMessage('Select a gender'),
  required('email', 'Email').isEmail().withMessage('Enter a valid email address').toLowerCase(),
  required('mobileNumber', 'Mobile number').matches(mobile).withMessage('Enter a 10-digit mobile number'),
  optional('alternateMobileNumber').matches(mobile).withMessage('Enter a 10-digit mobile number'),
  required('registrationNumber', 'Registration number').matches(/^[A-Za-z0-9/-]{3,30}$/)
    .withMessage('Use 3–30 letters, numbers, / or -').toUpperCase(),
  required('courseName', 'Course name'), required('department', 'Department'),
  required('semester', 'Semester').isInt({ min: 1, max: 12 }).withMessage('Select a semester'),
  required('academicYear', 'Academic year').matches(/^\d{4}-\d{4}$/).withMessage('Use the format 2026-2027'),
  required('collegeName', 'College name'),
  required('address.houseNumber', 'House number'), required('address.street', 'Street address'),
  required('address.city', 'City'), required('address.state', 'State'),
  required('address.postalCode', 'Postal code').matches(/^[A-Za-z0-9 -]{3,10}$/).withMessage('Enter a valid postal code'),
  required('address.country', 'Country'),
  optional('additionalComments').isLength({ max: 500 }).withMessage('Maximum 500 characters'),
];
