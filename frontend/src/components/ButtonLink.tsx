import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonLinkVariant = 'primary' | 'secondary'

const VARIANT_CLASSES: Record<ButtonLinkVariant, string> = {
  primary: 'border-black bg-white text-black hover:bg-gray-100',
  // TODO: white on accent-pink is 3.65:1, below the 4.5:1 WCAG AA needs for this label
  secondary: 'border-accent-pink bg-accent-pink text-white hover:brightness-90',
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: ButtonLinkVariant
}

export function ButtonLink({ to, children, variant = 'primary' }: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center self-center rounded border-2 px-5 font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </Link>
  )
}
