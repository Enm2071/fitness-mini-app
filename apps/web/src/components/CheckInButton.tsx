import { Button } from './Button'

type CheckInButtonProps = {
  canCheckIn: boolean
  loading?: boolean
  onCheckIn: () => void | Promise<void>
}

export function CheckInButton({
  canCheckIn,
  loading = false,
  onCheckIn,
}: CheckInButtonProps) {
  return (
    <Button
      type="button"
      onClick={onCheckIn}
      loading={loading}
      disabled={!canCheckIn}
    >
      Record Check-in
    </Button>
  )
}