import "/src/styles/testimonials.css";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const testimonialsData = [
  {
    name: "Rithvik Kumar",
    role: "House Owner",
    feedback:
      "Installed 2mp Bullet Camera with Color -IP cameras at my Home. The installation was incredibly neat, and the mobile app view is crystal clear. Highly recommend CamGuard!",
    stars: 5,
  },
  {
    name: "Anita",
    role: "Hotel Pasiyaaru-Owner",
    feedback:
      "Best CCTV service in the city. They helped us servicing our CCTV surveillance. I feel much safer knowing I can monitor everything from my phone.",
    stars: 5,
  },
  {
    name: "Ayyanarappan",
    role: "Hotel Ayyanar Mess-Owner",
    feedback:
      "Very good work. Installation was clean and on time. Camera quality super. Highly satisfied.",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <h4 className="testimonials-subtitle">Success Stories</h4>
          <h2 className="testimonials-title">
            Trusted by <span className="blue-gradient">Hundreds of Clients</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonialsData.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="card-top">
                <FaQuoteLeft className="quote-icon" />
                <div className="stars">
                  {[...Array(item.stars)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>

              <p className="testimonial-text">"{item.feedback}"</p>

              <div className="testimonial-user">
                <div className="user-avatar">
                  {item.name.charAt(0)}
                </div>
                <div className="user-info">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;