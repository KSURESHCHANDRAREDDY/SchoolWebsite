import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const menu = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Culture', to: '/culture' },
  { label: 'Careers', to: '/careers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Contact Us', to: '/contact' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const toggleMenu = () => setOpen(!open)

  return (
    <>
      <nav className="navbar">
        <div className="container navbar__inner">
          {/* Mobile-only Admissions CTA (left) */}
          <NavLink to="/admissions" className="nav__admission-mobile">
            Admissions
          </NavLink>

          {/* Navigation Links */}
          <ul className={`nav ${open ? 'open' : ''}`} id="site-nav" onClick={() => setOpen(false)}>
            {menu.map((m, i) => (
              <li key={i} className="nav__item">
                <NavLink
                  to={m.to}
                  end={m.to === '/'}
                  className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                >
                  {m.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger (right aligned) */}
          <button
            className="nav__toggle"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={toggleMenu}
          >
            ☰
          </button>
        </div>
        {/* Overlay for mobile to close menu when clicking outside */}
        {open && <div className="nav__overlay" onClick={() => setOpen(false)} />}
      </nav>
    </>
  )
}
