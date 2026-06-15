import "./About.css";
import aboutImage from '../../assets/images/hero.jpg'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-container">
        <div className="about-image">
          {/* حط صورتك هنا */}

          <div className="image-wrapper">
            <img src={aboutImage} alt="" />
          </div>
        </div>

        <div className="about-content">
          <span>About Me</span>

          <h2>Passionate Graphic Designer</h2>

          <p>
            I create modern visual identities, social media campaigns, print
            materials and digital experiences that help brands stand out and
            communicate effectively.
          </p>

          <div className="about-info">
            <div className="info-card">
              <h4>Location</h4>
              <p>Cairo, Egypt</p>
            </div>

            <div className="info-card">
              <h4>Experience</h4>
              <p>5+ Years</p>
            </div>

            <div className="info-card">
              <h4>Languages</h4>
              <p>Arabic, English</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
