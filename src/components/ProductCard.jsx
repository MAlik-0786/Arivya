import { useState } from 'react'
import { ArrowRight, Heart, ShoppingBag, Star } from 'lucide-react'
import { getProductImage, getProductPrice, getProductRating, getProductSlug } from '../data/products'

function ProductCard({ product, isPreview, onAdd }) {
  const [saved, setSaved] = useState(false)
  const slug = getProductSlug(product)
  const rating = getProductRating(product)
  const category = product.category?.name || product.category || 'Ayurvedic Wellness'
  const buyNow = () => {
    onAdd(product)
    window.location.hash = 'checkout'
  }

  return (
    <article className="product-card">
      <div className="product-image">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button type="button" className={`product-heart ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => setSaved((value) => !value)}>
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <a className="product-image-link" href={`#product/${slug}`} aria-label={`View ${product.name}`}>
          <img src={getProductImage(product)} alt={product.name} loading="lazy" />
        </a>
      </div>
      <div className="product-copy">
        <p className="product-category">{category}</p>
        <h3><a href={`#product/${slug}`}>{product.name}</a></h3>
        <div className="rating">
          {rating ? (
            <><Star size={13} fill="currentColor" /><span>{rating}</span><small>({product.reviewCount || product.numReviews || 0})</small></>
          ) : (
            <span className="not-rated-small">☆☆☆☆☆ &nbsp; Not yet rated</span>
          )}
        </div>
        <div className="price-row">
          <strong>₹{Number(getProductPrice(product)).toLocaleString('en-IN')}</strong>
          {product.discountPrice && <del>₹{Number(product.price).toLocaleString('en-IN')}</del>}
        </div>
        {isPreview && <p className="preview-price-note">Indicative preview price</p>}
        <div className="product-card-actions">
          <button type="button" className="add-button" onClick={() => onAdd(product)}>Add to Bag <ShoppingBag size={15} /></button>
          <button type="button" className="buy-button" onClick={buyNow}>Buy Now <ArrowRight size={14} /></button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
