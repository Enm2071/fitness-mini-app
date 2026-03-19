import { useCallback, useEffect, useState } from 'react'
import { getMemberById } from '../api/members.api'
import type { MemberSummary } from '../types'
import { getErrorMessage } from '../utils'

export type UseMemberResult = {
  member: MemberSummary | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

export function useMember(memberId?: string): UseMemberResult {
  const [member, setMember] = useState<MemberSummary | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchMember = useCallback(async () => {
    if (!memberId) {
      setMember(null)
      setError(null)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      setError(null)

      const data = await getMemberById(memberId)
      setMember(data)
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load member'))
      setMember(null)
    } finally {
      setLoading(false)
    }
  }, [memberId])

  useEffect(() => {
    void fetchMember()
  }, [fetchMember])

  return {
    member,
    loading,
    error,
    refetch: fetchMember,
  }
}