import { motion } from 'framer-motion'
import { product } from '../data/product.js'

export default function RitualSteps() {
  return (
    <section className="ritual" id="ritual">
      <div className="container">
        <div className="section-head">
          <h2>One tube, three moments in your day</h2>
          <p>The same cream, used differently depending on what your eyes need.</p>
        </div>

        <ol className="ritual-list">
          {product.ritual.map((r, i) => (
            <motion.li
              key={r.time}
              className="ritual-item"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <span className="ritual-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="ritual-time">{r.time}</h3>
                <p className="ritual-text">{r.step}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
