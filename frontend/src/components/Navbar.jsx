
import { useState } from 'react'
import { FaCode } from 'react-icons/fa6'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    'Home',
    'About',
    'Skills',
    'Experience',
    'Projects',
    'Education',
    'Contact',
  ]

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark portfolio-navbar shadow-sm fixed-top">
      <div className="container">
        <a
          className="navbar-brand fw-bold"
          href="#home"
          onClick={handleNavClick}
        >
          <FaCode className="me-2" />
          Velabisekh
        </a>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="portfolioNavbar"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
          id="portfolioNavbar"
        >
          <ul className="navbar-nav ms-auto">
            {navItems.map((item) => (
              <li className="nav-item" key={item}>
                <a
                  className="nav-link"
                  href={`#${item.toLowerCase()}`}
                  onClick={handleNavClick}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar;