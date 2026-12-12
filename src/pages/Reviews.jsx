import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Honeypot from '../components/Honeypot.jsx'
import { reviewsPage, ratingLabels } from '../data/reviews.js'

const copy = reviewsPage
const inputClass =
  'w-full border border-steel-line bg-steel-panel px-4 py-3 text-sm text-steel-bright outline-none focus:border-signal'
const EMPTY_FORM = { rating: 0, name: '', title: '', company: '', location: '', body: '', email: '', consent: false }

const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const VIDEO_TYPES = ['video/mp4', 'video/quicktime', 'video/webm']
const EXT_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm' }
const MB = 1024 * 1024

function fileType(file) {
  const t = (file.type || '').toLowerCase()
  if (PHOTO_TYPES.includes(t) || VIDEO_TYPES.includes(t)) return t
  return EXT_TYPES[(file.name.split('.').pop() || '').toLowerCase()] || ''
}

function putFile(url, file, type, apiKey, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url)
    xhr.setRequestHeader('content-type', type)
    xhr.setRequestHeader('cache-control', 'max-age=3600')
    xhr.setRequestHeader('x-upsert', 'false')
    if (apiKey) xhr.setRequestHeader('apikey', apiKey)
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total)
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`HTTP ${xhr.status}`)))
    xhr.onerror = () => reject(new Error('network'))
    xhr.send(file)
  })
}

function ReviewMedia({ review }) {
  const [open, setOpen] = useState(null)
  const media = Array.isArray(review.media) ? review.media : []
  if (media.length === 0) return null
  const photos = media.filter((m) => m.kind === 'photo')
  const videos = media.filter((m) => m.kind === 'video')
  return (
    <div className="mt-6 space-y-3">
      {photos.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {photos.map((m, i) => (
            <button
              key={m.url}
              type="button"
              data-cursor-hover
              onClick={() => setOpen(m.url)}
              className="aspect-square overflow-hidden border border-steel-line bg-void"
            >
              <img src={m.url} alt={`${copy.list.photoAlt} ${review.name} (${i + 1})`} loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      {videos.map((m) => (
        <video
          key={m.url}
          src={m.url}
          controls
          preload="metadata"
          playsInline
          aria-label={`${copy.list.videoLabel} ${review.name}`}
          className="w-full border border-steel-line bg-black"
        />
      ))}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          >
            <img src={open} alt={`${copy.list.photoAlt} ${review.name}`} className="max-h-full max-w-full object-contain" />
            <button
              type="button"
              data-cursor-hover
              onClick={() => setOpen(null)}
              className="mono-label absolute right-4 top-4 border border-steel-line bg-void px-4 py-2 text-xs text-steel-bright"
            >
              {copy.list.close}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MediaPicker({ items, setItems, setError, disabled }) {
  const inputRef = useRef(null)
  const m = copy.form.media

  const add = (fileList) => {
    setError('')
    const next = [...items]
    for (const file of Array.from(fileList || [])) {
      const type = fileType(file)
      const isPhoto = PHOTO_TYPES.includes(type)
      const isVideo = VIDEO_TYPES.includes(type)
      if (!isPhoto && !isVideo) return setError(m.badType)
      if (isPhoto && next.filter((x) => x.kind === 'photo').length >= 4) return setError(m.tooManyPhotos)
      if (isVideo && next.filter((x) => x.kind === 'video').length >= 1) return setError(m.tooManyVideos)
      if (isPhoto && file.size > 10 * MB) return setError(m.photoTooBig)
      if (isVideo && file.size > 50 * MB) return setError(m.videoTooBig)
      next.push({ id: `${file.name}-${file.size}-${Math.random()}`, file, type, kind: isPhoto ? 'photo' : 'video', preview: URL.createObjectURL(file), progress: 0 })
      setItems([...next])
    }
  }

  const remove = (id) => {
    const item = items.find((x) => x.id === id)
    if (item) URL.revokeObjectURL(item.preview)
    setItems(items.filter((x) => x.id !== id))
  }

  return (
    <div className="col-span-full">
      <span className="mono-label mb-2 block text-[11px] text-steel-soft">{m.label}</span>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm,.mov"
        className="sr-only"
        onChange={(e) => {
          add(e.target.files)
          e.target.value = ''
        }}
      />
      <button
        type="button"
        data-cursor-hover
        disabled={disabled || items.length >= 5}
        onClick={() => inputRef.current?.click()}
        className="mono-label w-full border border-dashed border-steel-line px-4 py-5 text-xs text-steel-bright transition-colors hover:border-signal hover:text-signal disabled:opacity-50"
      >
        + {m.add}
      </button>
      <div className="mono-label mt-1 text-[10px] text-steel-soft">{m.hint}</div>
      {items.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {items.map((it) => (
            <div key={it.id} className="relative aspect-square overflow-hidden border border-steel-line bg-void">
              {it.kind === 'photo' ? (
                <img src={it.preview} alt={it.file.name} className="h-full w-full object-cover" />
              ) : (
                <video src={it.preview} muted playsInline preload="metadata" className="h-full w-full object-cover" />
              )}
              {it.kind === 'video' && (
                <span className="mono-label absolute left-1 top-1 bg-void/80 px-1.5 py-0.5 text-[9px] text-signal">Video</span>
              )}
              {disabled ? (
                <div className="absolute inset-x-0 bottom-0 h-1.5 bg-void/80">
                  <div className="h-full bg-signal transition-all" style={{ width: `${Math.round(it.progress * 100)}%` }} />
                </div>
              ) : (
                <button
                  type="button"
                  data-cursor-hover
                  onClick={() => remove(it.id)}
                  aria-label={`${m.remove} ${it.file.name}`}
                  className="mono-label absolute right-1 top-1 bg-void/85 px-2 py-1 text-[9px] text-steel-bright hover:text-signal"
                >
                  {m.remove}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function monthYear(value) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'America/Chicago' })
}

function RatingSquares({ rating }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-3 w-3 border ${n <= rating ? 'border-signal bg-signal shadow-signal' : 'border-steel-line bg-transparent'}`}
        />
      ))}
      <span className="mono-label ml-2 text-[10px] text-steel-soft">{rating}/5</span>
    </div>
  )
}

function ReviewCard({ review, index }) {
  const byline = [review.title, review.company].filter(Boolean).join(' · ')
  const date = monthYear(review.approvedAt)
  return (
    <Reveal delay={Math.min(index, 6) * 0.08} className="hud-frame border border-steel-line bg-steel-panel/50 p-8 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RatingSquares rating={review.rating} />
        {date && <div className="mono-label text-[10px] text-steel-soft">{date}</div>}
      </div>
      <p className="mt-5 whitespace-pre-line text-lg text-steel-bright">{review.body}</p>
      <div className="mono-label mt-6 text-xs text-signal">{review.name}</div>
      {byline && <div className="mt-1 text-xs text-steel-soft">{byline}</div>}
      {review.location && <div className="mt-1 text-xs text-steel-soft">{review.location}</div>}
      <ReviewMedia review={review} />
    </Reveal>
  )
}

function ReviewList() {
  const [state, setState] = useState({ status: 'loading', reviews: [] })

  useEffect(() => {
    let alive = true
    fetch('/api/reviews', { headers: { accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data) => {
        if (!alive) return
        if (data?.ok && Array.isArray(data.reviews)) setState({ status: 'ready', reviews: data.reviews })
        else setState({ status: 'error', reviews: [] })
      })
      .catch(() => alive && setState({ status: 'error', reviews: [] }))
    return () => {
      alive = false
    }
  }, [])

  if (state.status === 'loading') {
    return <p className="mono-label mt-10 text-xs text-steel-soft" role="status">{copy.list.loading}</p>
  }
  if (state.status === 'error') {
    return (
      <div role="status" className="hud-frame mt-10 border border-signal/50 bg-signal/10 p-6 text-sm text-steel-bright">
        {copy.list.error}
      </div>
    )
  }
  if (state.reviews.length === 0) {
    return (
      <div className="hud-frame mt-10 border border-steel-line bg-steel-panel/40 p-8 text-center text-steel-soft">
        {copy.list.empty}
      </div>
    )
  }
  return (
    <div className="mt-10 space-y-8">
      {state.reviews.map((r, i) => (
        <ReviewCard key={r.id || i} review={r} index={i} />
      ))}
    </div>
  )
}

function ReviewForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [hp, setHp] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | done
  const [error, setError] = useState('')
  const [media, setMedia] = useState([])
  const f = copy.form
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.rating) return setError(f.errors.rating)
    if (form.body.trim().length < 20) return setError(f.errors.body)
    if (!form.consent) return setError(f.errors.consent)
    setStatus('submitting')
    try {
      let paths = []
      if (media.length > 0 && !hp) {
        const t = await fetch('/api/reviews?action=upload-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ files: media.map((x) => ({ contentType: x.type, size: x.file.size })) }),
        })
        const tickets = await t.json().catch(() => ({}))
        if (!t.ok || !Array.isArray(tickets?.uploads) || tickets.uploads.length !== media.length) {
          setError(tickets?.message || f.media.uploadFailed)
          setStatus('idle')
          return
        }
        try {
          await Promise.all(
            media.map((x, i) =>
              putFile(tickets.uploads[i].signedUrl, x.file, x.type, tickets.apiKey, (p) =>
                setMedia((cur) => cur.map((c) => (c.id === x.id ? { ...c, progress: p } : c))),
              ),
            ),
          )
        } catch {
          setError(f.media.uploadFailed)
          setStatus('idle')
          return
        }
        paths = tickets.uploads.map((u) => u.path)
      }
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, hp, media: paths }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data?.ok !== false) {
        setStatus('done')
        return
      }
      setError(data?.message || f.genericError)
    } catch {
      setError(f.genericError)
    }
    setStatus('idle')
  }

  if (status === 'done') {
    return (
      <div className="hud-frame mt-10 border border-signal/50 bg-void p-10 text-center" role="status">
        <div className="font-display text-2xl text-steel-bright">{f.successTitle}</div>
        <p className="mt-2 text-steel-soft">{f.success}</p>
        <button
          data-cursor-hover
          type="button"
          onClick={() => document.getElementById('read-reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="mono-label mt-8 inline-block bg-signal px-8 py-4 text-xs text-void transition-opacity hover:opacity-90"
        >
          {f.seeOthers}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="relative mt-10 grid gap-5 sm:grid-cols-2">
      <Honeypot value={hp} onChange={setHp} />

      <div className="col-span-full">
        <span className="mono-label mb-2 block text-[11px] text-steel-soft">{f.fields.rating}</span>
        <div className="flex gap-3" role="radiogroup" aria-label="Rating" aria-required="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={form.rating === n}
              aria-label={`${n} out of 5 — ${ratingLabels[n]}`}
              data-cursor-hover
              onClick={() => setForm({ ...form, rating: n })}
              className={`flex-1 border px-2 py-3 font-mono text-sm transition-colors ${
                form.rating === n
                  ? 'border-signal bg-signal/10 text-signal'
                  : 'border-steel-line text-steel-soft hover:border-steel-soft'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <div className="mono-label mt-2 h-4 text-[10px] text-signal">
          {form.rating ? `${form.rating}/5 — ${ratingLabels[form.rating]}` : ''}
        </div>
      </div>

      <input required minLength={2} maxLength={80} placeholder={f.fields.name} aria-label={f.fields.name} value={form.name} onChange={set('name')} className={inputClass} />
      <input maxLength={80} placeholder={f.fields.title} aria-label={f.fields.title} value={form.title} onChange={set('title')} className={inputClass} />
      <input maxLength={80} placeholder={f.fields.company} aria-label={f.fields.company} value={form.company} onChange={set('company')} className={inputClass} />
      <input maxLength={80} placeholder={f.fields.location} aria-label={f.fields.location} value={form.location} onChange={set('location')} className={inputClass} />

      <div className="col-span-full">
        <textarea
          required
          minLength={20}
          maxLength={2000}
          rows={6}
          placeholder={f.fields.body}
          aria-label={f.fields.body}
          value={form.body}
          onChange={set('body')}
          className={inputClass}
        />
        <div className="mono-label mt-1 flex justify-between text-[10px] text-steel-soft">
          <span>{f.bodyHint}</span>
          <span>{form.body.length}/2000</span>
        </div>
      </div>

      <input
        required
        type="email"
        maxLength={254}
        placeholder={f.fields.email}
        aria-label={f.fields.email}
        value={form.email}
        onChange={set('email')}
        className={`${inputClass} col-span-full`}
      />

      <MediaPicker items={media} setItems={setMedia} setError={setError} disabled={status === 'submitting'} />

      <label className="col-span-full flex items-start gap-3 text-sm text-steel-soft" data-cursor-hover>
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-1 h-4 w-4 shrink-0 accent-signal"
        />
        <span>{f.consent}</span>
      </label>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            role="alert"
            className="col-span-full overflow-hidden border border-signal bg-signal/10 px-4 py-3 text-sm text-steel-bright"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        data-cursor-hover
        type="submit"
        disabled={status === 'submitting'}
        className="mono-label col-span-full bg-signal py-4 text-xs text-void transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === 'submitting' ? (media.length ? `${f.media.uploading}…` : f.submitting) : f.submit}
      </button>
    </form>
  )
}

export default function Reviews() {
  return (
    <>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} subtitle={copy.hero.subtitle} />

      <section id="write-a-review" className="bg-steel-panel/40 py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <Reveal>
            <div className="mono-label text-xs text-signal">{copy.form.eyebrow}</div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-steel-bright md:text-4xl">{copy.form.title}</h2>
            <p className="mt-4 max-w-2xl text-steel-soft">{copy.form.lead}</p>
          </Reveal>
          <ReviewForm />
        </div>
      </section>

      <section id="read-reviews" className="border-t border-steel-line py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <Reveal>
            <div className="mono-label text-xs text-signal">{copy.list.eyebrow}</div>
            <h2 className="mt-3 font-display text-3xl font-semibold text-steel-bright md:text-4xl">{copy.list.title}</h2>
          </Reveal>
          <ReviewList />
        </div>
      </section>
    </>
  )
}
