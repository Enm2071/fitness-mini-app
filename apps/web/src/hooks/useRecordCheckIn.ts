import { useCallback } from 'react'
import { recordCheckIn as recordCheckInRequest } from '../api/checkins.api'
import type { CheckIn } from '../types'
import { getErrorMessage } from '../utils'
import { useAsyncState } from './useAsyncState'

export type UseRecordCheckInResult = {
  recordCheckIn: () => Promise<CheckIn | null>
  loading: boolean
  error: string | null
  success: boolean
  reset: () => void
}

export function useRecordCheckIn(memberId?: string): UseRecordCheckInResult {
  const asyncState = useAsyncState()

  const handleRecordCheckIn = useCallback(async (): Promise<CheckIn | null> => {
    if (!memberId) {
      asyncState.fail('Member ID is required')
      return null
    }

    try {
      asyncState.start()
      const checkIn = await recordCheckInRequest(memberId)
      asyncState.succeed()
      return checkIn
    } catch (error) {
      asyncState.fail(getErrorMessage(error, 'Failed to record check-in'))
      return null
    }
  }, [asyncState, memberId])

  return {
    recordCheckIn: handleRecordCheckIn,
    loading: asyncState.loading,
    error: asyncState.error,
    success: asyncState.success,
    reset: asyncState.reset,
  }
}
