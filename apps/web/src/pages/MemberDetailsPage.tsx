import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ActiveMembershipCard } from '../components/ActiveMembershipCard'
import { AppShell } from '../components/AppShell'
import { AssignMembershipForm } from '../components/AssignMembershipForm'
import { Button } from '../components/Button'
import { CancelMembershipForm } from '../components/CancelMembershipForm'
import { Card } from '../components/Card'
import { CheckInButton } from '../components/CheckInButton'
import { CheckInStats } from '../components/CheckInStats'
import { ErrorState } from '../components/ErrorState'
import { LoadingState } from '../components/LoadingState'
import { MemberSummaryCard } from '../components/MemberSummaryCard'
import { PageHeader } from '../components/PageHeader'
import { useAssignMembership } from '../hooks/useAssignMembership'
import { useCancelMembership } from '../hooks/useCancelMembership'
import { useMember } from '../hooks/useMember'
import { usePlans } from '../hooks/usePlans'
import { useRecordCheckIn } from '../hooks/useRecordCheckIn'

const MemberDetailsPage = () => {
    const navigate = useNavigate()
    const { memberId } = useParams()
    const { member, loading, error, refetch } = useMember(memberId)
    const {
        plans,
        loading: plansLoading,
        error: plansError,
        refetch: refetchPlans,
    } = usePlans()

    const activeMembership = member?.activeMembership ?? null
    const assignMembership = useAssignMembership(memberId)
    const cancelMembership = useCancelMembership(activeMembership?.id)
    const recordCheckIn = useRecordCheckIn(memberId)

    const mutationError = useMemo(
        () => assignMembership.error ?? cancelMembership.error ?? recordCheckIn.error,
        [assignMembership.error, cancelMembership.error, recordCheckIn.error]
    )

    async function refreshPage() {
        await Promise.all([refetch(), refetchPlans()])
    }

    if (loading) {
        return (
            <AppShell>
                <LoadingState message="Loading member summary..." />
            </AppShell>
        )
    }

    if (error || !member) {
        return (
            <AppShell>
                <PageHeader
                    title="Member Details"
                    action={
                        <Button type="button" onClick={() => navigate('/members')}>
                            Back to Members
                        </Button>
                    }
                />
                <ErrorState
                    message={error ?? 'Member not found'}
                    onRetry={() => void refetch()}
                />
            </AppShell>
        )
    }

    return (
        <AppShell>
            <PageHeader
                title={`${member.firstName} ${member.lastName}`}
                subtitle="Manage membership status and member check-ins."
                action={
                    <Button type="button" onClick={() => navigate('/members')}>
                        Back to Members
                    </Button>
                }
            />

            {plansError ? <ErrorState message={plansError} onRetry={() => void refetchPlans()} /> : null}
            {mutationError ? <ErrorState message={mutationError} /> : null}

            <div className="page-grid">
                <MemberSummaryCard member={member} />
                <ActiveMembershipCard membership={activeMembership} />
                <CheckInStats
                    lastCheckInAt={member.lastCheckInAt}
                    checkInCountLast30Days={member.checkInCountLast30Days}
                />

                <Card title="Visit Actions">
                    <CheckInButton
                        canCheckIn={Boolean(activeMembership)}
                        loading={recordCheckIn.loading}
                        onCheckIn={async () => {
                            const result = await recordCheckIn.recordCheckIn()

                            if (result) {
                                await refetch()
                            }
                        }}
                    />
                </Card>

                <Card>
                    <AssignMembershipForm
                        plans={plans}
                        loading={assignMembership.loading || plansLoading}
                        disabled={Boolean(activeMembership) || plansLoading}
                        onSubmit={async (values) => {
                            const result = await assignMembership.assignMembership(values)

                            if (result) {
                                await refreshPage()
                            }
                        }}
                    />
                </Card>

                {activeMembership ? (
                    <Card>
                        <CancelMembershipForm
                            loading={cancelMembership.loading}
                            onSubmit={async (values) => {
                                const result = await cancelMembership.cancelMembership(values)

                                if (result) {
                                    await refreshPage()
                                }
                            }}
                        />
                    </Card>
                ) : null}
            </div>
        </AppShell>
    )
}

export default MemberDetailsPage