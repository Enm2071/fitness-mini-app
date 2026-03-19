import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export function Input({ label, error, id, ...props }: InputProps) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label
        htmlFor={id}
        style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}
      >
        {label}
      </label>

      <input
        id={id}
        {...props}
        style={{
          width: '100%',
          padding: 10,
          borderRadius: 6,
          border: '1px solid #ccc',
          boxSizing: 'border-box',
        }}
      />

      {error ? (
        <p style={{ color: 'crimson', marginTop: 6, marginBottom: 0 }}>
          {error}
        </p>
      ) : null}
    </div>
  )
}