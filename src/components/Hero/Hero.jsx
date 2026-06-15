import "./Hero.css";

import heroImage from "../../assets/images/hero.jpg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">Hello There 👋</span>

          <h1>
            I'm
            <span>Mazen Tarek</span>
          </h1>

          <h2>Graphic Designer & Creative Thinker</h2>

          <p>
            Creating meaningful visual experiences through branding, design
            systems, social media creatives and digital products.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">View Projects</button>

            <button className="btn-outline">Let's Talk</button>
          </div>
        </div>

        <div className="hero-image">
          <div className="circle-bg"></div>

          <img src={heroImage} alt="" />

          <div className="floating-card card-1">150+ Projects</div>

          <div className="floating-card card-2">5+ Years</div>
        </div>
      </div>
    </section>
  );
}
