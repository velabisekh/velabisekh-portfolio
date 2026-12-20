import { FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa6'

const linkedin = import.meta.env.VITE_LINKEDIN_URL
const github = import.meta.env.VITE_GITHUB_URL

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-8">
            <p className="hero-subtitle">HELLO, I'M</p>

            <h1 className="hero-title">
              Velabisekh K
            </h1>

            <h2 className="hero-role">
              Data Engineer | PostgreSQL Developer | Python Backend Developer
            </h2>

            <p className="hero-description">
              I build reliable data pipelines, work with databases,
              and develop Python-based backend applications.
              Currently focused on growing my expertise in Data Science
              and Data Analytics.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#projects" className="btn btn-success btn-lg">
                Explore My Work
              </a>

              <a href="#contact" className="btn btn-outline-success btn-lg">
                Contact Me
              </a>
            </div>

            <div className="hero-socials mt-4">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>

            <a href="#about" className="scroll-link mt-5">
              <FaArrowDown /> Scroll to explore
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
