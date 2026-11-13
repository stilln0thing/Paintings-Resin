import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { heroSlides, WA_BASE } from '../data/artworks'
import { useFadeInUp } from '../hooks/useFadeInUp'
import './Home.css'

// --- Hero Carousel ---
function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback((idx) => {
    if (animating) return
    setAnimating(true)
    setCurrent(idx)
    setTimeout(() => setAnimating(false), 700)
  }, [animating])

  useEffect(() => {
    const timer = setInterval(() => {
      goTo((current + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [current, goTo])

  const slide = heroSlides[current]

  return (
    <section className="hero" aria-label="Hero carousel">
      {/* Background images */}
      {heroSlides.map((s, i) => (
        <div
          key={s.id}
          className={`hero__bg ${i === current ? 'hero__bg--active' : ''}`}
          style={{ backgroundImage: `url(${s.image})` }}
          aria-hidden={i !== current}
        />
      ))}

      {/* Overlay */}
      <div className="hero__overlay" />

      {/* Content */}
      <div className="container hero__content">
        <div className="hero__tag fade-in-up visible">
          <span className="hero__tag-dot" /> {slide.tag}
        </div>
        <h1 key={`title-${current}`} className="text-display hero__headline">
          {slide.title}<br />
          <em>{slide.subtitle}</em>
        </h1>
        <p key={`sub-${current}`} className="hero__sub fade-in-up visible delay-2">
          Where pigment meets patience. Where texture tells a story.
        </p>
        <div className="hero__ctas fade-in-up visible delay-3">
          <Link to="/paintings" className="btn btn-primary">
            View Paintings
          </Link>
          <Link to="/resin-work" className="btn btn-secondary">
            Explore Resin Art
          </Link>
        </div>
      </div>

      {/* Slide dots */}
      <div className="hero__dots" role="tablist" aria-label="Carousel navigation">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={i === current}
            aria-label={`Slide ${i + 1}`}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

// --- Featured Card ---
function FeaturedCard({ item, index }) {
  return (
    <article className={`featured-card card fade-in-up delay-${index + 1}`}>
      <div className="featured-card__img-wrap">
        <img
          src={item.image}
          alt={item.title}
          className="featured-card__img"
          loading="lazy"
        />
        <span className="featured-card__badge">{item.tag}</span>
      </div>
      <div className="featured-card__body">
        <p className="featured-card__cat text-small text-gold">{item.category}</p>
        <h3 className="featured-card__title text-h3">{item.title}</h3>
        <div className="featured-card__actions">
          <Link to={item.link} className="btn btn-outline-gold btn-sm">View More</Link>
          <a
            href={`${WA_BASE}${item.waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ocean btn-sm"
          >
            Inquire
          </a>
        </div>
      </div>
    </article>
  )
}

// --- Process Step ---
function ProcessStep({ number, icon, title, body, delay }) {
  return (
    <div className={`process__step fade-in-up delay-${delay}`}>
      <div className="process__step-icon">{icon}</div>
      <div className="process__step-num">{number}</div>
      <h3 className="process__step-title text-h3">{title}</h3>
      <p className="process__step-body text-body">{body}</p>
    </div>
  )
}

// --- Home Page ---
export default function Home() {
  const pageRef = useFadeInUp()

  return (
    <div ref={pageRef} className="page-enter">
      {/* Hero */}
      <HeroCarousel />

      {/* ---- Featured ---- */}
      {/* <section className="section featured" aria-labelledby="featured-heading">
        <div className="container">
          <div className="featured__header fade-in-up">
            <span className="section-label">Top Picks</span>
            <h2 id="featured-heading" className="text-h1">Handpicked Highlights</h2>
            <div className="divider" />
            <p className="text-body text-soft featured__sub">
              A curated selection of our most-loved originals — from canvas to coaster.
            </p>
          </div>
          <div className="featured__grid">
            {featuredItems.map((item, i) => (
              <FeaturedCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <div className="featured__footer fade-in-up">
            <Link to="/paintings" className="btn btn-outline-gold">All Paintings</Link>
            <Link to="/resin-work" className="btn btn-ocean">All Resin Work</Link>
          </div>
        </div>
      </section> */}

      {/* ---- Process / About ---- */}
      <section className="section process" aria-labelledby="process-heading">
        <div className="process__bg-deco" aria-hidden="true" />
        <div className="container">
          <div className="process__intro fade-in-up">
            <span className="section-label" style={{ color: 'var(--gold-light)' }}>The Making</span>
            <h2 id="process-heading" className="text-h1" style={{ color: 'var(--white)' }}>
              Art Born From Intention
            </h2>
            <div className="divider" />
          </div>

          <div className="process__steps">
            <ProcessStep
              number="01"
              icon="🎨"
              title="Craft"
              body="We begin with premium gallery-wrapped canvases and artist-grade pigments. Every sketch, every stroke is intentional — rooted in emotion."
              delay={1}
            />
            <ProcessStep
              number="02"
              icon="🌊"
              title="Pour"
              body="Crystal-clear epoxy resin is hand-poured in layers, blending pigments live to create organic flows, cells, and depth that no machine can replicate."
              delay={2}
            />
            <ProcessStep
              number="03"
              icon="✨"
              title="Cure"
              body="Pieces cure over 48–72 hours in a controlled environment, achieving a glass-like finish that magnifies color and captures light beautifully."
              delay={3}
            />
            <ProcessStep
              number="04"
              icon="📦"
              title="Deliver"
              body="Carefully packaged in branded boxes with a certificate of authenticity, each creation arrives ready to adorn your space."
              delay={4}
            />
          </div>

          {/* Split image panel */}
          <div className="process__split fade-in-up">
            <div className="process__split-img">
              <img
                src="/favicon.jpeg"
                alt="Artist pouring resin over a canvas"
                loading="lazy"
              />
              <div className="process__split-img-overlay" />
            </div>
            <div className="process__split-text glass">
              <span className="section-label" style={{ color: 'var(--gold)' }}>About Bhavna</span>
              <h3 className="text-h2" style={{ color: 'var(--ocean)', marginBottom: '1rem' }}>
                A Studio Born From Stillness
              </h3>
              <p className="text-body" style={{ color: 'var(--charcoal-soft)', marginBottom: '1.5rem' }}>
                Bhavna Creations started in a quiet corner of a sunlit room — where curiosity met epoxy resin for the first time. What began as a meditative hobby became a living art practice, blending fine-art sensibility with the raw, unpredictable beauty of fluid mediums.
              </p>
              <p className="text-body" style={{ color: 'var(--charcoal-soft)', marginBottom: '2rem' }}>
                Today, every thali, coaster, canvas, and hamper carries that same spirit — crafted slowly, poured with love, and finished to a standard that lasts a lifetime.
              </p>
              <a
                href={`${WA_BASE}${encodeURIComponent("Hi Bhavna! I'd love to learn more about commissioning a custom piece.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Commission a Custom Piece
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---- CTA Banner ---- */}
      {/* <section className="cta-banner section" aria-labelledby="cta-heading">
        <div className="container cta-banner__inner">
          <div className="cta-banner__text fade-in-up">
            <span className="section-label">Limited Slots Available</span>
            <h2 id="cta-heading" className="text-h1">Your Vision, Poured into Reality.</h2>
            <p className="text-body text-soft">
              Commission a one-of-a-kind piece tailored to your space, palette, and soul. Slots fill fast — reach out today.
            </p>
          </div>
          <div className="cta-banner__actions fade-in-up delay-2">
            <a
              href={`${WA_BASE}${encodeURIComponent("Hi Bhavna! I'd like to commission a custom artwork.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Start a Commission
            </a>
            <Link to="/paintings" className="btn btn-outline-gold">Browse Gallery</Link>
          </div>
        </div>
      </section> */}
    </div>
  )
}
