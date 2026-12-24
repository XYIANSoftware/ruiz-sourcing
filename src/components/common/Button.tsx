import Link from 'next/link'
import { Button as PrimeButton, ButtonProps } from 'primereact/button'
import { ButtonVariant, ButtonSize } from '@/types'

interface CustomButtonProps extends Omit<ButtonProps, 'size'> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
  /** Renders a real link with the same look. Pages use the router; anything else is a plain anchor. */
  href?: string
}

export default function Button({ 
  variant = ButtonVariant.PRIMARY, 
  size = ButtonSize.MEDIUM, 
  className = '', 
  children, 
  disabled,
  href,
  ...props 
}: CustomButtonProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case ButtonVariant.PRIMARY:
        return 'bg-gradient-to-r from-amber-500/50 to-amber-600/50 hover:from-amber-600/60 hover:to-amber-700/60 font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 focus:ring-amber-500'
      case ButtonVariant.SECONDARY:
        return 'bg-gradient-to-r from-gray-600/50 to-gray-700/50 hover:from-gray-700/60 hover:to-gray-800/60 font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 focus:ring-gray-500'
      case ButtonVariant.OUTLINE:
        return 'bg-transparent border-2 border-amber-500 hover:bg-amber-500/20 font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 focus:ring-amber-500'
      default:
        return ''
    }
  }

  const getSizeClasses = () => {
    switch (size) {
      case ButtonSize.SMALL:
        return 'px-4 py-2 text-sm'
      case ButtonSize.MEDIUM:
        return 'px-6 py-3 text-base'
      case ButtonSize.LARGE:
        return 'px-8 py-4 text-lg'
      default:
        return ''
    }
  }

  const baseClasses = 'relative overflow-hidden transition-all duration-300 rounded-xl font-semibold tracking-wide uppercase focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-60 disabled:cursor-not-allowed'
  const shimmerClasses = 'absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full'

  // Inline styles to override PrimeReact theme reliably
  let inlineStyle: React.CSSProperties | undefined
  if (variant === ButtonVariant.PRIMARY) {
    inlineStyle = {
      background: 'rgba(217, 119, 6, 0.98)', // higher opacity amber-600
      color: 'inherit', // white label from the page; the Lara theme would make it dark
      borderColor: 'rgba(217, 119, 6, 1)'
    }
  }

  const { style: userStyle, ...restProps } = props as { style?: React.CSSProperties }
  
  const classes = `${baseClasses} ${getVariantClasses()} ${getSizeClasses()} ${className} group`
  const style = { ...inlineStyle, ...userStyle }
  const content = (
    <>
      <span className={shimmerClasses}></span>
      <span className="relative z-10">{children}</span>
    </>
  )

  if (href) {
    const linkClasses = `p-button p-component no-underline ${classes}`
    if (href.startsWith('/')) {
      return <Link href={href} className={linkClasses} style={style}>{content}</Link>
    }
    // A mail link must stay in this tab: a new tab would be left behind blank.
    const newTab = href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' }
    return <a href={href} className={linkClasses} style={style} {...newTab}>{content}</a>
  }

  return (
    <PrimeButton className={classes} disabled={disabled} style={style} {...restProps}>
      {content}
    </PrimeButton>
  )
} 