import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 10, variant = 'fade-rise', className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const baseTransition = {
    duration: 0.4,
    delay,
    ease: [0.22, 1, 0.36, 1],
  }

  const variantAnimation = {
    'fade-rise': { initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 } },
    slideUp: {
      initial: { opacity: 0, y: 20, scale: 0.95 },
      whileInView: { opacity: 1, y: 0, scale: 1 },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.96 },
      whileInView: { opacity: 1, scale: 1 },
    },
  }[variant]

  return (
    <motion.div
      className={className}
      initial={variantAnimation.initial}
      whileInView={variantAnimation.whileInView}
      viewport={{ once: true, amount: 0.1 }}
      transition={baseTransition}
    >
      {children}
    </motion.div>
  )
}
