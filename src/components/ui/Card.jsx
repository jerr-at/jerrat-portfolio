export function Card({ children, className = '', hover = true, as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={`group relative rounded-2xl border border-border bg-surface ${
        hover
          ? 'transition-all duration-300 ease-product hover:-translate-y-0.5 hover:border-border-hover hover:bg-surface-raised hover:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)]'
          : ''
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
