import type { ApiError } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export class ApiClientError extends Error {
  readonly status: number
  readonly code?: string
  readonly details?: unknown

  constructor(
    message: string,
    status: number,
    code?: string,
    details?: unknown
  ) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.code = code
    this.details = details
  }
}

export async function apiClient<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })

  const text = await response.text()
  const payload = text ? (JSON.parse(text) as T | ApiError) : null

  if (!response.ok) {
    const errorPayload = payload as ApiError | null
    throw new ApiClientError(
      errorPayload?.message ?? 'Request failed',
      response.status,
      errorPayload?.code,
      errorPayload?.details
    )
  }

  return payload as T
}
