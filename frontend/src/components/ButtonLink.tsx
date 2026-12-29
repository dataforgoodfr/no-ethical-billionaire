import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getButtonClasses } from './buttonStyles'
import type { ButtonVariant } from './buttonStyles'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  fullWidth?: boolean
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  fullWidth = false,
}: ButtonLinkProps) {
  return (
    <Link to={to} className={getButtonClasses(variant, { fullWidth })}>
      {children}
    </Link>
  )
}
