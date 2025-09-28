import React from 'react'
import { useTypewriter } from '@/hooks/useTypewriter'

interface TypewriterTextProps {
  text: string
  speed?: number
  delay?: number
  className?: string
  style?: React.CSSProperties
  onComplete?: () => void
}

export default function TypewriterText({ 
  text, 
  speed = 100, 
  delay = 0, 
  className = '', 
  style = {},
  onComplete
}: TypewriterTextProps) {
  const { displayText, isComplete } = useTypewriter({ text, speed, delay })

  // Chama o callback quando a digitação for concluída
  React.useEffect(() => {
    if (isComplete && onComplete) {
      onComplete()
    }
  }, [isComplete, onComplete])

  return (
    <span className={className} style={style}>
      {displayText}
      <span className="animate-pulse text-white/80">|</span>
    </span>
  )
}
