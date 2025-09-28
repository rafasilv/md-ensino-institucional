import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Menu, X, Home, GraduationCap, Stethoscope, BookOpen } from 'lucide-react'
import { useState, useEffect } from 'react'
import Logo from './Logo'

export default function Header() {
  const location = useLocation()
  const [isAtTop, setIsAtTop] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const isActive = (path: string) => location.pathname === path

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY < 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-[10000] transition-all duration-300 ${isAtTop ? 'bg-transparent' : 'bg-background/95 backdrop-blur-sm shadow-sm border-b'}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 transition-opacity duration-300 opacity-100"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
          >
            <Logo size="md" />
            {/* Logo-texto - visível em todas as páginas exceto no hero da página principal */}
            {!(location.pathname === '/' && isAtTop) && (
              <img 
                src="/assets/logo-texto.png" 
                alt="MD Ensino Texto" 
                className="h-6 object-contain transition-all duration-300 opacity-90"
              />
            )}
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/') 
                  ? (isAtTop ? 'text-white' : 'text-primary') 
                  : (isAtTop ? 'text-white/80' : 'text-foreground hover:text-primary')
              }`}
              style={isAtTop ? {
                textShadow: '1px 1px 1px rgba(0,0,0,0.6), -1px -1px 1px rgba(0,0,0,0.6), 1px -1px 1px rgba(0,0,0,0.6), -1px 1px 1px rgba(0,0,0,0.6)'
              } : {}}
              onClick={() => {
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            >
              <Home className="w-4 h-4" />
              Início
            </Link>
            <Link
              to="/pos-graduacao"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/pos-graduacao') 
                  ? (isAtTop ? 'text-white' : 'text-primary') 
                  : (isAtTop ? 'text-white/80' : 'text-foreground hover:text-primary')
              }`}
              style={isAtTop ? {
                textShadow: '1px 1px 1px rgba(0,0,0,0.6), -1px -1px 1px rgba(0,0,0,0.6), 1px -1px 1px rgba(0,0,0,0.6), -1px 1px 1px rgba(0,0,0,0.6)'
              } : {}}
            >
              <GraduationCap className="w-4 h-4" />
              Pós-graduação
            </Link>
            <Link
              to="/preceptoria"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                isActive('/preceptoria') 
                  ? (isAtTop ? 'text-white' : 'text-primary') 
                  : (isAtTop ? 'text-white/80' : 'text-foreground hover:text-primary')
              }`}
              style={isAtTop ? {
                textShadow: '1px 1px 1px rgba(0,0,0,0.6), -1px -1px 1px rgba(0,0,0,0.6), 1px -1px 1px rgba(0,0,0,0.6), -1px 1px 1px rgba(0,0,0,0.6)'
              } : {}}
            >
              <Stethoscope className="w-4 h-4" />
              Preceptoria
            </Link>
                    <Link
                      to="/treinamento"
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                        isActive('/treinamento') 
                          ? (isAtTop ? 'text-white' : 'text-primary') 
                          : (isAtTop ? 'text-white/80' : 'text-foreground hover:text-primary')
                      }`}
                      style={isAtTop ? {
                        textShadow: '1px 1px 1px rgba(0,0,0,0.6), -1px -1px 1px rgba(0,0,0,0.6), 1px -1px 1px rgba(0,0,0,0.6), -1px 1px 1px rgba(0,0,0,0.6)'
                      } : {}}
                    >
                      <BookOpen className="w-4 h-4" />
                      Treinamento Prático
                    </Link>
          </nav>

          <div className="flex items-center space-x-4">
            {/* Menu Mobile */}
            <div className="md:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 p-0 text-white border-white/20 hover:bg-white/10"
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay de fundo */}
          <div 
            className="md:hidden fixed inset-0 bg-black/50 z-[99998]"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="md:hidden fixed top-16 left-0 right-0 bg-background backdrop-blur-lg border-b border-border shadow-2xl z-[99999]">
          <div className="container mx-auto px-4 py-6">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                className={`flex items-center gap-3 text-lg font-medium py-3 px-4 rounded-md transition-colors ${
                  isActive('/') ? 'text-foreground bg-primary/30' : 'text-foreground hover:text-foreground hover:bg-muted/60'
                }`}
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  if (location.pathname === '/') {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
              >
                <Home className="w-5 h-5" />
                Início
              </Link>
              <Link
                to="/pos-graduacao"
                className={`flex items-center gap-3 text-lg font-medium py-3 px-4 rounded-md transition-colors ${
                  isActive('/pos-graduacao') ? 'text-foreground bg-primary/30' : 'text-foreground hover:text-foreground hover:bg-muted/60'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <GraduationCap className="w-5 h-5" />
                Pós-graduação
              </Link>
              <Link
                to="/preceptoria"
                className={`flex items-center gap-3 text-lg font-medium py-3 px-4 rounded-md transition-colors ${
                  isActive('/preceptoria') ? 'text-foreground bg-primary/30' : 'text-foreground hover:text-foreground hover:bg-muted/60'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Stethoscope className="w-5 h-5" />
                Preceptoria
              </Link>
              <Link
                to="/treinamento"
                className={`flex items-center gap-3 text-lg font-medium py-3 px-4 rounded-md transition-colors ${
                  isActive('/treinamento') ? 'text-foreground bg-primary/30' : 'text-foreground hover:text-foreground hover:bg-muted/60'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <BookOpen className="w-5 h-5" />
                Treinamento Prático
              </Link>
            </nav>
          </div>
        </div>
        </>
      )}
    </header>
  )
}
