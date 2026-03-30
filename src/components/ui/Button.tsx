import { forwardRef, ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', className = '', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center px-4 py-2 font-body text-base font-semibold transition focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed'

    const variants: Record<ButtonVariant, string> = {
      primary:
        'bg-primary text-text-inverse hover:bg-primary-dark',

      secondary:
        'border border-border-strong bg-surface text-text hover:bg-surface-muted',

      ghost:
        'text-text hover:bg-surface-muted',
    }

    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'