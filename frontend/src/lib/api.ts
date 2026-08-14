const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

const TOKEN_KEY = 'brainly.token'

export type Content = {
  _id: string
  title?: string
  link?: string
}

export class ApiError extends Error {}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY)
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken()
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')
  if (token) {
    headers.set('Authorization', token)
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers })
  } catch {
    throw new ApiError('Cannot reach the server. Is the API running?')
  }

  const text = await response.text()
  const payload: unknown = text ? JSON.parse(text) : {}
  const message =
    typeof payload === 'object' && payload !== null && 'message' in payload
      ? String((payload as { message: unknown }).message)
      : ''

  if (!response.ok) {
    throw new ApiError(message || `Request failed with status ${response.status}`)
  }

  return payload as T
}

export function signUp(body: { userName: string; email: string; password: string }) {
  return request<{ token?: string; message: string; error?: unknown }>('/user/signup', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function signIn(body: { email: string; password: string }) {
  return request<{ token?: string; message: string }>('/user/signin', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function listContent(): Promise<Content[]> {
  const data = await request<{ contents?: Content[] }>('/content/content')
  return data.contents ?? []
}

export function createContent(body: { title: string; link: string }) {
  return request<{ createContent: Content }>('/content/create-content', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function deleteContent(body: { title: string; link: string }) {
  return request<unknown>('/content/delete-content', {
    method: 'DELETE',
    body: JSON.stringify(body),
  })
}
