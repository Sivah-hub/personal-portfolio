import React from 'react'

const hobbies = [
  { title: 'Coding', desc: 'Building small React apps and learning new frameworks.' },
  { title: 'Photography', desc: 'Capturing landscapes and editing photos.' },
  { title: 'Reading', desc: 'Tech books and sci-fi novels.' },
]

export default function Hobbies() {
  return (
    <section id="hobbies" className="card">
      <h2>Hobbies & Interests</h2>
      <ul className="hobby-list">
        {hobbies.map((h, i) => (
          <li key={i} className="hobby">
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
