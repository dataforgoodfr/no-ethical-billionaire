import type { ReactNode } from 'react'
import { getButtonClasses } from './buttonStyles'
import type { ButtonVariant } from './buttonStyles'

interface ButtonProps {
  children: ReactNode
  onClick: () => void
  variant?: ButtonVariant
  fullWidth?: boolean
}

export function Button({ children, onClick, variant = 'primary', fullWidth = false }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${fullWidth ? 'w-full' : ''} ${getButtonClasses(variant)}`}
    >
      {children}
    </button>
  )
}
