import "/src/styles/whyChooseUs.css";
import {
  FaUserShield,
  FaTools,
  FaHistory,
  FaMicrochip,
  FaHeadset,
  FaCheckCircle,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaUserShield />,
    title: "Trusted Security",
    text: "We prioritize your safety with certified equipment and highly secure system configurations.",
  },
  {
    icon: <FaTools />,
    title: "Professional Installation",
    text: "Our technicians ensure neat, weather-proof, and strategic hardware placement for maximum coverage.",
  },
  {
    icon: <FaHistory />,
    title: "Reliable Support",
    text: "Ongoing maintenance and 24/7 technical assistance to ensure your uptime never drops.",
  },
  {
    icon: <FaMicrochip />,
    title: "Advanced Technology",
    text: "Utilizing the latest AI-motion detection and high-resolution optical hardware.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Quality Products",
    text: "We only use industry-leading brands tested for durability and long-term performance.",
  },
  {
    icon: <FaHeadset />,
    title: "Tailored Consultations",
    text: "Custom security plans designed specifically for your home, office, or industrial layout.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why" id="why">
      <div className="why-glow-bottom"></div>
      <div className="why-container">
        <div className="why-header">
          <h4 className="why-subtitle">Why Choose CamGuard</h4>
          <h2 className="why-title">
            Your Safety is Our <span className="blue-gradient">Top Priority</span>
          </h2>
        </div>

        <div className="why-grid">
          {reasons.map((item, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon-box">{item.icon}</div>
              <div className="why-info">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;