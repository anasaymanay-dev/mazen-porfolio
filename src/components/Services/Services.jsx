import "./Services.css";
import servicesData from "../../data/servicesData";

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-heading">
          <span>Services</span>
          <h2>What I Offer</h2>
        </div>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div className="service-card" key={service}>
              <h3>{service}</h3>

              <p>
                Professional and modern design solutions tailored for your
                business.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
