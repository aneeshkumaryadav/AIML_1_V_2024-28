import { useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';
export const links = [['home', 'Home'], ['about', 'About'], ['registration', 'Registration'], ['contact', 'Contact']];

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#home" className="brand">Student Registration Portal</a>
        <button className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <FaXmark /> : <FaBars />}</button>
        <nav id="nav-links" className={open ? 'links open' : 'links'}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              aria-current={active === id ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
