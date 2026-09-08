import { useMemo } from 'react'
import { motion } from 'framer-motion'

// A quiet field of stars that fade in on load and twinkle gently.
// Purely decorative — aria-hidden so screen readers skip it.
export default function StarField({ count = 60 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.6 + 0.6,
        delay: Math.random() * 4,
        duration: Math.random() * 3 + 2.5,
      })),
    [count]
  )

  return (
    <svg
      className="starfield"
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
    >
      {stars.map((s) => (
        <motion.circle
          key={s.id}
          cx={s.x}
          cy={s.y}
          r={s.size}
          fill="#f2c37a"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  )
}
