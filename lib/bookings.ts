import { mkdir, readFile, appendFile } from 'node:fs/promises'
import path from 'node:path'

export type Booking = { id: string; createdAt: string; name: string; phone: string; service: string; date: string; area: string; notes: string }

const url = process.env.UPSTASH_REDIS_REST_URL
const token = process.env.UPSTASH_REDIS_REST_TOKEN
const file = path.join(process.cwd(), 'data', 'bookings.jsonl')

async function redis(command: string[]) {
  const res = await fetch(url!, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(command), cache: 'no-store' })
  if (!res.ok) throw new Error('Storage failed')
  return (await res.json()).result
}

export async function saveBooking(booking: Booking) {
  if (url && token) return void (await redis(['LPUSH', 'bookings', JSON.stringify(booking)]))
  if (process.env.VERCEL) throw new Error('Database not configured')
  await mkdir(path.dirname(file), { recursive: true })
  await appendFile(file, JSON.stringify(booking) + '\n')
}

export async function listBookings(): Promise<Booking[]> {
  const rows: string[] = url && token
    ? await redis(['LRANGE', 'bookings', '0', '199'])
    : (await readFile(file, 'utf8').catch(() => '')).split('\n').filter(Boolean).reverse().slice(0, 200)
  return rows.map((row) => JSON.parse(row))
}
