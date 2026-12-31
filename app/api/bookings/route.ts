import { randomUUID, timingSafeEqual } from 'node:crypto'
import { listBookings, saveBooking } from '@/lib/bookings'

const hits = new Map<string, number[]>() // basic per-instance rate limit
const fail = (error: string, status: number) => Response.json({ error }, { status })

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local'
  const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 600_000)
  if (recent.length >= 5) return fail('Too many requests. Please message on WhatsApp.', 429)
  hits.set(ip, [...recent, Date.now()])

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return fail('Please fill in the form again.', 400)
  if (body.website) return Response.json({ ok: true }) // spam trap
  const text = (key: string, max: number) => String(body[key] ?? '').trim().slice(0, max)
  const booking = { name: text('name', 60), phone: text('phone', 20).replace(/[^\d+]/g, ''), service: text('service', 60), date: text('date', 10), area: text('area', 100), notes: text('notes', 500) }
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  if (!booking.name || !booking.service || !booking.area) return fail('Add your name, service and area.', 400)
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(booking.phone)) return fail('Enter a valid 10-digit mobile number.', 400)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(booking.date) || booking.date < today) return fail('Choose today or a later date.', 400)

  try {
    await saveBooking({ ...booking, id: randomUUID(), createdAt: new Date().toISOString() })
  } catch {
    return fail('Could not save your request. Please message on WhatsApp.', 503)
  }
  return Response.json({ ok: true })
}

export async function GET(request: Request) {
  const key = Buffer.from(process.env.ADMIN_KEY ?? '')
  const given = Buffer.from(request.headers.get('x-admin-key') ?? '')
  if (!key.length || key.length !== given.length || !timingSafeEqual(key, given)) return fail('Wrong password.', 401)
  try {
    return Response.json({ bookings: await listBookings() })
  } catch {
    return fail('Could not load bookings.', 503)
  }
}
