type MemberSearchBarProps = {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
}

export function MemberSearchBar({
  value,
  onChange,
  onSubmit,
}: MemberSearchBarProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.()
      }}
      style={{
        display: 'flex',
        gap: 8,
        marginBottom: 16,
      }}
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name or email"
        style={{
          flex: 1,
          padding: 10,
          borderRadius: 6,
          border: '1px solid #ccc',
        }}
      />

      <button
        type="submit"
        style={{
          padding: '10px 14px',
          borderRadius: 6,
          border: '1px solid #ccc',
        }}
      >
        Search
      </button>
    </form>
  )
}