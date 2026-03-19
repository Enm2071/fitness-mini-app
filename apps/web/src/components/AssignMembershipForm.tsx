import { useState } from 'react'
import type { AssignMembershipFormValues, Plan } from '../types'
import { Button } from './Button'

type AssignMembershipFormProps = {
  plans: Plan[]
  loading?: boolean
  disabled?: boolean
  onSubmit: (values: AssignMembershipFormValues) => void | Promise<void>
}

export function AssignMembershipForm({
  plans,
  loading = false,
  disabled = false,
  onSubmit,
}: AssignMembershipFormProps) {
  const [planId, setPlanId] = useState('')
  const [startDate, setStartDate] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!planId) {
      setError('Please select a plan')
      return
    }

    if (!startDate) {
      setError('Start date is required')
      return
    }

    setError(null)
    await onSubmit({ planId, startDate })
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Assign Membership</h3>

      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="planId"
          style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}
        >
          Plan
        </label>

        <select
          id="planId"
          value={planId}
          onChange={(e) => setPlanId(e.target.value)}
          disabled={disabled || loading}
          style={{
            width: '100%',
            padding: 10,
            borderRadius: 6,
            border: '1px solid #ccc',
          }}
        >
          <option value="">Select a plan</option>
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="startDate"
          style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}
        >
          Start Date
        </label>

        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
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
        Assign Membership
      </Button>
    </form>
  )
}