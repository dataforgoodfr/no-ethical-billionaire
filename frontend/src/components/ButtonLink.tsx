import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getButtonClasses } from './buttonStyles'
import type { ButtonVariant } from './buttonStyles'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: ButtonVariant
}

export function ButtonLink({ to, children, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link to={to} className={`self-center ${getButtonClasses(variant)}`}>
      {children}
    </Link>
  )
}
