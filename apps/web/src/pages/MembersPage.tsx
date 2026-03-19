import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../components/AppShell'
import { Button } from '../components/Button'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { MemberList } from '../components/MemberList'
import { MemberSearchBar } from '../components/MemberSearchBar'
import { PageHeader } from '../components/PageHeader'
import { useDebounce } from '../hooks/useDebounce'
import { useMembers } from '../hooks/useMembers'

const MembersPage = () => {
    const navigate = useNavigate()
    const [search, setSearch] = useState('')
    const debouncedSearch = useDebounce(search, 300)
    const { members, loading, error, refetch } = useMembers(debouncedSearch)

    return (
        <AppShell>
            <PageHeader
                title="Members"
                subtitle="Search the roster or create a new member profile."
                action={
                    <Button type="button" onClick={() => navigate('/members/new')}>
                        Create Member
                    </Button>
                }
            />

            <MemberSearchBar value={search} onChange={setSearch} onSubmit={refetch} />

            {loading ? <LoadingState message="Loading members..." /> : null}
            {error ? <ErrorState message={error} onRetry={() => void refetch()} /> : null}
            {!loading && !error ? (
                <MemberList
                    members={members}
                    onSelectMember={(memberId) => navigate(`/members/${memberId}`)}
                />
            ) : null}
        </AppShell>
    )
}

export default MembersPage