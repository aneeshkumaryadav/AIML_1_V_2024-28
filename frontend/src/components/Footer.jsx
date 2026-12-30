import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter, FaYoutube, FaArrowUp } from 'react-icons/fa6';

// Placeholder URLs: replace with your institution's official accounts.
const social = [
  ['Facebook', FaFacebook, 'https://www.facebook.com/'], ['Instagram', FaInstagram, 'https://www.instagram.com/'],
  ['LinkedIn', FaLinkedin, 'https://www.linkedin.com/'], ['X (Twitter)', FaXTwitter, 'https://x.com/'],
  ['YouTube', FaYoutube, 'https://www.youtube.com/'],
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap cols">
        <div><h2>Student Registration Portal</h2>
          <p>A simple and convenient platform for students to submit their personal and academic information online.</p></div>
        <div><h2>Quick navigation</h2>
          <a href="#home">Home</a><a href="#about">About</a><a href="#registration">Student Registration</a><a href="#contact">Contact</a></div>
        <div><h2>Contact</h2>
          <p>Email: aneeshyadavaiml2024@indoreinstitute.com</p><p>Phone: +91 6487591023</p>
          <p>Address: Indore Institute of Science & Technology, opp. IIM, Rau Pithampur Road, Indore</p></div>
        <div><h2>Follow us</h2>
          <div className="social">{social.map(([name, Icon, url]) => (
            <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}><Icon aria-hidden="true" /></a>
          ))}</div></div>
      </div>
      <div className="wrap bottom">
        <span>© 2026 Student Registration Portal. All Rights Reserved.</span>
        <a href="#privacy">Privacy Policy</a><a href="#terms">Terms and Conditions</a>
        <a href="#home" className="top"><FaArrowUp aria-hidden="true" /> Back to Top</a>
      </div>
      <div className="wrap legal">
        <p id="privacy">Privacy Policy: placeholder. Add your institution's policy on how student data is used and stored.</p>
        <p id="terms">Terms and Conditions: placeholder. Add your institution's terms.</p>
      </div>
    </footer>
  );
}
