import type { ReactNode } from 'react'

type PageHeaderProps = {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 16,
        marginBottom: 24,
      }}
    >
      <div>
        <h1 style={{ margin: 0 }}>{title}</h1>
        {subtitle ? (
          <p style={{ marginTop: 8, color: '#555' }}>{subtitle}</p>
        ) : null}
      </div>

      {action ? <div>{action}</div> : null}
    </header>
  )
}