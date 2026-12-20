import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6'
import projects from '../data/projects'

function Projects() {
  return (
    <section id="projects" className="section-padding bg-light">
      <div className="container">
        <div className="section-heading">
          <p className="section-subtitle">WHAT I'VE BUILT</p>
          <h2>Featured Projects</h2>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-6" key={project.title}>
              <div className="project-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h4>{project.title}</h4>
                <p>{project.description}</p>

                <div className="d-flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((technology) => (
                    <span className="skill-badge" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> View on GitHub <FaArrowUpRightFromSquare />
                  </a>
                ) : (
                  <span className="text-muted">
                    Repository link coming soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
