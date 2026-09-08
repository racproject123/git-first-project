import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { product, formatPrice } from '../data/product.js'

export default function PricingCTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2>Two weeks of nights is all it takes to notice.</h2>
          <p className="cta-sub">
            {product.size} · {formatPrice(product.price)} · Free shipping over {formatPrice(product.freeShippingOver)}
          </p>
          <div className="cta-actions">
            <Link to="/product" className="btn btn-primary">Shop {product.name}</Link>
            <Link to="/signup" className="btn btn-outline-night">Create an account</Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
