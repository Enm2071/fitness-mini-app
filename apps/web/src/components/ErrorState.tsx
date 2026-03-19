import { Button } from './Button'

type ErrorStateProps = {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      style={{
        border: '1px solid #f1b0b7',
        background: '#fff5f6',
        padding: 16,
        borderRadius: 8,
        marginBottom: 16,
      }}
    >
      <p style={{ marginTop: 0 }}>{message}</p>
      {onRetry ? (
        <Button type="button" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  )
}