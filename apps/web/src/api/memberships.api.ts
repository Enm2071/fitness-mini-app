import type {
  AssignMembershipRequest,
  AssignMembershipResponse,
  CancelMembershipRequest,
  CancelMembershipResponse,
} from '../types'
import { apiClient } from './client'

export function assignMembership(memberId: string, payload: AssignMembershipRequest) {
  return apiClient<AssignMembershipResponse>(`/members/${memberId}/memberships`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function cancelMembership(
  membershipId: string,
  payload: CancelMembershipRequest
) {
  return apiClient<CancelMembershipResponse>(`/memberships/${membershipId}/cancel`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
