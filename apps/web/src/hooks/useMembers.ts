import { useCallback, useEffect, useState } from 'react'
import { getMembers } from '../api/members.api'
import type { Member } from '../types'
import { getErrorMessage } from '../utils'

export type UseMembersResult = {
  members: Member[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useMembers(query: string): UseMembersResult {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMembers = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getMembers(query)
      setMembers(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load members'))
      setMembers([])
    } finally {
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    void fetchMembers()
  }, [fetchMembers])

  return {
    members,
    loading,
    error,
    refetch: fetchMembers,
  }
}