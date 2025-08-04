import React from 'react';
import './Skills.css';

const skills = [
  { group: 'Programming', items: ['Python', 'C++', 'Java'] },
  { group: 'Core CS', items: ['Data Structures', 'Algorithms', 'OOP', 'OS', 'DBMS'] },
  { group: 'ML/AI', items: ['ANN', 'Deep Learning', 'GenAI', 'scikit-learn', 'Model Evaluation'] },
  { group: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'Flask', 'React.js', 'Node.js', 'Express.js'] },
  { group: 'Backend', items: ['MySQL', 'REST APIs', 'Authentication', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'VS Code', 'WSL/Linux'] },
  { group: 'Soft Skills', items: ['Problem-solving', 'Team Collaboration', 'Communication', 'Adaptability'] },
];

const Skills = () => {
  return (
    <div className="skills-container">
      <h2>Skills</h2>
      <div className="skills-list">
        {skills.map((cat, idx) => (
          <div className="skills-group" key={idx}>
            <h3>{cat.group}</h3>
            <ul>
              {cat.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills; 