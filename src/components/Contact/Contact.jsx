import "./Contact.css";

import {
  FaFacebookF,
  FaBehance,
} from "react-icons/fa";

import { MdEmail, MdLocationOn } from "react-icons/md";

import { FiPhone } from "react-icons/fi";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container contact-container">
        <div className="contact-left">
          <span>Contact Me</span>

          <h2>Let's Discuss Your Next Project</h2>

          <p>
            Have an idea or project in mind? Feel free to reach out and let's
            create something amazing together.
          </p>

          <div className="contact-info">
            <div className="info-item">
              <MdLocationOn />
              <span>Cairo, Egypt</span>
            </div>

            <div className="info-item">
              <MdEmail />
              <span>zizo.tarek2222@gmail.com</span>
            </div>

            <div className="info-item">
              <FiPhone />
              <span>+201143093188</span>
            </div>
          </div>

          <div className="socials">
            <a href="https://www.behance.net/mazentarek8" target="_blank">
              <FaBehance />
            </a>

            <a
              href="https://www.facebook.com/share/18hyECzyLn/?mibextid=wwXIfr"
              target="_blank"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
