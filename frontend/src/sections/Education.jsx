import education from '../data/education'

function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">MY ACADEMIC BACKGROUND</p>
          <h2>Education</h2>
        </div>

        <div className="row g-4">
          {education.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.degree}>
              <div className="education-card h-100">
                <h5>{item.degree}</h5>
                <h6 className="text-success">{item.institution}</h6>
                <p className="text-muted">{item.location}</p>
                <p>{item.period}</p>
                <strong>{item.score}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
