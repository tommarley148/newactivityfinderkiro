import React from 'react'
import { cn } from '@/lib/utils'

// Heading component
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl'
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  color?: 'primary' | 'secondary' | 'muted'
  children: React.ReactNode
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      as: Component = 'h2',
      size = 'xl',
      weight = 'semibold',
      color = 'primary',
      children,
      ...props
    },
    ref
  ) => {
    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
      '6xl': 'text-6xl',
    }

    const weights = {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    }

    const colors = {
      primary: 'text-secondary-900',
      secondary: 'text-secondary-700',
      muted: 'text-secondary-500',
    }

    return (
      <Component
        className={cn(
          'font-display tracking-tight',
          sizes[size],
          weights[weight],
          colors[color],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Heading.displayName = 'Heading'

// Text component
export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: 'p' | 'span' | 'div'
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl'
  weight?: 'normal' | 'medium' | 'semibold' | 'bold'
  color?: 'primary' | 'secondary' | 'muted' | 'success' | 'error' | 'warning'
  children: React.ReactNode
}

const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  (
    {
      className,
      as: Component = 'p',
      size = 'base',
      weight = 'normal',
      color = 'primary',
      children,
      ...props
    },
    ref
  ) => {
    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
    }

    const weights = {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    }

    const colors = {
      primary: 'text-secondary-900',
      secondary: 'text-secondary-700',
      muted: 'text-secondary-500',
      success: 'text-success-600',
      error: 'text-error-600',
      warning: 'text-warning-600',
    }

    return (
      <Component
        className={cn('font-sans', sizes[size], weights[weight], colors[color], className)}
        ref={ref}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Text.displayName = 'Text'

// Caption component for small text
export interface CaptionProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'xs' | 'sm'
  weight?: 'normal' | 'medium'
  color?: 'primary' | 'secondary' | 'muted'
  children: React.ReactNode
}

const Caption = React.forwardRef<HTMLSpanElement, CaptionProps>(
  ({ className, size = 'xs', weight = 'normal', color = 'muted', children, ...props }, ref) => {
    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
    }

    const weights = {
      normal: 'font-normal',
      medium: 'font-medium',
    }

    const colors = {
      primary: 'text-secondary-900',
      secondary: 'text-secondary-700',
      muted: 'text-secondary-500',
    }

    return (
      <span
        className={cn('font-sans', sizes[size], weights[weight], colors[color], className)}
        ref={ref}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Caption.displayName = 'Caption'

// Link component
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  size?: 'xs' | 'sm' | 'base' | 'lg'
  weight?: 'normal' | 'medium' | 'semibold'
  underline?: 'none' | 'hover' | 'always'
  children: React.ReactNode
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  (
    { className, size = 'base', weight = 'medium', underline = 'hover', children, ...props },
    ref
  ) => {
    const sizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
    }

    const weights = {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
    }

    const underlines = {
      none: 'no-underline',
      hover: 'no-underline hover:underline',
      always: 'underline',
    }

    return (
      <a
        className={cn(
          'font-sans text-primary-600 hover:text-primary-700 transition-colors duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-sm',
          sizes[size],
          weights[weight],
          underlines[underline],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </a>
    )
  }
)

Link.displayName = 'Link'

export { Heading, Text, Caption, Link }
