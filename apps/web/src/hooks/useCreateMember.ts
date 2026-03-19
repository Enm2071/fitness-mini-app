import { useCallback } from 'react'
import { createMember } from '../api/members.api'
import type { CreateMemberFormValues, Member } from '../types'
import { getErrorMessage } from '../utils'
import { useAsyncState } from './useAsyncState'

export type UseCreateMemberResult = {
  createMember: (values: CreateMemberFormValues) => Promise<Member | null>
  loading: boolean
  error: string | null
  success: boolean
  reset: () => void
}

export function useCreateMember(): UseCreateMemberResult {
  const asyncState = useAsyncState()

  const handleCreateMember = useCallback(
    async (values: CreateMemberFormValues): Promise<Member | null> => {
      try {
        asyncState.start()
        const result = await createMember(values)
        asyncState.succeed()
        return result
      } catch (err) {
        asyncState.fail(getErrorMessage(err, 'Failed to create member'))
        return null
      }
    },
    [asyncState]
  )

  return {
    createMember: handleCreateMember,
    loading: asyncState.loading,
    error: asyncState.error,
    success: asyncState.success,
    reset: asyncState.reset,
  }
}