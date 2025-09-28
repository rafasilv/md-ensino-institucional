import { useState, useEffect } from 'react'

interface UseTypewriterProps {
  text: string
  speed?: number
  delay?: number
}

export function useTypewriter({ text, speed = 100, delay = 0 }: UseTypewriterProps) {
  const [displayText, setDisplayText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    if (delay > 0) {
      const timeout = setTimeout(() => {
        startTyping()
      }, delay)
      return () => clearTimeout(timeout)
    } else {
      startTyping()
    }
  }, [text, speed, delay])

  const startTyping = () => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(interval)
        setIsComplete(true)
      }
    }, speed)

    return () => clearInterval(interval)
  }

  return { displayText, isComplete }
}
