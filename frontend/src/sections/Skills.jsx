import skills from '../data/skills'

function Skills() {
  return (
    <section id="skills" className="section-padding bg-light">
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">MY TECHNICAL TOOLKIT</p>
          <h2>Skills & Technologies</h2>
        </div>

        <div className="row g-4">
          {skills.map((group) => (
            <div className="col-md-6 col-lg-4" key={group.category}>
              <div className="skill-card h-100">
                <h5>{group.category}</h5>

                <div className="d-flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span className="skill-badge" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
