import type { ActiveMembership } from '../types'
import { formatCurrency, formatDate } from '../utils'
import { Card } from './Card'

type ActiveMembershipCardProps = {
  membership: ActiveMembership | null
}

export function ActiveMembershipCard({
  membership,
}: ActiveMembershipCardProps) {
  return (
    <Card title="Membership">
      {!membership ? (
        <p>No active membership</p>
      ) : (
        <>
          <p>
            <strong>Status:</strong> {membership.status}
          </p>
          <p>
            <strong>Plan:</strong> {membership.plan.name}
          </p>
          <p>
            <strong>Price:</strong> {formatCurrency(membership.plan.priceCents)} /{' '}
            {membership.plan.billingInterval.toLowerCase()}
          </p>
          <p>
            <strong>Start Date:</strong> {formatDate(membership.startDate)}
          </p>
          <p>
            <strong>Cancellation Date:</strong>{' '}
            {formatDate(membership.cancellationEffectiveDate)}
          </p>
        </>
      )}
    </Card>
  )
}