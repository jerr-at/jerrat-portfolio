import { forwardRef } from 'react'

const variants = {
  primary:
    'bg-ink text-canvas hover:bg-ink/90 border border-ink',
  secondary:
    'bg-transparent text-ink border border-border hover:border-border-hover hover:bg-surface',
  ghost:
    'bg-transparent text-ink-muted hover:text-ink border border-transparent',
  accent:
    'bg-accent text-white hover:bg-accent-hover border border-accent hover:shadow-[0_8px_24px_-8px_rgba(10,132,255,0.6)]',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
}

/**
 * Shared button/link primitive. Renders an <a> when `href` is provided
 * (external links always open safely in a new tab), otherwise a <button>.
 */
export const Button = forwardRef(function Button(
  {
    href,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'right',
    className = '',
    children,
    disabled = false,
    external = true,
    ...props
  },
  ref
) {
  const base =
    'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 ease-product active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none whitespace-nowrap'
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={16} strokeWidth={2} aria-hidden="true" />}
    </>
  )

  if (href && !disabled) {
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}
    return (
      <a ref={ref} href={href} className={classes} {...externalProps} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button ref={ref} className={classes} disabled={disabled} {...props}>
      {content}
    </button>
  )
})
