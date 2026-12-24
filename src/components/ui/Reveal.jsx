import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, delay = 0, y = 10, variant = 'fade-rise', className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  const scaledDelay = typeof window !== 'undefined' && window.innerWidth < 640 ? delay * 0.75 : delay

  const viewport = { once: true, amount: 0.1 }
  const transition = { duration: 0.4, delay: scaledDelay, ease: [0.22, 1, 0.36, 1] }

  const variants = {
    'fade-rise': (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={transition}
      >
        {children}
      </motion.div>
    ),
    'slide-up': (
      <div className={`${className} overflow-hidden`}>
        <motion.div
          initial={{ y: '100%' }}
          whileInView={{ y: 0 }}
          viewport={viewport}
          transition={transition}
        >
          {children}
        </motion.div>
      </div>
    ),
    'scale-in': (
      <motion.div
        className={className}
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={viewport}
        transition={transition}
      >
        {children}
      </motion.div>
    ),
  }

  return variants[variant] || variants['fade-rise']
}