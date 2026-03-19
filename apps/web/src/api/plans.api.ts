import type { PlansListResponse } from '../types'
import { apiClient } from './client'

export function getPlans() {
  return apiClient<PlansListResponse>('/plans')
}
