import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star } from 'lucide-react'
import { getProductGallery, getProductPrice, getProductRating } from '../data/products'

const formatPrice = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`

function ProductPage({ product, addToCart, goBack, isPreview }) {
  const [quantity, setQuantity] = useState(1)
  const [saved, setSaved] = useState(false)
  const [message, setMessage] = useState('')
  const [activeImage, setActiveImage] = useState(0)
  const rating = getProductRating(product)
  const price = getProductPrice(product)
  const gallery = getProductGallery(product)
  const image = gallery[activeImage]
  const productName = product.name || 'Arivya Wellness'
  const category = product.category?.name || product.category || 'Ayurvedic Wellness'
  const details = product.details || [
    'Thoughtfully presented',
    'See product packaging for ingredients',
    'Follow the manufacturer’s directions',
  ]

  const handlePurchase = (buyNow = false) => {
    addToCart(product, quantity)
    if (buyNow) {
      window.location.hash = 'checkout'
    } else {
      setMessage('Added to your bag.')
    }
  }

  return (
    <div className="product-page">
      <div className="product-breadcrumb">
        <button type="button" onClick={goBack}><ArrowLeft size={15} /> Back to collection</button>
        <span>/</span><span>{category}</span><span>/</span><strong>{productName}</strong>
      </div>
      <div className="product-detail-layout">
        <div className="product-gallery">
          <div className="product-detail-image">
            {product.badge && <span className="detail-badge">{product.badge}</span>}
            <img src={image} alt={productName} />
            <button type="button" className="gallery-arrow gallery-previous" aria-label="Previous product image" onClick={() => setActiveImage((index) => (index - 1 + gallery.length) % gallery.length)}>
              <ChevronLeft size={21} />
            </button>
            <button type="button" className="gallery-arrow gallery-next" aria-label="Next product image" onClick={() => setActiveImage((index) => (index + 1) % gallery.length)}>
              <ChevronRight size={21} />
            </button>
            <div className="gallery-count">{String(activeImage + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</div>
          </div>
          <div className="product-thumbnails" aria-label="Product image gallery">
            {gallery.map((galleryImage, index) => (
              <button type="button" key={galleryImage} className={index === activeImage ? 'active' : ''} aria-label={`Show product image ${index + 1}`} onClick={() => setActiveImage(index)}>
                <img src={galleryImage} alt="" />
              </button>
            ))}
          </div>
        </div>

        <section className="product-information">
          <p className="eyebrow dark">{category}</p>
          <h1>{productName}</h1>
          <div className="product-detail-rating">
            {rating ? (
              <>
                <span className="stars"><Star size={15} fill="currentColor" /> {rating}</span>
                <span>{product.reviewCount || product.numReviews || 0} reviews</span>
              </>
            ) : (
              <span className="not-rated"><span aria-hidden="true">☆☆☆☆☆</span> Not yet rated</span>
            )}
          </div>
          <div className="detail-price">{formatPrice(price)}{isPreview && <small>Indicative preview price</small>}</div>
          <p className="detail-description">{product.description || product.shortDescription || 'Explore this considered addition to the Arivya wellness collection.'}</p>

          <div className="detail-availability"><span /> Available to explore</div>
          <div className="quantity-row">
            <span>Quantity</span>
            <div className="quantity-control">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={14} /></button>
              <span>{quantity}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={14} /></button>
            </div>
          </div>
          <div className="detail-actions">
            <button type="button" className="button button-dark" onClick={() => handlePurchase(false)}>Add to Bag <ShoppingBag size={16} /></button>
            <button type="button" className="button buy-now-button" onClick={() => handlePurchase(true)}>Buy Now <ArrowRight size={16} /></button>
            <button type="button" className={`save-product ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => setSaved((value) => !value)}><Heart size={19} fill={saved ? 'currentColor' : 'none'} /></button>
          </div>
          {message && <p className="purchase-message" role="status"><Check size={16} />{message}</p>}
          <div className="product-service-notes">
            <div><ShieldCheck size={17} /><span>Secure, discreet delivery</span></div>
            <div><Check size={17} /><span>Product information shown as provided</span></div>
          </div>

          <div className="product-details-list">
            <h2>Product details</h2>
            {details.map((detail) => <p key={detail}><span>+</span>{detail}</p>)}
          </div>
          {isPreview && <p className="preview-disclaimer">Preview catalogue. Confirm final product details, pricing, availability, and applicable disclosures before publishing.</p>}
        </section>
      </div>
      <section className="more-products">
        <h2>Good things, thoughtfully chosen.</h2>
        <button type="button" className="text-link" onClick={goBack}>Explore the collection <ArrowRight size={16} /></button>
      </section>
    </div>
  )
}

export default ProductPage
