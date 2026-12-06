import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '../components/ProductCard'

import ingredientsImage from '../assets/doc-ref/DOC-20261006-WA0015_page_4.png'
import kitImage from '../assets/generated/arivya-wellness-kit.svg'
import capsuleImage from '../assets/generated/arivya-shilajit-capsules.svg'
import oilImage from '../assets/generated/arivya-oil.svg'
import herbalCapsuleImage from '../assets/generated/arivya-herbal-capsules.svg'
import juiceImage from '../assets/generated/arivya-herbal-juice.svg'
import essentialsImage from '../assets/generated/arivya-botanicals.svg'
import heroStillLifeImage from '../assets/generated/arivya-hero-still-life.svg'
import heroForestImage from '../assets/generated/arivya-hero-forest.svg'
import heroKitImage from '../assets/generated/arivya-hero-kit.svg'

const categories = [
  ['Men\'s Wellness', essentialsImage],
  ['Shilajit Collection', capsuleImage],
  ['Ayurvedic Capsules', herbalCapsuleImage],
  ['Wellness Oils', oilImage],
  ['Men\'s Wellness Kits', kitImage],
  ['Herbal Essentials', juiceImage],
]

const heroSlides = [
  { image: heroStillLifeImage, alt: 'Arivya botanical wellness bottle in a warm still life' },
  { image: heroForestImage, alt: 'Arivya botanical oil in a forest-inspired composition' },
  { image: heroKitImage, alt: 'Arivya wellness kit presented with botanical details' },
]

function HomePage({ products, isPreview, loading, onAdd }) {
  const [heroSlide, setHeroSlide] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const moveHero = (direction) => setHeroSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)

  const subscribe = (event) => {
    event.preventDefault()
    if (email.includes('@')) setSubscribed(true)
  }

  return (
    <>
      <section className="hero" id="home">
        {heroSlides.map((slide, index) => (
          <img className={`hero-image ${index === heroSlide ? 'active' : ''}`} key={slide.image} src={slide.image} alt={slide.alt} aria-hidden={index !== heroSlide} />
        ))}
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Modern Ayurveda for everyday life</p>
          <h1>Rediscover Your<br />Natural Strength.</h1>
          <p className="hero-copy">Thoughtfully crafted Ayurvedic wellness essentials designed for modern men.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#shop">Explore Collection</a>
            <a className="button button-ghost" href="#bestsellers">Shop Bestsellers</a>
          </div>
        </div>
        <div className="hero-slider-controls" aria-label="Hero image slides">
          <button type="button" className="hero-arrow" aria-label="Previous hero image" onClick={() => moveHero(-1)}><ChevronLeft size={18} /></button>
          <div className="hero-caption">
            <span>{String(heroSlide + 1).padStart(2, '0')}</span>
            <div>{heroSlides.map((slide, index) => <button type="button" key={slide.image} className={index === heroSlide ? 'active' : ''} aria-label={`Show hero image ${index + 1}`} onClick={() => setHeroSlide(index)} />)}</div>
            <span>{String(heroSlides.length).padStart(2, '0')}</span>
          </div>
          <button type="button" className="hero-arrow" aria-label="Next hero image" onClick={() => moveHero(1)}><ChevronRight size={18} /></button>
        </div>
      </section>

      <section className="category-section section" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow dark">Discover the collection</p><h2>Shop by Category</h2></div>
          <a className="text-link" href="#shop">View all <ArrowRight size={16} /></a>
        </div>
        <div className="category-grid">
          {categories.map(([name, image]) => (
            <article className="category-card" key={name}>
              <img src={image} alt="" loading="lazy" />
              <div className="category-copy"><h3>{name}</h3><a href="#shop">Shop Now <ArrowRight size={15} /></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="products-section section" id="bestsellers">
        <div className="section-heading">
          <div><p className="eyebrow dark">Thoughtfully chosen</p><h2>The Collection</h2></div>
          <a className="text-link" href="#shop">View all <ArrowRight size={16} /></a>
        </div>
        {loading ? (
          <div className="product-grid"><p className="state-message">Loading collection...</p></div>
        ) : products.length ? (
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.slug || product._id} product={product} isPreview={isPreview} onAdd={onAdd} />)}
          </div>
        ) : (
          <div className="product-grid">
            <div className="empty-products"><p>Our collection is being refreshed.</p><a className="button button-dark" href="#shop">Explore categories</a></div>
          </div>
        )}
      </section>

      <section className="story-section section" id="story">
        <div className="story-image"><img src={ingredientsImage} alt="Herbal ingredients with Arivya wellness bottle" loading="lazy" /></div>
        <div className="story-copy">
          <p className="eyebrow dark">Our philosophy</p>
          <h2>Rooted in Ayurveda.<br />Made for Modern Living.</h2>
          <p>We believe everyday wellness begins with thoughtful choices. Arivya brings traditional botanical knowledge and modern quality practices together in refined, transparent formulations.</p>
          <a className="button button-dark" href="#story">Discover Our Story</a>
        </div>
      </section>

      <section className="benefits">
        <div><span>01</span><h3>Carefully Selected Ingredients</h3></div>
        <div><span>02</span><h3>Quality-Focused Manufacturing</h3></div>
        <div><span>03</span><h3>Transparent Product Information</h3></div>
        <div><span>04</span><h3>Secure and Discreet Delivery</h3></div>
      </section>

      <section className="kit-section section" id="kit">
        <div className="kit-copy">
          <p className="eyebrow">Complete daily wellness</p>
          <h2>The Men&apos;s<br />Wellness Kit</h2>
          <p>A considered combination of essentials for a simple, consistent daily routine.</p>
          <ul><li>Daily wellness capsules</li><li>Botanical wellness oil</li><li>Herbal juice formulation</li></ul>
          <div className="kit-price"><strong>₹2,499</strong><span>Indicative preview price</span></div>
          <a className="button button-light" href="#product/mens-wellness-kit">Shop the Kit</a>
        </div>
        <div className="kit-image"><a href="#product/mens-wellness-kit"><img src={kitImage} alt="Arivya Men's Wellness Kit" loading="lazy" /></a></div>
      </section>

      <section className="reviews-section section">
        <div className="section-heading"><div><p className="eyebrow dark">Honest opinions only</p><h2>Real reviews, when they&apos;re ready.</h2></div></div>
        <div className="reviews-empty">
          <p>We&apos;ll share verified customer feedback here as it comes in.</p>
          <span>Every product page shows a rating only when verified reviews are available.</span>
        </div>
      </section>

      <section className="newsletter">
        <div><p className="eyebrow dark">The Arivya Journal</p><h2>Stay Connected with Arivya</h2></div>
        <form onSubmit={subscribe}>
          {subscribed ? (
            <p className="subscribed">Thank you for subscribing.</p>
          ) : (
            <><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" required aria-label="Email address" /><button type="submit" aria-label="Subscribe"><ArrowRight size={19} /></button></>
          )}
        </form>
      </section>
    </>
  )
}

export default HomePage
