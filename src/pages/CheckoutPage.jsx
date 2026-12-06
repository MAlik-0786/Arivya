import { useState } from 'react'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'
import { getProductPrice } from '../data/products'

const formatPrice = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`

function CheckoutPage({ items, goCart, submitOrder, isPreview }) {
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const subtotal = items.reduce((sum, item) => sum + getProductPrice(item.product) * item.quantity, 0)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const result = await submitOrder(new FormData(event.currentTarget))
      setOrder(result)
    } catch (submitError) {
      setError(submitError.message || 'We could not submit your order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (order) {
    return (
      <section className="checkout-page">
        <div className="checkout-success">
          <ShieldCheck size={38} />
          <p className="eyebrow dark">Order received</p>
          <h1>Thank you.</h1>
          <p>Your order reference is <strong>{order.orderNumber || order._id || order.id || 'confirmed'}</strong>.</p>
          <button type="button" className="button button-dark" onClick={() => { window.location.hash = 'home' }}>Return to home</button>
        </div>
      </section>
    )
  }

  if (!items.length) {
    return (
      <section className="checkout-page">
        <div className="cart-empty">
          <h2>Your bag is empty.</h2>
          <p>Add a product before continuing to checkout.</p>
          <button type="button" className="button button-dark" onClick={() => { window.location.hash = 'shop' }}>Explore the collection <ArrowRight size={15} /></button>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <button type="button" className="back-link" onClick={goCart}><ArrowLeft size={15} /> Back to bag</button>
      <div className="page-intro checkout-intro">
        <p className="eyebrow dark">Almost yours</p>
        <h1>Checkout</h1>
        <p>Share your delivery details to continue.</p>
      </div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <fieldset>
            <legend>Contact details</legend>
            <label>Full name<input name="name" autoComplete="name" required /></label>
            <div className="form-two-col">
              <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
              <label>Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Delivery address</legend>
            <label>Address<input name="address" autoComplete="street-address" required /></label>
            <div className="form-two-col">
              <label>City<input name="city" autoComplete="address-level2" required /></label>
              <label>State<input name="state" autoComplete="address-level1" required /></label>
            </div>
            <div className="form-two-col">
              <label>PIN code<input name="postalCode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" required /></label>
              <label>Landmark <span className="optional-label">Optional</span><input name="landmark" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Payment</legend>
            <label className="payment-choice"><input type="radio" name="paymentMethod" value="COD" defaultChecked /> Cash on delivery</label>
            <p className="checkout-note">Online payment will be available when a payment gateway is connected.</p>
          </fieldset>
          {isPreview && <p className="preview-disclaimer">Preview catalogue prices are not final. This checkout requires the live order API to place an order.</p>}
          {error && <p className="checkout-error" role="alert">{error}</p>}
          <button type="submit" className="button button-dark checkout-submit" disabled={submitting}>
            {submitting ? 'Submitting…' : 'Place order'} <ArrowRight size={16} />
          </button>
        </form>
        <aside className="checkout-summary">
          <h2>Your order</h2>
          {items.map(({ product, quantity }) => (
            <div className="checkout-line" key={product.slug || product._id}>
              <span>{product.name} <small>× {quantity}</small></span>
              <strong>{formatPrice(getProductPrice(product) * quantity)}</strong>
            </div>
          ))}
          <div className="checkout-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <small>Shipping and any applicable taxes will be confirmed by the order service.</small>
        </aside>
      </div>
    </section>
  )
}

export default CheckoutPage
