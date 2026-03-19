import type { RecordCheckInResponse } from '../types'
import { apiClient } from './client'

export function recordCheckIn(memberId: string) {
  return apiClient<RecordCheckInResponse>(`/members/${memberId}/check-ins`, {
    method: 'POST',
    body: JSON.stringify({}),
  })
}
