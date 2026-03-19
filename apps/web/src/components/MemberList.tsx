import type { Member } from '../types'
import { EmptyState } from './EmptyState'
import { MemberListItem } from './MemberListItem'

type MemberListProps = {
  members: Member[]
  onSelectMember?: (memberId: string) => void
}

export function MemberList({ members, onSelectMember }: MemberListProps) {
  if (!members.length) {
    return (
      <EmptyState
        title="No members found"
        description="Try another search or create a new member."
      />
    )
  }

  return (
    <div>
      {members.map((member) => (
        <MemberListItem
          key={member.id}
          member={member}
          onClick={onSelectMember}
        />
      ))}
    </div>
  )
}