import { useState } from 'react'
import { resinProducts, WA_BASE } from '../data/artworks'
import { useFadeInUp } from '../hooks/useFadeInUp'
import './ResinWork.css'

const CATEGORIES = ['All', 'Thalis', 'Coasters', 'Hampers', 'Decor']

function FilterChips({ active, onChange }) {
  return (
    <div className="filter-chips" role="group" aria-label="Filter resin products by category">
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          id={`filter-${cat.toLowerCase()}`}
          className={`filter-chip ${active === cat ? 'filter-chip--active' : ''}`}
          onClick={() => onChange(cat)}
          aria-pressed={active === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

function ResinCard({ product }) {
  const waMsg = encodeURIComponent(
    `Hi Bhavna! I'm interested in the "${product.title}". Could you share more details?`
  )

  return (
    <article className="resin-card fade-in-up" aria-label={product.title}>
      <div className="resin-card__img-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="resin-card__img"
          loading="lazy"
        />

        {/* Glow overlay on hover */}
        <div className="resin-card__glow" aria-hidden="true" />

        {/* Hover action panel */}
        <div className="resin-card__hover-panel">
          <h3 className="resin-card__hover-title">{product.title}</h3>
          <a
            href={`${WA_BASE}${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm resin-card__inquiry-btn"
            onClick={e => e.stopPropagation()}
          >
            Order Inquiry
          </a>
        </div>
      </div>

      <div className="resin-card__body">
        <div className="resin-card__meta">
          <span className="resin-card__cat">{product.category}</span>
        </div>
        <h3 className="resin-card__title">{product.title}</h3>
        <p className="resin-card__desc text-small text-soft">{product.description}</p>
        <div className="resin-card__purchase">
          <span className="resin-card__price">{product.price}</span>
          <span className="resin-card__availability">{product.availability}</span>
        </div>
        <a
          href={`${WA_BASE}${waMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-gold btn-sm resin-card__link"
        >
          Inquire on WhatsApp
        </a>
      </div>
    </article>
  )
}

export default function ResinWork() {
  const [activeFilter, setActiveFilter] = useState('All')
  const pageRef = useFadeInUp()

  const filtered = activeFilter === 'All'
    ? resinProducts
    : resinProducts.filter(p => p.category === activeFilter)

  return (
    <div ref={pageRef} className="page-enter resin-page">
      {/* Page Header */}
      <header className="page-header resin-page-header">
        <div className="page-header__bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1486401899868-87e8d0c90f9c?w=1600&q=80&auto=format')"
        }} />
        <div className="page-header__overlay resin-page-header__overlay" />
        <div className="container page-header__content">
          <span className="section-label fade-in-up visible" style={{ color: 'var(--gold-light)' }}>
            Handcrafted Resin
          </span>
          <h1 className="text-display fade-in-up visible delay-1" style={{ color: 'var(--white)' }}>
            Pours &amp; Petals
          </h1>
          <div className="divider fade-in-up visible delay-2" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
          <p className="page-header__sub fade-in-up visible delay-3">
            Ocean-inspired thalis, bespoke coasters, pressed-petal keychains, and curated festive hampers — all poured with love.
          </p>
        </div>
      </header>

      {/* Filter + Grid */}
      <section className="section resin-gallery" aria-labelledby="resin-gallery-heading">
        <div className="container">
          <div className="resin-gallery__header fade-in-up">
            <div>
              <h2 id="resin-gallery-heading" className="text-h2" style={{ color: 'var(--ocean)' }}>
                Browse the Collection
              </h2>
              <p className="text-small text-soft" style={{ marginTop: '0.4rem' }}>
                {filtered.length} piece{filtered.length !== 1 ? 's' : ''} in <strong>{activeFilter}</strong>
              </p>
            </div>
            <FilterChips active={activeFilter} onChange={setActiveFilter} />
          </div>

          {/* Product Grid */}
          <div className={`resin-grid ${filtered.length === 0 ? 'resin-grid--empty' : ''}`}>
            {filtered.length > 0 ? (
              filtered.map(product => (
                <ResinCard key={product.id} product={product} />
              ))
            ) : (
              <div className="resin-empty" aria-live="polite">
                <span className="resin-empty__icon">🫧</span>
                <p>No items in this category yet — check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hampers Highlight */}
      <section className="section hampers-highlight" aria-labelledby="hampers-heading">
        <div className="container hampers-highlight__inner">
          <div className="hampers-highlight__img-wrap fade-in-up">
            <img
              src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=85&auto=format"
              alt="Festive gift hamper with resin decor items"
              className="hampers-highlight__img"
              loading="lazy"
            />
            <div className="hampers-highlight__img-badge">
              <span className="text-gold">★</span> Festival Favourite
            </div>
          </div>
          <div className="hampers-highlight__text fade-in-up delay-2">
            <span className="section-label">Gifting &amp; Hampers</span>
            <h2 id="hampers-heading" className="text-h1" style={{ color: 'var(--ocean)' }}>
              The Perfect Artisanal Gift
            </h2>
            <div className="divider" />
            <p className="text-body text-soft" style={{ marginBottom: '1rem' }}>
              Curate a custom hamper for Diwali, Rakshabandhan, weddings, baby showers, or simply as a heartfelt token of love. Each hamper is assembled by hand and packaged in a branded gift box.
            </p>
            <ul className="hampers-highlight__perks">
              <li>✦ Personalised name & message tags</li>
              <li>✦ Mix &amp; match items to suit your budget</li>
              <li>✦ Pan-India delivery available</li>
              <li>✦ Bulk orders welcome</li>
            </ul>
            <a
              href={`${WA_BASE}${encodeURIComponent("Hi! I'd like to build a custom gift hamper. Can you help me?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ marginTop: '1.75rem' }}
            >
              Build a Custom Hamper
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
