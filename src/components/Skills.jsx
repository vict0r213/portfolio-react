import React from 'react';
import '../styles/Skills.css';

function Skills() {
  const habilidades = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Git",
    "PHP",
    "MySQL",
    "Responsividade",
    "UI/UX Design"
  ];

  return (
    <section id="habilidades" className="skills-section">
      <div className="skills-container">
        <h2>Habilidades</h2>
        <div className="skills-grid">
          {habilidades.map((habilidade, index) => (
            <span key={index} className="skill-badge">
              {habilidade}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
