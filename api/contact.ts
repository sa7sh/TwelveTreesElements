import { Resend } from 'resend'

const MAX_LENGTH = {
  firstName: 80,
  email: 254,
  phone: 30,
  message: 5000,
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+\d][\d\s().-]{6,29}$/

type ContactFields = {
  firstName: string
  email: string
  phone: string
  message: string
}

function json(status: number, body: { ok: boolean; error?: string }) {
  return Response.json(body, { status })
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readString(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function validate(fields: ContactFields) {
  if (!fields.firstName || fields.firstName.length > MAX_LENGTH.firstName) {
    return 'Please enter your first name.'
  }

  if (
    !fields.email ||
    fields.email.length > MAX_LENGTH.email ||
    !EMAIL_PATTERN.test(fields.email)
  ) {
    return 'Please enter a valid email address.'
  }

  if (
    !fields.phone ||
    fields.phone.length > MAX_LENGTH.phone ||
    !PHONE_PATTERN.test(fields.phone)
  ) {
    return 'Please enter a valid phone number.'
  }

  if (!fields.message || fields.message.length > MAX_LENGTH.message) {
    return 'Please tell us about your project.'
  }

  return null
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  const contactEmail = process.env.CONTACT_EMAIL
  const fromEmail = process.env.RESEND_FROM_EMAIL

  if (!apiKey || !contactEmail || !fromEmail) {
    console.error('Contact API is missing server environment variables.')
    return json(500, { ok: false, error: 'Something went wrong. Please try again.' })
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return json(400, { ok: false, error: 'Please check the form and try again.' })
  }

  if (!isRecord(payload)) {
    return json(400, { ok: false, error: 'Please check the form and try again.' })
  }

  const fields: ContactFields = {
    firstName: readString(payload.firstName),
    email: readString(payload.email),
    phone: readString(payload.phone),
    message: readString(payload.message),
  }

  const validationError = validate(fields)
  if (validationError) {
    return json(400, { ok: false, error: validationError })
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: contactEmail,
    replyTo: fields.email,
    subject: `New Website Enquiry from ${fields.firstName}`,
    text: [
      'New Website Enquiry',
      `First name: ${fields.firstName}`,
      `Email: ${fields.email}`,
      `Phone: ${fields.phone}`,
      '',
      'Message:',
      fields.message,
    ].join('\n'),
    html: `
      <h1>New Website Enquiry</h1>
      <p><strong>First name:</strong> ${escapeHtml(fields.firstName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(fields.phone)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(fields.message).replaceAll('\n', '<br />')}</p>
    `,
  })

  if (error) {
    console.error('Resend failed to send contact email.')
    return json(502, { ok: false, error: 'Something went wrong. Please try again.' })
  }

  return json(200, { ok: true })
}
