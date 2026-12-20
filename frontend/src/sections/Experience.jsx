import experience from '../data/experience'

function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">MY PROFESSIONAL JOURNEY</p>
          <h2>Experience</h2>
        </div>

        <div className="timeline">
          {experience.map((job, index) => (
            <div className="experience-card mb-4" key={`${job.company}-${job.period}`}>
              <div className="d-flex flex-wrap justify-content-between gap-2">
                <div>
                  <h4>{job.role}</h4>
                  <h6 className="text-success">{job.company}</h6>
                  <p className="text-muted">{job.location}</p>
                </div>

                <span className="experience-period">{job.period}</span>
              </div>

              <ul>
                {job.responsibilities.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
