import { useRef, useState } from 'react';
import { registerStudent } from '../services/studentService';
import { validate, latestBirthDate } from '../utils/validate';

const f = (name, label, placeholder = '', extra = {}) => ({ name, label, placeholder, type: 'text', ...extra });
const sections = [
  ['Personal Information', [
    f('fullName', 'Full name', 'As on your certificates'),
    f('fatherName', "Father's name", "Enter father's name"),
    f('motherName', "Mother's name", "Enter mother's name"),
    f('dateOfBirth', 'Date of birth', '', { type: 'date' }),
    f('gender', 'Gender', 'Select gender', { options: ['Male', 'Female', 'Other'] }),
    f('email', 'Email address', 'name@example.com', { type: 'email' }),
    f('mobileNumber', 'Mobile number', '10-digit number', { type: 'tel' }),
    f('alternateMobileNumber', 'Alternate mobile number', '10-digit number', { type: 'tel', optional: true }),
  ]],
  ['Academic Information', [
    f('registrationNumber', 'Registration number', 'STU2026001'),
    f('courseName', 'Course name', 'B.Tech'),
    f('department', 'Department', 'Computer Science'),
    f('semester', 'Semester', 'Select semester', { options: Array.from({ length: 12 }, (_, i) => String(i + 1)) }),
    f('academicYear', 'Academic year', '2026-2027'),
    f('collegeName', 'College/University name', 'Enter institution name'),
  ]],
  ['Address Information', [
    f('address.houseNumber', 'House number', '12'),
    f('address.street', 'Street address', 'Main Road'),
    f('address.city', 'City', 'Enter city'),
    f('address.state', 'State', 'Enter state'),
    f('address.postalCode', 'Postal code', '500001'),
    f('address.country', 'Country', 'India'),
  ]],
  ['Additional Information', [
    f('additionalComments', 'Additional comments', 'Anything the college should know', { type: 'textarea', optional: true }),
  ]],
];
const fields = sections.flatMap(([, list]) => list);
const empty = Object.fromEntries(fields.map((x) => [x.name, '']));

function toPayload(values) {
  const out = { address: {} };
  for (const [key, value] of Object.entries(values)) {
    const [a, b] = key.split('.');
    if (b) out[a][b] = value.trim();
    else out[a] = value.trim();
  }
  return out;
}

export default function StudentForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);

  function change(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((x) => ({ ...x, [name]: '' }));
    setNotice(null);
  }

  function showErrors(found) {
    setErrors(found);
    const first = fields.find((x) => found[x.name]);
    if (first) document.getElementById(first.name)?.focus();
  }

  async function submit(e) {
    e.preventDefault();
    if (busy.current) return;
    const found = {};
    fields.forEach((x) => { const m = validate(x, values[x.name]); if (m) found[x.name] = m; });
    if (Object.keys(found).length) {
      setNotice({ type: 'error', text: 'Please correct the highlighted fields.' });
      return showErrors(found);
    }
    busy.current = true;
    setLoading(true);
    setNotice(null);
    try {
      const res = await registerStudent(toPayload(values));
      setValues(empty);
      setErrors({});
      setNotice({ type: 'success', text: `${res.message}. Registration number: ${res.data.registrationNumber}` });
    } catch (err) {
      const data = err.response?.data;
      setNotice({ type: 'error', text: data?.message || 'Could not reach the server. Check your connection and try again.' });
      setTimeout(() => showErrors(Object.fromEntries((data?.errors || []).map((x) => [x.field, x.message]))));
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <p className="hint">Fields marked <span className="req">*</span> are required.</p>
      {sections.map(([title, list]) => (
        <fieldset key={title} disabled={loading}>
          <legend>{title}</legend>
          <div className="grid">
            {list.map((x) => {
              const props = { id: x.name, name: x.name, value: values[x.name], onChange: change,
                required: !x.optional, 'aria-invalid': !!errors[x.name],
                'aria-describedby': errors[x.name] ? `${x.name}-error` : undefined };
              return (
                <div key={x.name} className={x.type === 'textarea' ? 'field wide' : 'field'}>
                  <label htmlFor={x.name}>{x.label} {!x.optional && <span className="req" aria-hidden="true">*</span>}</label>
                  {x.options ? (
                    <select {...props}>
                      <option value="">{x.placeholder}</option>
                      {x.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : x.type === 'textarea' ? (
                    <textarea {...props} rows="4" maxLength="500" placeholder={x.placeholder} />
                  ) : (
                    <input {...props} type={x.type} placeholder={x.placeholder}
                      maxLength={x.type === 'tel' ? 10 : 100}
                      max={x.type === 'date' ? latestBirthDate() : undefined} />
                  )}
                  {errors[x.name] && <span className="error" id={`${x.name}-error`}>{errors[x.name]}</span>}
                </div>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div aria-live="polite">{notice && <p className={`notice ${notice.type}`}>{notice.text}</p>}</div>
      <button className="btn" disabled={loading}>{loading ? 'Registering…' : 'Register student'}</button>
    </form>
  );
}
