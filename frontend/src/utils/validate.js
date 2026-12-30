const mobile = /^[6-9]\d{9}$/;
const rules = {
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'],
  mobileNumber: [mobile, 'Enter a 10-digit mobile number'],
  alternateMobileNumber: [mobile, 'Enter a 10-digit mobile number'],
  registrationNumber: [/^[A-Za-z0-9/-]{3,30}$/, 'Use 3–30 letters, numbers, / or -'],
  academicYear: [/^\d{4}-\d{4}$/, 'Use the format 2026-2027'],
  'address.postalCode': [/^[A-Za-z0-9 -]{3,10}$/, 'Enter a valid postal code'],
};

export function latestBirthDate() {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 15);
  return d.toISOString().slice(0, 10);
}

export function validate(field, value) {
  const v = value.trim();
  if (!v) return field.optional ? '' : `${field.label} is required`;
  if (field.name === 'dateOfBirth' && (v > latestBirthDate() || v < '1900-01-01'))
    return 'Student must be at least 15 years old';
  const rule = rules[field.name];
  return rule && !rule[0].test(v) ? rule[1] : '';
}
