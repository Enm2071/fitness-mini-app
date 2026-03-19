import type { Member } from '../types'
import { Button } from './Button'
import { Card } from './Card'

type MemberListItemProps = {
  member: Member
  onClick?: (memberId: string) => void
}

export function MemberListItem({ member, onClick }: MemberListItemProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0 }}>
        {member.firstName} {member.lastName}
      </h3>
      <p>
        <strong>Email:</strong> {member.email}
      </p>
      <p>
        <strong>Phone:</strong> {member.phone || '—'}
      </p>

      {onClick ? (
        <Button type="button" onClick={() => onClick(member.id)}>
          View Summary
        </Button>
      ) : null}
    </Card>
  )
}