import { useCallback, useState } from 'react'

export type AsyncState = {
  loading: boolean
  error: string | null
  success: boolean
}

export type UseAsyncStateResult = AsyncState & {
  start: () => void
  fail: (message: string) => void
  succeed: () => void
  reset: () => void
}

export function useAsyncState(): UseAsyncStateResult {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const start = useCallback(() => {
    setLoading(true)
    setError(null)
    setSuccess(false)
  }, [])

  const fail = useCallback((message: string) => {
    setLoading(false)
    setError(message)
    setSuccess(false)
  }, [])

  const succeed = useCallback(() => {
    setLoading(false)
    setError(null)
    setSuccess(true)
  }, [])

  const reset = useCallback(() => {
    setLoading(false)
    setError(null)
    setSuccess(false)
  }, [])

  return {
    loading,
    error,
    success,
    start,
    fail,
    succeed,
    reset,
  }
}