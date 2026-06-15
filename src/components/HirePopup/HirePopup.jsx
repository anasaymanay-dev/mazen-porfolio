import "./HirePopup.css";

export default function HirePopup({ closePopup }) {
  return (
    <div className="popup-overlay" onClick={closePopup}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <h2>Hire Me</h2>

        <input type="text" placeholder="Your Name" />

        <input type="email" placeholder="Your Email" />

        <select>
          <option>Budget</option>
          <option>$100 - $300</option>
          <option>$300 - $500</option>
          <option>$500 - $1000</option>
          <option>$1000+</option>
        </select>

        <textarea rows="5" placeholder="Project Details" />

        <button className="send-btn">Send Request</button>
      </div>
    </div>
  );
}
