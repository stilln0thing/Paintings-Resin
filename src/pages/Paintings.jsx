import { useState, useCallback } from 'react'
import { paintings, WA_BASE } from '../data/artworks'
import { useFadeInUp } from '../hooks/useFadeInUp'
import './Paintings.css'

function Lightbox({ painting, onClose }) {
  if (!painting) return null

  const waMsg = encodeURIComponent(
    `Hi Bhavna! I'm interested in "${painting.title}" (${painting.dimensions}). Could you tell me more?`
  )

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing: ${painting.title}`}
      onClick={onClose}
    >
      <div className="lightbox__panel" onClick={e => e.stopPropagation()}>
        <button
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          ✕
        </button>
        <div className="lightbox__img-wrap">
          <img
            src={painting.image}
            alt={painting.title}
            className="lightbox__img"
          />
        </div>
        <div className="lightbox__info">
          <span className="section-label">Original Artwork</span>
          <h2 className="text-h2 lightbox__title">{painting.title}</h2>
          <div className="divider" />
          <dl className="lightbox__meta">
            <dt>Dimensions</dt>
            <dd>{painting.dimensions}</dd>
            <dt>Availability</dt>
            <dd>
              <span className="lightbox__avail">{painting.availability}</span>
            </dd>
            <dt>Price</dt>
            <dd className="lightbox__price">{painting.price}</dd>
          </dl>
          <a
            href={`${WA_BASE}${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary lightbox__cta"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            Inquire About This Piece
          </a>
        </div>
      </div>
    </div>
  )
}

function PaintingCard({ painting, onClick }) {
  return (
    <article
      className="painting-card fade-in-up"
      onClick={() => onClick(painting)}
      role="button"
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && onClick(painting)}
      aria-label={`View ${painting.title}`}
    >
      <div className="painting-card__img-wrap">
        <img
          src={painting.image}
          alt={painting.title}
          className="painting-card__img"
          loading="lazy"
        />
        <div className="painting-card__overlay">
          <div className="painting-card__overlay-inner">
            <span className="painting-card__view-icon">⊕</span>
            <h3 className="painting-card__title">{painting.title}</h3>
            <p className="painting-card__dims">{painting.dimensions}</p>
            <p className="painting-card__details">
              {painting.price} · {painting.availability}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Paintings() {
  const [selected, setSelected] = useState(null)
  const pageRef = useFadeInUp()

  const openLightbox  = useCallback(p => setSelected(p), [])
  const closeLightbox = useCallback(() => setSelected(null), [])

  return (
    <div ref={pageRef} className="page-enter paintings-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="page-header__bg" style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?w=1600&q=80&auto=format')"
        }} />
        <div className="page-header__overlay" />
        <div className="container page-header__content">
          <span className="section-label fade-in-up visible">Fine Art</span>
          <h1 className="text-display fade-in-up visible delay-1" style={{ color: 'var(--white)' }}>
            Canvas &amp; Texture
          </h1>
          <div className="divider fade-in-up visible delay-2" style={{ background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
          <p className="page-header__sub fade-in-up visible delay-3">
            Original paintings, 3D coin canvases, and textured fine art — each a one-of-a-kind creation handcrafted in our studio.
          </p>
        </div>
      </header>

      {/* Gallery */}
      <section className="section gallery-section" aria-label="Paintings gallery">
        <div className="container">
          <div className="gallery-intro fade-in-up">
            <div className="gallery-count text-small text-gold">
              {paintings.length} Original Works
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="masonry-grid" role="list">
            {paintings.map(p => (
              <PaintingCard key={p.id} painting={p} onClick={openLightbox} />
            ))}
          </div>
        </div>
      </section>

      {/* Commission CTA */}
      <section className="section paintings-cta" aria-labelledby="paintings-cta-heading">
        <div className="container paintings-cta__inner">
          <div className="fade-in-up">
            <span className="section-label">Custom Commission</span>
            <h2 id="paintings-cta-heading" className="text-h1" style={{ color: 'var(--ocean)' }}>
              Can't Find What You Envision?
            </h2>
            <p className="text-body text-soft" style={{ maxWidth: 480, margin: '0.75rem 0 1.5rem' }}>
              Every canvas can be personalised — your colour palette, your dimensions, your story.
            </p>
            <a
              href={`${WA_BASE}${encodeURIComponent("Hi! I'd like to commission a custom painting.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Request a Custom Painting
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && <Lightbox painting={selected} onClose={closeLightbox} />}
    </div>
  )
}
