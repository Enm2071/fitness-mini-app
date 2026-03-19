import { useState } from 'react'
import type { CancelMembershipFormValues } from '../types'
import { Button } from './Button'

type CancelMembershipFormProps = {
  loading?: boolean
  disabled?: boolean
  onSubmit: (values: CancelMembershipFormValues) => void | Promise<void>
}

export function CancelMembershipForm({
  loading = false,
  disabled = false,
  onSubmit,
}: CancelMembershipFormProps) {
  const [cancellationEffectiveDate, setCancellationEffectiveDate] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!cancellationEffectiveDate) {
      setError('Cancellation effective date is required')
      return
    }

    setError(null)
    await onSubmit({ cancellationEffectiveDate })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Cancel Membership</h3>

      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="cancellationEffectiveDate"
          style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}
        >
          Effective Date
        </label>

        <input
          id="cancellationEffectiveDate"
          type="date"
          value={cancellationEffectiveDate}
          onChange={(e) => setCancellationEffectiveDate(e.target.value)}
          disabled={disabled || loading}
          style={{
            width: '100%',
            padding: 10,
            borderRadius: 6,
            border: '1px solid #ccc',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}

      <Button type="submit" loading={loading} disabled={disabled}>
        Cancel Membership
      </Button>
    </form>
  )
}