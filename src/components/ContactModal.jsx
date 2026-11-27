import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { profile } from '../data/data'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

function ContactModal({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  // Close with the Escape key, and stop the page scrolling behind the popup
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!ACCESS_KEY) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${form.name}`,
          from_name: 'Portfolio website',
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <h3 id="modal-title">Say hello</h3>
        <p className="modal-sub">Your message goes straight to my inbox.</p>

        {status === 'success' ? (
          <p className="modal-msg ok">
            Thank you. Your message was sent, and I will reply to your email soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>
              Your name
              <input type="text" name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Your email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
            </label>

            {status === 'error' && (
              <p className="modal-msg bad">
                The message could not be sent. Please email me directly at{' '}
                <a href={`mailto:${profile.email}`}>{profile.email}</a>.
              </p>
            )}

            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message →'}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  )
}

export default ContactModal