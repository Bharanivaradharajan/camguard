import "/src/styles/hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-text-wrapper">
          <h1 className="hero-title">Camguard Solutions</h1>
          <h2 className="hero-tagline">
            Securing Homes & Businesses with <span className="highlight">Smart Technology</span>
          </h2>
          <p className="hero-description">
            We provide CCTV, biometrics, alarms, networking, 
            and system solutions with reliable installation and support.
          </p>
          <div className="hero-cta-group">
            <button className="hero-button primary">Get Started</button>
            <button className="hero-button secondary">Our Work</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;