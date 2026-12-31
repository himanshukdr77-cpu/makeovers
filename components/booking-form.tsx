'use client'
import { useState, type FormEvent } from 'react'
import { whatsappUrl } from '@/lib/contact'

const services = ['Bridal makeup', 'Ring ceremony makeup', 'Party makeup', 'Premium makeup', 'Basic makeup', 'Facial', 'Waxing', 'Cleansing or bleach', 'Other']
const field = 'mt-1 min-h-12 w-full rounded-sm border border-border bg-background px-3 text-base text-foreground focus:border-primary'

export function BookingForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')
  const [error, setError] = useState('')
  const [summary, setSummary] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    setState('busy'); setError('')
    try {
      const res = await fetch('/api/bookings', { method: 'POST', body: JSON.stringify(data) })
      if (!res.ok) throw new Error((await res.json()).error)
      setSummary(`${data.service} on ${data.date} (name: ${data.name})`)
      setState('done')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
      setState('idle')
    }
  }

  return (
    <section id="book" className="page-width py-20">
      <div className="mx-auto max-w-2xl rounded-sm border border-primary/35 bg-card/85 p-6 backdrop-blur-md sm:p-10">
        <h2 className="section-heading">Request your date</h2>
        {state === 'done' ? (
          <div role="status" className="mt-6 space-y-4">
            <p>Request sent. It is confirmed only after we speak with you.</p>
            <a className="gold-link" href={whatsappUrl(summary)} target="_blank" rel="noopener noreferrer">Also send on WhatsApp</a>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <label>Name<input className={field} name="name" required autoComplete="name" /></label>
            <label>Mobile number<input className={field} name="phone" type="tel" required autoComplete="tel" /></label>
            <label>Service<select className={field} name="service" required>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label>Preferred date<input className={field} name="date" type="date" required /></label>
            <label className="sm:col-span-2">Area in Yamunanagar<input className={field} name="area" required /></label>
            <label className="sm:col-span-2">Notes (optional)<textarea className={`${field} py-2`} name="notes" rows={3} /></label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {error && <p role="alert" className="text-primary sm:col-span-2">{error}</p>}
            <button disabled={state === 'busy'} className="gold-link sm:col-span-2">{state === 'busy' ? 'Sending…' : 'Send request'}</button>
          </form>
        )}
      </div>
    </section>
  )
}
