import { useCallback, useEffect, useState } from 'react'
import { getPlans } from '../api/plans.api'
import type { Plan } from '../types'
import { getErrorMessage } from '../utils'

export type UsePlansResult = {
  plans: Plan[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function usePlans(): UsePlansResult {
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPlans = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getPlans()
      setPlans(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load plans'))
      setPlans([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void fetchPlans()
  }, [fetchPlans])

  return {
    plans,
    loading,
    error,
    refetch: fetchPlans,
  }
}