import { useEffect } from 'react'

export function useTheme() {
  useEffect(() => {
    // Força tema escuro no carregamento
    const html = document.documentElement
    html.classList.add('dark')
    html.classList.remove('light')
    
    // Previne mudança para tema claro
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          const target = mutation.target as HTMLElement
          if (target.classList.contains('light')) {
            target.classList.remove('light')
            target.classList.add('dark')
          }
        }
      })
    })
    
    observer.observe(html, { attributes: true, attributeFilter: ['class'] })
    
    return () => observer.disconnect()
  }, [])
}
