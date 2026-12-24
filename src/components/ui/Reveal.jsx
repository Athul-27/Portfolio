import { animate, onScroll } from 'animejs'
import { useAnimeScope } from '../../lib/motion'

export default function Reveal({ children, delay = 0, y = 10, variant = 'fade-rise', className = '' }) {
  const isSlideUp = variant === 'slide-up'
  const isScaleIn = variant === 'scale-in'
  const scaledDelay = typeof window !== 'undefined' && window.innerWidth < 640 ? delay * 0.75 : delay

  const root = useAnimeScope((self) => {
    const target = isSlideUp ? self.root.querySelector('.reveal-target') : self.root
    if (!target) return

    const tween = {
      duration: 550,
      ease: 'out(4)',
      delay: scaledDelay * 1000,
      autoplay: onScroll({ enter: 'bottom 10%', repeat: false }),
    }

    if (isSlideUp) {
      tween.y = ['100%', 0]
    } else {
      tween.opacity = [0, 1]
      if (isScaleIn) {
        tween.scale = [0.96, 1]
      } else {
        tween.y = [y, 0]
      }
    }

    animate(target, tween)
  })

  if (isSlideUp) {
    return (
      <div ref={root} className={`${className} reveal-clip`}>
        <div className="reveal-target anim-init" style={{ '--anim-y': '100%' }}>
          {children}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={root}
      className={`reveal-target anim-init ${className}`}
      style={isScaleIn ? { '--anim-y': '0px', '--anim-s': '0.96' } : { '--anim-y': `${y}px` }}
    >
      {children}
    </div>
  )
}