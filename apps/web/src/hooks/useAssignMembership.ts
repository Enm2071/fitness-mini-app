import { useCallback } from 'react'
import { assignMembership as assignMembershipRequest } from '../api/memberships.api'
import type { AssignMembershipFormValues, Membership } from '../types'
import { getErrorMessage } from '../utils'
import { useAsyncState } from './useAsyncState'

export type UseAssignMembershipResult = {
  assignMembership: (
    values: AssignMembershipFormValues
  ) => Promise<Membership | null>
  loading: boolean
  error: string | null
  success: boolean
  reset: () => void
}

export function useAssignMembership(memberId?: string): UseAssignMembershipResult {
  const asyncState = useAsyncState()

  const handleAssignMembership = useCallback(
    async (values: AssignMembershipFormValues): Promise<Membership | null> => {
      if (!memberId) {
        asyncState.fail('Member ID is required')
        return null
      }

      try {
        asyncState.start()
        const membership = await assignMembershipRequest(memberId, values)
        asyncState.succeed()
        return membership
      } catch (error) {
        asyncState.fail(getErrorMessage(error, 'Failed to assign membership'))
        return null
      }
    },
    [asyncState, memberId]
  )

  return {
    assignMembership: handleAssignMembership,
    loading: asyncState.loading,
    error: asyncState.error,
    success: asyncState.success,
    reset: asyncState.reset,
  }
}
