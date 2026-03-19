import { useState } from 'react'
import type { CreateMemberFormValues } from '../types'
import { Button } from './Button'
import { Input } from './Input'

type MemberFormProps = {
  initialValues?: Partial<CreateMemberFormValues>
  loading?: boolean
  submitLabel?: string
  onSubmit: (values: CreateMemberFormValues) => void | Promise<void>
}

export function MemberForm({
  initialValues,
  loading = false,
  submitLabel = 'Create Member',
  onSubmit,
}: MemberFormProps) {
  const [values, setValues] = useState<CreateMemberFormValues>({
    firstName: initialValues?.firstName ?? '',
    lastName: initialValues?.lastName ?? '',
    email: initialValues?.email ?? '',
    phone: initialValues?.phone ?? '',
  })

  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateMemberFormValues, string>>
  >({})

  function updateField(field: keyof CreateMemberFormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  function validate() {
    const nextErrors: Partial<Record<keyof CreateMemberFormValues, string>> = {}

    if (!values.firstName.trim()) nextErrors.firstName = 'First name is required'
    if (!values.lastName.trim()) nextErrors.lastName = 'Last name is required'

    if (!values.email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      nextErrors.email = 'Email is invalid'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!validate()) return
    await onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        id="firstName"
        label="First Name"
        value={values.firstName}
        onChange={(e) => updateField('firstName', e.target.value)}
        error={errors.firstName}
      />

      <Input
        id="lastName"
        label="Last Name"
        value={values.lastName}
        onChange={(e) => updateField('lastName', e.target.value)}
        error={errors.lastName}
      />

      <Input
        id="email"
        label="Email"
        type="email"
        value={values.email}
        onChange={(e) => updateField('email', e.target.value)}
        error={errors.email}
      />

      <Input
        id="phone"
        label="Phone"
        value={values.phone}
        onChange={(e) => updateField('phone', e.target.value)}
      />

      <Button type="submit" loading={loading}>
        {submitLabel}
      </Button>
    </form>
  )
}