import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { getProductImage, getProductPrice, getProductSlug } from '../data/products'

const formatPrice = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`

function CartPage({ items, updateQuantity, removeItem, goShop, goCheckout }) {
  const subtotal = items.reduce((sum, item) => sum + getProductPrice(item.product) * item.quantity, 0)

  return (
    <section className="cart-page">
      <div className="page-intro cart-intro">
        <p className="eyebrow dark">Your selection</p>
        <h1>Shopping Bag</h1>
        <p>Review your items before continuing.</p>
      </div>
      {items.length === 0 ? (
        <div className="cart-empty">
          <ShoppingBag size={34} strokeWidth={1.3} />
          <h2>Your bag is waiting.</h2>
          <p>Explore the collection and add something thoughtful.</p>
          <button type="button" className="button button-dark" onClick={goShop}>Explore the collection <ArrowRight size={15} /></button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, quantity }) => {
              const productId = getProductSlug(product)
              return (
                <article className="cart-item" key={productId}>
                  <a href={`#product/${productId}`} className="cart-item-image"><img src={getProductImage(product)} alt={product.name} /></a>
                  <div className="cart-item-info">
                    <p className="product-category">{product.category?.name || product.category || 'Ayurvedic Wellness'}</p>
                    <h2><a href={`#product/${productId}`}>{product.name}</a></h2>
                    <strong>{formatPrice(getProductPrice(product))}</strong>
                    <div className="cart-item-controls">
                      <div className="quantity-control">
                        <button type="button" aria-label={`Decrease ${product.name} quantity`} onClick={() => updateQuantity(productId, quantity - 1)}><Minus size={13} /></button>
                        <span>{quantity}</span>
                        <button type="button" aria-label={`Increase ${product.name} quantity`} onClick={() => updateQuantity(productId, quantity + 1)}><Plus size={13} /></button>
                      </div>
                      <button type="button" className="remove-item" onClick={() => removeItem(productId)}><Trash2 size={14} /> Remove</button>
                    </div>
                  </div>
                  <strong className="cart-line-total">{formatPrice(getProductPrice(product) * quantity)}</strong>
                </article>
              )
            })}
            <button type="button" className="text-link cart-continue" onClick={goShop}>Continue shopping <ArrowRight size={15} /></button>
          </div>
          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div><span>Shipping</span><span>Calculated at checkout</span></div>
            <p>Final totals and availability are confirmed by the store at checkout.</p>
            <button type="button" className="button button-dark" onClick={goCheckout}>Continue to checkout <ArrowRight size={16} /></button>
            <small>Preview prices are indicative until live product data is connected.</small>
          </aside>
        </div>
      )}
    </section>
  )
}

export default CartPage
