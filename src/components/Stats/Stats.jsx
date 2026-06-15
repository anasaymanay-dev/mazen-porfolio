import "./Stats.css";
import statsData from "../../data/statsData";

export default function Stats() {
  return (
    <section className="stats">
      <div className="container stats-container">
        {statsData.map((item) => (
          <div className="stat-card" key={item.id}>
            <h2>{item.number}</h2>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
