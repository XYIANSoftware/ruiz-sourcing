import { AMBER_TITLE_STYLE } from '@/constants/styles'

interface PageHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export default function PageHeader({ 
  title, 
  subtitle, 
  className = '' 
}: PageHeaderProps) {
  return (
    <div className={`text-center mb-16 animate-fade-in ${className}`}>
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6"
          style={AMBER_TITLE_STYLE}>
        {title}
      </h1>
      
      {subtitle && (
        <p className="text-xl md:text-2xl font-medium">
          {subtitle}
        </p>
      )}
    </div>
  )
} 