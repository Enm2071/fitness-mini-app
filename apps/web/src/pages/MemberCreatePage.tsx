import { useNavigate } from 'react-router-dom'
import { AppShell } from '../components/AppShell'
import { Card } from '../components/Card'
import { ErrorState } from '../components/ErrorState'
import { MemberForm } from '../components/MemberForm'
import { PageHeader } from '../components/PageHeader'
import { useCreateMember } from '../hooks/useCreateMember'

const MemberCreatePage = () => {
    const navigate = useNavigate()
    const { createMember, loading, error } = useCreateMember()

    return (
        <AppShell>
            <PageHeader
                title="Create Member"
                subtitle="Add a new member to the member management system."
            />

            {error ? <ErrorState message={error} /> : null}

            <Card>
                <MemberForm
                    loading={loading}
                    onSubmit={async (values) => {
                        const member = await createMember(values)

                        if (member) {
                            navigate(`/members/${member.id}`)
                        }
                    }}
                />
            </Card>
        </AppShell>
    )
}

export default MemberCreatePage