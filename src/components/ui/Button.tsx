import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = 'primary', size = 'md', loading = false, disabled, children, ...props },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary:
        'bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white shadow-button hover:shadow-button-hover focus:ring-primary-500',
      secondary:
        'bg-secondary-100 hover:bg-secondary-200 active:bg-secondary-300 text-secondary-900 shadow-button hover:shadow-button-hover focus:ring-secondary-500',
      ghost:
        'bg-transparent hover:bg-secondary-100 active:bg-secondary-200 text-secondary-700 hover:text-secondary-900 focus:ring-secondary-500',
      danger:
        'bg-error-500 hover:bg-error-600 active:bg-error-700 text-white shadow-button hover:shadow-button-hover focus:ring-error-500',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-button min-h-[32px]',
      md: 'px-4 py-2 text-base rounded-button min-h-[40px]',
      lg: 'px-6 py-3 text-lg rounded-button min-h-[48px]',
    }

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          loading && 'cursor-wait',
          className
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
