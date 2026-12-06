import { useEffect, useRef, useState } from 'react'
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from 'lucide-react'
import ProductPage from './components/ProductPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import { getProductSlug, previewProducts } from './data/products'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || ''

function getSavedCart() {
  try {
    const savedItems = JSON.parse(localStorage.getItem('arivya_cart_items') || '[]')
    return Array.isArray(savedItems) ? savedItems : []
  } catch {
    return []
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [cartItems, setCartItems] = useState(getSavedCart)
  const cartItemsRef = useRef(cartItems)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const [products, setProducts] = useState([])
  const [isPreviewCatalog, setIsPreviewCatalog] = useState(false)
  const [loading, setLoading] = useState(true)
  const [pageHash, setPageHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => setPageHash(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products?limit=12&sort=popular`)
        if (!response.ok) throw new Error('Products unavailable')
        const data = await response.json()
        const apiProducts = Array.isArray(data) ? data : data.products || data.data?.products || []
        if (apiProducts.length) {
          setProducts(apiProducts)
          setIsPreviewCatalog(false)
        } else {
          setProducts(previewProducts)
          setIsPreviewCatalog(true)
        }
      } catch {
        setProducts(previewProducts)
        setIsPreviewCatalog(true)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  const addToCart = (product, quantity = 1) => {
    const productId = String(getProductSlug(product))
    const currentItems = cartItemsRef.current
    const existing = currentItems.find((item) => String(getProductSlug(item.product)) === productId)
    const nextItems = existing
      ? currentItems.map((item) => String(getProductSlug(item.product)) === productId ? { ...item, quantity: item.quantity + quantity } : item)
      : [...currentItems, { product, quantity }]
    persistCart(nextItems)
  }

  const persistCart = (nextItems) => {
    cartItemsRef.current = nextItems
    setCartItems(nextItems)
    localStorage.setItem('arivya_cart_items', JSON.stringify(nextItems))
  }

  const updateCartQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeCartItem(productId)
      return
    }
    const nextItems = cartItemsRef.current.map((item) => String(getProductSlug(item.product)) === String(productId) ? { ...item, quantity } : item)
    persistCart(nextItems)
  }

  const removeCartItem = (productId) => {
    const nextItems = cartItemsRef.current.filter((item) => String(getProductSlug(item.product)) !== String(productId))
    persistCart(nextItems)
  }

  const submitOrder = async (formData) => {
    const fields = Object.fromEntries(formData.entries())
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderItems: cartItems.map(({ product, quantity }) => ({
          product: product._id || product.slug,
          quantity,
        })),
        customer: { name: fields.name, email: fields.email, phone: fields.phone },
        shippingAddress: {
          address: fields.address,
          city: fields.city,
          state: fields.state,
          postalCode: fields.postalCode,
          landmark: fields.landmark,
        },
        paymentMethod: fields.paymentMethod,
      }),
    })
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new Error('Checkout is not connected yet. Connect the order API before accepting orders.')
    }
    const result = await response.json()
    if (!response.ok) throw new Error(result.message || 'We could not submit your order. Please try again.')
    cartItemsRef.current = []
    setCartItems([])
    localStorage.removeItem('arivya_cart_items')
    return result.order || result
  }

  const submitSearch = (event) => {
    event.preventDefault()
    if (searchValue.trim()) {
      window.location.hash = `search?q=${encodeURIComponent(searchValue.trim())}`
    }
  }

  const selectedSlug = pageHash.match(/^#product\/([^?]+)/)?.[1]
  const selectedProduct = products.find((product) => getProductSlug(product) === selectedSlug)
  const returnToShop = () => { window.location.hash = 'shop' }
  const isShopPage = pageHash === '#shop'
  const isCartPage = pageHash === '#cart'
  const isCheckoutPage = pageHash === '#checkout'

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Complimentary shipping on orders above ₹999</span>
        <span className="announcement-divider" />
        <span>Thoughtfully crafted wellness essentials</span>
      </div>

      <header className="header">
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={22} />
        </button>

        <a className="brand" href="#home" aria-label="Arivya home">
          <span className="brand-name">ARIVYA</span>
          <span className="brand-mark">AYURVEDA</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#shop">Shop <ChevronDown size={14} /></a>
          <a href="#shop">Men&apos;s Wellness</a>
          <a href="#kit">Wellness Kits</a>
          <a href="#story">About Us</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen((value) => !value)}>
            <Search size={20} />
          </button>
          <button className="icon-button desktop-action" aria-label="Account">
            <UserRound size={20} />
          </button>
          <button className="icon-button desktop-action wishlist-action" aria-label="Wishlist">
            <Heart size={20} />
          </button>
          <button className="icon-button cart-action" aria-label={`Shopping bag, ${cartCount} items`} onClick={() => { window.location.hash = 'cart' }}>
            <ShoppingBag size={20} />
            {cartCount > 0 && <b>{cartCount}</b>}
          </button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-panel" onSubmit={submitSearch}>
          <Search size={19} />
          <input
            autoFocus
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
          <button type="button" className="icon-button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
            <X size={18} />
          </button>
        </form>
      )}

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer-head">
            <span className="brand-name">ARIVYA</span>
            <button className="icon-button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={22} />
            </button>
          </div>
          <nav>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Men&apos;s Wellness</a>
            <a href="#kit" onClick={() => setMenuOpen(false)}>Wellness Kits</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>About Us</a>
            <a href="#footer" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </div>
      )}

      <main>
        {selectedProduct ? (
          <ProductPage
            product={selectedProduct}
            addToCart={addToCart}
            goBack={returnToShop}
            isPreview={isPreviewCatalog}
          />
        ) : isShopPage ? (
          <ShopPage products={products} isPreview={isPreviewCatalog} onAdd={addToCart} />
        ) : isCartPage ? (
          <CartPage
            items={cartItems}
            updateQuantity={updateCartQuantity}
            removeItem={removeCartItem}
            goShop={returnToShop}
            goCheckout={() => { window.location.hash = 'checkout' }}
          />
        ) : isCheckoutPage ? (
          <CheckoutPage
            items={cartItems}
            goCart={() => { window.location.hash = 'cart' }}
            submitOrder={submitOrder}
            isPreview={isPreviewCatalog}
          />
        ) : (
          <HomePage products={products} isPreview={isPreviewCatalog} loading={loading} onAdd={addToCart} />
        )}
      </main>

      <footer id="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand brand-footer" href="#"><span className="brand-name">ARIVYA</span><span className="brand-mark">AYURVEDA</span></a>
            <p>Premium Ayurvedic wellness essentials, thoughtfully made for modern living.</p>
          </div>
          <div><h3>Shop</h3><a href="#shop">Men&apos;s Wellness</a><a href="#shop">Shilajit</a><a href="#shop">Wellness Kits</a><a href="#shop">New Arrivals</a></div>
          <div><h3>Company</h3><a href="#story">About Us</a><a href="#footer">Contact</a><a href="#footer">FAQs</a><a href="#footer">Journal</a></div>
          <div><h3>Customer Care</h3><a href="#footer">Shipping & Returns</a><a href="#footer">Privacy Policy</a><a href="#footer">Terms</a><a href="#footer">Track Order</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Arivya Ayurveda</span><div><span>VISA</span><span>UPI</span><span>Razorpay</span></div></div>
      </footer>
    </div>
  )
}

export default App
