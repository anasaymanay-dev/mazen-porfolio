import "./Skills.css";

import skillsData from "../../data/skillsData";
import toolsData from "../../data/toolsData";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container skills-container">
        <div className="skills-left">
          <span>My Skills</span>

          <h2>Creative Skills & Design Experience</h2>

          <p>
            Specialized in building modern visual identities and engaging
            digital experiences.
          </p>

          <div className="progress-wrapper">
            {skillsData.map((skill) => (
              <div key={skill.id} className="skill">
                <div className="skill-top">
                  <h4>{skill.title}</h4>
                  <span>{skill.percentage}%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${skill.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-right">
          {toolsData.map((tool) => (
            <div key={tool.id} className="tool-card">
              <img src={tool.image} alt="" />

              <h4>{tool.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
