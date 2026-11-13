import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--open' : ''}`}>
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <img
            src="/favicon.svg"
            alt="Bhavna Creations"
            className="navbar__logo-img"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links hide-mobile" aria-label="Primary navigation">
          <NavLink to="/"           end className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>Home</NavLink>
          <NavLink to="/paintings"      className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>Paintings</NavLink>
          <NavLink to="/resin-work"     className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>Resin Work</NavLink>
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/919451024453?text=Hello!%20I%27d%20like%20to%20inquire%20about%20a%20commission."
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm navbar__cta hide-mobile"
        >
          Commission a Piece
        </a>

        {/* Hamburger */}
        <button
          className="navbar__hamburger show-mobile"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span className={`bar ${menuOpen ? 'bar--open' : ''}`} />
          <span className={`bar ${menuOpen ? 'bar--open' : ''}`} />
          <span className={`bar ${menuOpen ? 'bar--open' : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <nav className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`} aria-label="Mobile navigation">
        <img src="/bc-logo.jpg" alt="Bhavna Creations" className="navbar__drawer-logo" />
        <NavLink to="/"           end   className="navbar__drawer-link" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/paintings"        className="navbar__drawer-link" onClick={() => setMenuOpen(false)}>Canvas &amp; Texture</NavLink>
        <NavLink to="/resin-work"       className="navbar__drawer-link" onClick={() => setMenuOpen(false)}>Pours &amp; Petals</NavLink>
        <a
          href="https://wa.me/919451024453?text=Hello!%20I%27d%20like%20to%20inquire%20about%20a%20commission."
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
          style={{ marginTop: '1rem' }}
          onClick={() => setMenuOpen(false)}
        >
          Commission a Piece
        </a>
      </nav>
    </header>
  )
}
