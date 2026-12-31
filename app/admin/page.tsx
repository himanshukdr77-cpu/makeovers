'use client'
import { useState, type FormEvent } from 'react'
import type { Booking } from '@/lib/bookings'

export default function Admin() {
  const [key, setKey] = useState('')
  const [list, setList] = useState<Booking[] | null>(null)
  const [error, setError] = useState('')

  async function load(e: FormEvent) {
    e.preventDefault()
    const res = await fetch('/api/bookings', { headers: { 'x-admin-key': key }, cache: 'no-store' })
    const data = await res.json()
    setError(data.error ?? ''); setList(data.bookings ?? null)
  }

  return (
    <main className="page-width py-10">
      <h1 className="section-heading">Booking requests</h1>
      <form onSubmit={load} className="mt-6 flex flex-wrap gap-3">
        <input type="password" aria-label="Admin password" placeholder="Admin password" value={key} onChange={(e) => setKey(e.target.value)} className="min-h-12 rounded-sm border border-border bg-card px-3" />
        <button className="gold-link">Show bookings</button>
      </form>
      {error && <p role="alert" className="mt-4 text-primary">{error}</p>}
      {list?.length === 0 && <p className="mt-6">No requests yet.</p>}
      <ul className="mt-6 space-y-3">
        {list?.map((b) => (
          <li key={b.id} className="border border-border bg-card p-4">
            <p className="font-serif text-2xl">{b.name}: {b.service}</p>
            <p>{b.date}, {b.area}</p>
            <a className="text-primary underline" href={`tel:${b.phone}`}>{b.phone}</a>
            {b.notes && <p className="text-muted-foreground">{b.notes}</p>}
          </li>
        ))}
      </ul>
    </main>
  )
}
