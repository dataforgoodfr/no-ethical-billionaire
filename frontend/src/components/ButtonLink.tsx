import type { ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonLinkVariant = 'primary' | 'secondary'

const VARIANT_CLASSES: Record<ButtonLinkVariant, string> = {
  primary: 'border-black bg-white text-black hover:bg-gray-100',
  secondary: 'border-red-600 bg-red-600 text-white hover:border-red-700 hover:bg-red-700',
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
