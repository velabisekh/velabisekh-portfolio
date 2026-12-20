
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa6'

const email = import.meta.env.VITE_CONTACT_EMAIL
const phone = import.meta.env.VITE_CONTACT_PHONE
const linkedin = import.meta.env.VITE_LINKEDIN_URL
const github = import.meta.env.VITE_GITHUB_URL

function Footer() {
  return (
    <footer className="footer py-4 text-center">
      <div className="container">
        <div className="footer-socials mb-3">
          <a href={`mailto:${email}`} aria-label="Email">
            <FaEnvelope />
          </a>

          <a href={`tel:${phone}`} aria-label="Phone">
            <FaPhone />
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>

        <p className="mb-0">
          © {new Date().getFullYear()} Velabisekh K. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer;