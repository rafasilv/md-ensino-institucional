import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

export default function HeroImage() {
  const { ref, hasIntersected } = useIntersectionObserver()

  return (
    <div 
      ref={ref}
      className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-2xl"
      style={{
        opacity: hasIntersected ? 1 : 0,
        transform: hasIntersected ? 'translateY(0)' : 'translateY(50px)',
        transition: 'all 0.8s ease-out'
      }}
    >
      {/* Imagem de fundo médica */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMF8xXzEpIi8+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMF8xXzEiIHgxPSIwIiB5MT0iMCIgeDI9IjQwIiB5Mj0iNDAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzAwMDAwMCIgc3RvcC1vcGFjaXR5PSIwLjAyIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwMDAwMCIgc3RvcC1vcGFjaXR5PSIwLjAyIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+')] opacity-20"></div>
      </div>

      {/* Elementos médicos animados */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Estetoscópio animado */}
        <div 
          className="absolute top-8 left-8 w-16 h-16 text-primary/30"
          style={{
            animation: 'float 3s ease-in-out infinite',
            animationDelay: '0s'
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M19 14v3c0 .55-.45 1-1 1h-1v-4h2M5 14v4H4c-.55 0-1-.45-1-1v-3h2M12 5c1.1 0 2 .9 2 2v9.48c0 .72.73 1.2 1.39.92L16 17l-1.39-.4c-.66-.28-1.39.2-1.39.92V19c0 1.1-.9 2-2 2s-2-.9-2-2V7c0-1.1.9-2 2-2z"/>
          </svg>
        </div>

        {/* Coração animado */}
        <div 
          className="absolute top-16 right-12 w-12 h-12 text-primary/40"
          style={{
            animation: 'pulse 2s ease-in-out infinite',
            animationDelay: '0.5s'
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>

        {/* Cruz médica animada */}
        <div 
          className="absolute bottom-20 left-16 w-14 h-14 text-primary/25"
          style={{
            animation: 'rotate 4s linear infinite',
            animationDelay: '1s'
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
          </svg>
        </div>

        {/* Pílula animada */}
        <div 
          className="absolute bottom-8 right-8 w-10 h-10 text-primary/35"
          style={{
            animation: 'bounce 2.5s ease-in-out infinite',
            animationDelay: '1.5s'
          }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
      </div>

      {/* Texto central animado */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="text-center text-white/90"
          style={{
            opacity: hasIntersected ? 1 : 0,
            transform: hasIntersected ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1s ease-out 0.3s'
          }}
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Excelência em Educação Médica
          </h2>
          <p className="text-lg opacity-90">
            Transformando vidas através do conhecimento
          </p>
        </div>
      </div>

    </div>
  )
}
