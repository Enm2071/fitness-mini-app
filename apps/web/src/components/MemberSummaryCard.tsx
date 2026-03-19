import type { MemberSummary } from '../types'
import { Card } from './Card'

type MemberSummaryCardProps = {
  member: MemberSummary
}

export function MemberSummaryCard({ member }: MemberSummaryCardProps) {
  return (
    <Card title="Member Summary">
      <p>
        <strong>Name:</strong> {member.firstName} {member.lastName}
      </p>
      <p>
        <strong>Email:</strong> {member.email}
      </p>
      <p>
        <strong>Phone:</strong> {member.phone || '—'}
      </p>
      <p>
        <strong>Membership Status:</strong>{' '}
        {member.activeMembership ? member.activeMembership.status : 'No active membership'}
      </p>
    </Card>
  )
}