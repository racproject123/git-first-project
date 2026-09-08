import { motion } from 'framer-motion'

const facts = [
  {
    stat: '40%',
    label: 'less collagen turnover in eye-area skin than the rest of the face',
  },
  {
    stat: '3×',
    label: 'thinner skin under the eyes, which shows fatigue first and heals last',
  },
  {
    stat: '2 wks',
    label: 'of nightly use before most people see visibly less puffiness',
  },
]

export default function ProblemSection() {
  return (
    <section className="problem">
      <div className="container problem-inner">
        <motion.div
          className="problem-copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2>The skin under your eyes runs on a different clock.</h2>
          <p>
            It's thinner, drier, and more honest than the rest of your face —
            which is why one bad night shows up there first. Most face
            moisturizers are too heavy to use so close to the eye, and most
            eye creams are formulated for wrinkles alone. Vigil was built
            around one specific problem: skin that looks tired, whether or
            not it actually is.
          </p>
        </motion.div>

        <div className="problem-stats">
          {facts.map((f, i) => (
            <motion.div
              key={f.stat}
              className="stat-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="stat-number">{f.stat}</span>
              <span className="stat-label">{f.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
