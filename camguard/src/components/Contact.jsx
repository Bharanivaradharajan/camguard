import "/src/styles/contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaUserTie } from "react-icons/fa";

const Contact = () => {
  const leadership = [
    {
      role: "Founder & CEO",
      name: "Mr. R. Aravindhan",
      email: "ceo@camguard.com",
      phone: "+91 9715111930"
    }
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-glow"></div>
      <div className="contact-container">
        
        <div className="contact-header">
          <h4 className="contact-subtitle">Get In Touch</h4>
          <h2 className="contact-title">Contact Our <span className="blue-gradient">Leadership Team</span></h2>
          <p className="contact-description">
            Connect directly with our experts for industrial consultations, 
            technical architecture, or corporate partnerships.
          </p>
        </div>

        <div className="contact-grid">
          {/* General Inquiry Bar - Centered Horizontal Layout */}
          <div className="contact-main-card">
            <div className="main-detail">
              <div className="icon-wrap"><FaMapMarkerAlt /></div>
              <div>
                <label>Our Office</label>
                <p>Chengalpattu, TN</p>
              </div>
            </div>
            <div className="main-detail">
              <div className="icon-wrap"><FaEnvelope /></div>
              <div>
                <label>Email Support</label>
                <p>camguardsolutions2025@gmail.com</p>
              </div>
            </div>
            <div className="main-detail">
              <div className="icon-wrap"><FaPhoneAlt /></div>
              <div>
                <label>24/7 Helpline</label>
                <p>9715111930</p>
              </div>
            </div>
          </div>

          {/* Leadership Directory - Centered Grid */}
          <div className="leadership-stack">
            {leadership.map((member, index) => (
              <div className="leader-card" key={index}>
                <div className="leader-icon">
                  <FaUserTie />
                </div>
                <div className="leader-info">
                  <span className="leader-role">{member.role}</span>
                  <h4 className="leader-name">{member.name}</h4>
                  <div className="leader-links">
                    <a href={`mailto:${member.email}`} className="link-icon"><FaEnvelope /></a>
                    <a href={`tel:${member.phone}`} className="link-icon"><FaPhoneAlt /></a>
                    <a href="#" className="link-icon"><FaLinkedin /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;