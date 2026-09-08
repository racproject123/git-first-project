import { motion } from 'framer-motion'
import { product } from '../data/product.js'

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-head">
          <h2>From people who don't have time for skincare that doesn't work</h2>
        </div>

        <div className="testimonial-grid">
          {product.testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-role">{t.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
