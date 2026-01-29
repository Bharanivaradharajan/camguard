import "/src/styles/about.css";

const About = () => {
  return (
    <section className="about full-screen" id="about">
      <div className="about-glow-top"></div>
      
      <div className="about-container">
        {/* Left Content */}
        <div className="about-text">
          <h4 className="about-subtitle">The CamGuard Story</h4>
          <h2 className="about-title">
            Smart Security & <span className="blue-gradient">Networking Solutions</span>
          </h2>

          <p className="about-description">
            At CamGuard Solutions, we specialize in delivering smart security for 
            homes, offices, shops, apartments, and industries. We focus on 
            high-quality products, neat installations, and long-term support 
            to ensure your systems work smoothly 24/7.
          </p>

          <div className="about-services-grid">
            <div className="service-tag">CCTV Surveillance</div>
            <div className="service-tag">Door Access Control</div>
            <div className="service-tag">Biometric Attendance</div>
            <div className="service-tag">Safety Alarms</div>
            <div className="service-tag">Secure Networking</div>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Reliable Support</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Professional Installation</span>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="about-visual-layout">
          <div className="visual-box highlight-box">
             <span className="box-tag">Trusted Service</span>
             <h3>Tailored to Your Budget</h3>
             <p>Whether it's a complete business setup or a simple home installation, we provide solutions that match your specific needs.</p>
          </div>
          
          <div className="visual-box secondary-box">
             <span className="box-tag">Our Goal</span>
             <p>To help you stay protected with advanced technology and seamless integration across all your properties.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;