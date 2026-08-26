export type ContactPayload = {
  firstName: string
  email: string
  phone: string
  message: string
}

export type ContactResponse = {
  ok: boolean
  error?: string
}

export const CONTACT_FALLBACK_ERROR = 'Something went wrong. Please try again.'

export function readContactPayload(form: HTMLFormElement): ContactPayload {
  const data = new FormData(form)
  return {
    firstName: String(data.get('firstName') ?? ''),
    email: String(data.get('email') ?? ''),
    phone: String(data.get('phone') ?? ''),
    message: String(data.get('message') ?? ''),
  }
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  try {
    const result = (await response.json()) as ContactResponse
    if (!response.ok || !result.ok) {
      return { ok: false, error: result.error ?? CONTACT_FALLBACK_ERROR }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: CONTACT_FALLBACK_ERROR }
  }
}
