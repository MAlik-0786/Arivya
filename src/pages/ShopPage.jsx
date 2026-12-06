import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'

function ShopPage({ products, isPreview, onAdd }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const categoryNames = useMemo(() => [
    'All',
    ...new Set(products.map((product) => product.category?.name || product.category).filter(Boolean)),
  ], [products])
  const visibleProducts = activeCategory === 'All'
    ? products
    : products.filter((product) => (product.category?.name || product.category) === activeCategory)

  return (
    <div className="shop-page">
      <section className="page-intro">
        <p className="eyebrow dark">The Arivya collection</p>
        <h1>Wellness, thoughtfully chosen.</h1>
        <p>Explore the collection and open any product for its details, imagery, and purchasing options.</p>
      </section>
      <section className="shop-listing">
        <div className="shop-toolbar">
          <span>{visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}</span>
          {isPreview && <span>Indicative preview catalogue</span>}
        </div>
        <div className="category-filters" aria-label="Filter by category">
          {categoryNames.map((name) => (
            <button type="button" key={name} className={activeCategory === name ? 'active' : ''} onClick={() => setActiveCategory(name)}>{name}</button>
          ))}
        </div>
        {visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map((product) => <ProductCard key={product.slug || product._id} product={product} isPreview={isPreview} onAdd={onAdd} />)}
          </div>
        ) : (
          <div className="cart-empty">
            <h2>No products in this collection yet.</h2>
            <button type="button" className="button button-dark" onClick={() => setActiveCategory('All')}>View all products</button>
          </div>
        )}
      </section>
    </div>
  )
}

export default ShopPage
