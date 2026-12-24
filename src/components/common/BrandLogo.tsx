import logo from '../../assets/brand-logo.webp'
import { BRAND } from '../../constants/site'

type Props = {
  className?: string
  priority?: boolean
}

export function BrandLogo({ className = '', priority = false }: Props) {
  return (
    <img
      src={logo}
      alt={BRAND.logoAlt}
      width={384}
      height={255}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  )
}
