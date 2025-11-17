import React from 'react'

const skills = ['HTML & CSS', 'JavaScript (ES6+)', 'React', 'Git & GitHub', 'Problem solving']

export default function Skills() {
  return (
    <section id="skills" className="card">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((s, i) => (
          <li key={i} className="skill">{s}</li>
        ))}
      </ul>
    </section>
  )
}
