import "/src/styles/services.css";
import { 
  FaCogs, 
  FaShieldAlt, 
  FaNetworkWired, 
  FaFingerprint, 
  FaBell,
  FaLaptopCode,
  FaMicrochip
} from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";

const servicesData = [
  {
    icon: <MdOutlineSecurity />,
    title: "CCTV Surveillance",
    description: "Advanced high-definition camera systems with remote mobile monitoring for 24/7 peace of mind.",
  },
  {
    icon: <FaNetworkWired />,
    title: "Secure Networking",
    description: "Professional networking solutions for offices and homes to ensure fast, stable, and secure connectivity.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Door Access Control",
    description: "Smart electronic locks and entry management systems to secure your private premises.",
  },
  {
    icon: <FaFingerprint />,
    title: "Biometric Attendance",
    description: "Reliable fingerprint and facial recognition systems for accurate staff time-tracking and security.",
  },
  {
    icon: <FaBell />,
    title: "Safety Alarms",
    description: "Intelligent intrusion detection and fire alarm systems that alert you instantly during emergencies.",
  },
  {
    icon: <FaLaptopCode />, 
    title: "Laptop & System Services",
    description: "Comprehensive chip-level hardware repair, OS optimization, and performance upgrades for all major laptop and PC brands.",
  },
  {
    icon: <FaMicrochip />,
    title: "Hardware Upgrades",
    description: "Speed up your workflow with SSD installations, RAM expansions, and thermal paste servicing to prevent system overheating.",
  },
  {
    icon: <FaCogs />,
    title: "Maintenance & Support",
    description: "Long-term technical support and system health checks to keep your security hardware running smoothly.",
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services-container">
        <h4 className="services-subtitle">Expertise</h4>
        <h2 className="services-title">
          Security & IT Solutions for <span className="blue-gradient">Every Environment</span>
        </h2>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;