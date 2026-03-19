import { apiClient } from './client'
import type {
  CreateMemberRequest,
  CreateMemberResponse,
  MembersListResponse,
  MemberSummaryResponse,
} from '../types'

export function getMembers(query?: string) {
  const search = query?.trim()
    ? `?q=${encodeURIComponent(query.trim())}`
    : ''

  return apiClient<MembersListResponse>(`/members${search}`)
}

export function getMemberById(memberId: string) {
  return apiClient<MemberSummaryResponse>(`/members/${memberId}`)
}

export function createMember(payload: CreateMemberRequest) {
  return apiClient<CreateMemberResponse>('/members', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
