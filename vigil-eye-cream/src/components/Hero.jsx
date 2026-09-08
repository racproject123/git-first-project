import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import StarField from './StarField.jsx'
import ImageWithFallback from './ImageWithFallback.jsx'
import { images } from '../data/product.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="hero">
      <StarField count={70} />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div variants={container} initial="hidden" animate="show" className="hero-copy">
          <motion.span variants={item} className="eyebrow">A cream for the last hour of the day</motion.span>
          <motion.h1 variants={item} className="hero-title">
            Care for eyes<br />that don't rest.
          </motion.h1>
          <motion.p variants={item} className="hero-sub">
            Vigil is built for the nights that run too long and the mornings that
            start too early — caffeine and peptides to soften dark circles and
            puffiness in two weeks.
          </motion.p>
          <motion.div variants={item} className="hero-actions">
            <Link to="/product" className="btn btn-primary">Shop the eye cream</Link>
            <Link to="/product#ritual" className="btn btn-outline-night">See how it works</Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-bottle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-photo-frame">
            <ImageWithFallback
              src={images.hero}
              alt="Vigil eye cream tube resting on a dark surface, lit with a warm dawn glow"
              className="hero-photo"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
