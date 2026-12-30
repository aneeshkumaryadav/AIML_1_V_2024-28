import { useEffect, useState } from 'react';
import Navbar, { links } from './components/Navbar';
import StudentForm from './components/StudentForm';
import Footer from './components/Footer';

export default function App() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = links.filter(([id]) => document.getElementById(id).getBoundingClientRect().top <= 120);
      setActive(atEnd ? 'contact' : passed.at(-1)?.[0] || 'home');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <Navbar active={active} />
      <main>
        <section id="home" className="hero"><div className="wrap">
          <h1>Student Registration Portal</h1>
          <p>Submit your personal, academic and address details to register with your college.</p>
          <a href="#registration" className="btn">Register Now</a>
        </div></section>
        <section id="about" className="wrap block">
          <h2>About</h2>
          <p>Fill in one form, check any highlighted fields and submit. Keep your registration number, date of birth and contact details ready.</p>
        </section>
        <section id="registration" className="wrap block">
          <h2>Registration</h2>
          <StudentForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
