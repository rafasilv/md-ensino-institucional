interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl'
}

export default function Logo({ className = '', size = 'md' }: LogoProps) {

  const logoSizeClasses = {
    sm: 'h-8',
    md: 'h-10', 
    lg: 'h-12',
    xl: 'h-16',
    '2xl': 'h-24',
    '3xl': 'h-32',
    '4xl': 'h-40',
    '5xl': 'h-48'
  }

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/assets/logo.png"
        alt="MD Ensino Logo"
        className={`${logoSizeClasses[size]} object-contain`}
      />
    </div>
  )
}
