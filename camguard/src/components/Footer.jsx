import "/src/styles/footer.css";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaShieldAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <FaShieldAlt className="footer-logo-icon" />
              <h3>CamGuard <span>Solutions</span></h3>
            </div>
            <p className="footer-tagline">
              Providing professional CCTV, networking, and security solutions 
              since 2018. Your safety is our mission.
            </p>
            <div className="footer-socials">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedin /></a>
              <a href="#"><FaInstagram /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/hero">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">CCTV Installation</a></li>
              <li><a href="#services">Biometric Systems</a></li>
              <li><a href="#services">Networking</a></li>
              <li><a href="#services">Safety Alarms</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Subscribe to get security tips and updates.</p>
            <form className="footer-form">
              <input type="email" placeholder="Email Address" />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CamGuard Solutions. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;