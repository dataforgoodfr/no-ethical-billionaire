export type ButtonVariant = 'primary' | 'secondary'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'border-black bg-white text-black hover:bg-gray-100',
  // TODO: white on accent-pink is 3.65:1, below the 4.5:1 WCAG AA needs for this label
  secondary: 'border-accent-pink bg-accent-pink text-white hover:brightness-90',
}

interface ButtonStyleOptions {
  fullWidth?: boolean
}

// Shared by Button and ButtonLink so a link and a button with the same variant look the same
export function getButtonClasses(
  variant: ButtonVariant,
  { fullWidth = false }: ButtonStyleOptions = {},
): string {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded border-2 px-5 font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${fullWidth ? 'w-full' : ''} ${VARIANT_CLASSES[variant]}`
}
