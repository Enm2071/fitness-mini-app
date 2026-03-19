import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  title?: string
}

export function Card({ children, title }: CardProps) {
  return (
    <section
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 16,
        marginBottom: 16,
        background: '#fff',
      }}
    >
      {title ? <h2 style={{ marginTop: 0 }}>{title}</h2> : null}
      {children}
    </section>
  )
}