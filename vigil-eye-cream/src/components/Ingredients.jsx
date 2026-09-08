import { motion } from 'framer-motion'
import { product } from '../data/product.js'

export default function Ingredients() {
  return (
    <section className="ingredients">
      <div className="container">
        <div className="section-head section-head-light">
          <h2>What's actually in the tube</h2>
          <p>No fragrance, no dyes, four ingredients doing the real work.</p>
        </div>

        <div className="ingredient-grid">
          {product.ingredients.map((ing, i) => (
            <motion.div
              key={ing.name}
              className="ingredient-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h3>{ing.name}</h3>
              <p>{ing.benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
