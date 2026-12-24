import Link from 'next/link'
import { NavigationItem } from '@/types'

interface NavLinkProps {
  item: NavigationItem
  active: boolean
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
}

/** A real link wearing PrimeReact's button classes, so it can be opened in a new tab, copied and crawled. */
export default function NavLink({ item, active, className = '', style, onClick }: NavLinkProps) {
  return (
    <Link
      href={item.url}
      aria-current={active ? 'page' : undefined}
      className={`p-button p-component no-underline ${
        active ? 'p-button-raised p-button-outlined' : 'p-button-text'
      } ${className}`}
      style={style}
      onClick={onClick}
    >
      <span className={`p-button-icon p-c p-button-icon-left ${item.icon}`} aria-hidden="true"></span>
      <span className="p-button-label p-c">{item.label}</span>
    </Link>
  )
}
