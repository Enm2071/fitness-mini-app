export type BillingInterval = 'MONTHLY' | 'YEARLY'

export type Plan = {
  id: string
  name: string
  description: string | null
  priceCents: number
  billingInterval: BillingInterval
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type MembershipStatus = 'ACTIVE' | 'CANCELED' | 'ENDED'

export type Membership = {
  id: string
  memberId: string
  planId: string
  startDate: string
  endDate: string | null
  cancellationEffectiveDate: string | null
  createdAt: string
  updatedAt: string
}

export type ActiveMembership = {
  id: string
  memberId: string
  planId: string
  startDate: string
  endDate: string | null
  cancellationEffectiveDate: string | null
  isActive: boolean
  status: MembershipStatus
  plan: Plan
}

export type CheckIn = {
  id: string
  memberId: string
  membershipId: string
  checkedInAt: string
}



export type Member = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  createdAt: string
  updatedAt: string
}

export type MemberSummary = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  activeMembership: ActiveMembership | null
  memberships?: Membership[]
  lastCheckInAt: string | null
  checkInCountLast30Days: number
  recentCheckIns?: CheckIn[]
}



export type CreateMemberFormValues = {
  firstName: string
  lastName: string
  email: string
  phone?: string
}

export type AssignMembershipFormValues = {
  planId: string
  startDate: string
}

export type CancelMembershipFormValues = {
  cancellationEffectiveDate: string
}

export type MemberSearchFormValues = {
  query: string
}


export type ApiError = {
  message: string
  code?: string
  details?: unknown
}

export type ApiResponse<T> = {
  data: T
  message?: string
}

export type PaginatedResponse<T> = {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export type MembersListResponse = Member[]

export type MemberSummaryResponse = MemberSummary

export type PlansListResponse = Plan[]

export type CreateMemberRequest = {
  firstName: string
  lastName: string
  email: string
  phone?: string
}

export type CreateMemberResponse = Member

export type AssignMembershipRequest = {
  planId: string
  startDate: string
}

export type AssignMembershipResponse = Membership

export type CancelMembershipRequest = {
  cancellationEffectiveDate: string
}

export type CancelMembershipResponse = Membership

export type RecordCheckInRequest = Record<string, never>

export type RecordCheckInResponse = CheckIn

export type MemberSearchQuery = {
  q?: string
}


export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export type Option = {
  label: string
  value: string
}

export type Nullable<T> = T | null

export type Maybe<T> = T | null | undefined