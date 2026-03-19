import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  loading?: boolean
}

export function Button({
  children,
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      style={{
        padding: '10px 14px',
        borderRadius: 6,
        border: '1px solid #ccc',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        background: '#f7f7f7',
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}