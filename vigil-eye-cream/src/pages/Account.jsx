import { motion } from 'framer-motion'
import SEO from '../components/SEO.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { product, formatPrice } from '../data/product.js'
import '../styles/Account.css'

export default function Account() {
  const { user } = useAuth()

  return (
    <>
      <SEO title="My account" description="Manage your Vigil account and orders." path="/account" noindex />
      <section className="account-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">Signed in as {user.email}</span>
            <h1>Welcome back, {capitalize(user.name)}.</h1>
          </motion.div>

          <div className="account-grid">
            <div className="account-card">
              <h2>Your routine</h2>
              <p className="account-card-sub">Next refill suggested in 3 weeks.</p>
              <div className="account-product-row">
                <div>
                  <strong>{product.name}</strong>
                  <span>{product.size}</span>
                </div>
                <span className="account-price">{formatPrice(product.price)}</span>
              </div>
            </div>

            <div className="account-card">
              <h2>Order history</h2>
              <p className="account-card-sub">No orders yet — your first Vigil order will show up here.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
