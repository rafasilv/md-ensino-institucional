import { type ReactNode } from 'react'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade'
}

export default function AnimatedSection({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up'
}: AnimatedSectionProps) {
  const { ref, hasIntersected } = useIntersectionObserver()

  const getTransform = () => {
    if (!hasIntersected) {
      switch (direction) {
        case 'up':
          return 'translateY(50px)'
        case 'down':
          return 'translateY(-50px)'
        case 'left':
          return 'translateX(50px)'
        case 'right':
          return 'translateX(-50px)'
        case 'fade':
          return 'translateY(0px)'
        default:
          return 'translateY(50px)'
      }
    }
    return 'translateY(0px)'
  }

  const getOpacity = () => {
    return hasIntersected ? 1 : 0
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: getOpacity(),
        transform: getTransform(),
        transition: `all 0.8s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
