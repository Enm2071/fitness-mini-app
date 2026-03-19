import { Card } from './Card'
import { formatDateTime } from '../utils'

type CheckInStatsProps = {
  lastCheckInAt: string | null
  checkInCountLast30Days: number
}

export function CheckInStats({
  lastCheckInAt,
  checkInCountLast30Days,
}: CheckInStatsProps) {
  return (
    <Card title="Check-in Stats">
      <p>
        <strong>Last Check-in:</strong>{' '}
        {lastCheckInAt ? formatDateTime(lastCheckInAt) : 'No check-ins yet'}
      </p>
      <p>
        <strong>Check-ins in last 30 days:</strong> {checkInCountLast30Days}
      </p>
    </Card>
  )
}