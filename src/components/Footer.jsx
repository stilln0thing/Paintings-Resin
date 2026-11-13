import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      {/* Newsletter Band */}
      {/* <div className="footer__newsletter">
        <div className="container footer__newsletter-inner">
          <div className="footer__newsletter-text">
            <span className="section-label">Stay Inspired</span>
            <h2 className="text-h3">New creations, delivered to your inbox.</h2>
          </div>
          <form
            className="footer__newsletter-form"
            onSubmit={e => { e.preventDefault(); e.target.reset() }}
          >
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Your email address"
              required
              className="footer__newsletter-input"
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div> */}

      {/* Main Footer */}
      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src="/bc-logo.jpg" alt="Bhavna Creations" className="footer__logo-img" />
            </div>
            <p className="footer__tagline">
              Every piece is poured with intention — born from the interplay of pigment, light, and patience.
            </p>
            {/* Social Icons */}
            <div className="footer__socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer__social-link">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
                <span>Instagram</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer__social-link">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://wa.me/919451024453?text=Hi!%20I%27d%20love%20to%20inquire%20about%20your%20handcrafted%20artwork."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer__social-link footer__social-link--wa"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="footer__col">
            <h3 className="footer__col-title">Explore</h3>
            <ul className="footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/paintings">Canvas &amp; Texture</Link></li>
              <li><Link to="/resin-work">Pours &amp; Petals</Link></li>
            </ul>
          </div>

          {/* Commission */}
          <div className="footer__col">
            <h3 className="footer__col-title">Commission</h3>
            <ul className="footer__links">
              <li>
                <a href="https://wa.me/919451024453?text=I%20would%20like%20to%20commission%20a%20custom%20painting." target="_blank" rel="noopener noreferrer">Custom Paintings</a>
              </li>
              <li>
                <a href="https://wa.me/919451024453?text=I%20would%20like%20to%20commission%20a%20resin%20piece." target="_blank" rel="noopener noreferrer">Resin Pieces</a>
              </li>
              <li>
                <a href="https://wa.me/919451024453?text=I%27m%20interested%20in%20a%20gift%20hamper." target="_blank" rel="noopener noreferrer">Gift Hampers</a>
              </li>
              <li>
                <a href="https://wa.me/919451024453" target="_blank" rel="noopener noreferrer">Bulk Orders</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__col-title">Contact</h3>
            <ul className="footer__links">
              <li>
                <a href="https://wa.me/919451024453" target="_blank" rel="noopener noreferrer">+91 94510 24453</a>
              </li>
              <li>
                <span className="footer__info">India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="container footer__bottom">
          <p className="text-small" style={{ color: 'rgba(255,255,255,0.4)' }}>
            © {year} Bhavna Creations. All rights reserved. Handcrafted with ♥
          </p>
          <p className="text-small" style={{ color: 'rgba(255,255,255,0.3)' }}>
            Each piece is unique — just like you.
          </p>
        </div>
      </div>
    </footer>
  )
}
