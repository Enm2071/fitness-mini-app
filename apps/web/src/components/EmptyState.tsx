type EmptyStateProps = {
  title: string
  description?: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div
      style={{
        border: '1px dashed #ccc',
        borderRadius: 8,
        padding: 20,
        textAlign: 'center',
      }}
    >
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
    </div>
  )
}