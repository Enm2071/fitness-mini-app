import { useCallback } from 'react'
import { cancelMembership as cancelMembershipRequest } from '../api/memberships.api'
import type { CancelMembershipFormValues, Membership } from '../types'
import { getErrorMessage } from '../utils'
import { useAsyncState } from './useAsyncState'

export type UseCancelMembershipResult = {
  cancelMembership: (
    values: CancelMembershipFormValues
  ) => Promise<Membership | null>
  loading: boolean
  error: string | null
  success: boolean
  reset: () => void
}

export function useCancelMembership(
  membershipId?: string
): UseCancelMembershipResult {
  const asyncState = useAsyncState()

  const handleCancelMembership = useCallback(
    async (values: CancelMembershipFormValues): Promise<Membership | null> => {
      if (!membershipId) {
        asyncState.fail('Membership ID is required')
        return null
      }

      try {
        asyncState.start()
        const membership = await cancelMembershipRequest(membershipId, values)
        asyncState.succeed()
        return membership
      } catch (error) {
        asyncState.fail(getErrorMessage(error, 'Failed to cancel membership'))
        return null
      }
    },
    [asyncState, membershipId]
  )

  return {
    cancelMembership: handleCancelMembership,
    loading: asyncState.loading,
    error: asyncState.error,
    success: asyncState.success,
    reset: asyncState.reset,
  }
}
