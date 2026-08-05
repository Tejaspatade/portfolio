import { useId, useState, type ChangeEvent, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { FiCheck, FiX, FiSend, FiLoader, FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import emailjs from '@emailjs/browser'
import Section from './Section'
import { site } from '../data/site'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface Toast {
  type: 'success' | 'error'
  message: string
}

const EMPTY_FORM: FormData = { name: '', email: '', subject: '', message: '' }

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

/** With no EmailJS credentials the form would fail silently — fall back to mailto. */
const isFormConfigured = Boolean(
  EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey,
)

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
] as const

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const reduceMotion = useReducedMotion()
  const fieldId = useId()

  // Bots fill every field they find; humans never see this one.
  const [honeypot, setHoneypot] = useState('')

  const showToast = (next: Toast) => {
    setToast(next)
    setTimeout(() => setToast(null), 5000)
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (honeypot) {
      setFormData(EMPTY_FORM)
      return
    }

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      showToast({ type: 'error', message: 'Please fill in all fields.' })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showToast({ type: 'error', message: 'That email address does not look right.' })
      return
    }

    setIsSubmitting(true)

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: site.email,
        },
        EMAILJS.publicKey,
      )

      showToast({ type: 'success', message: "Message sent. I'll get back to you soon." })
      setFormData(EMPTY_FORM)
    } catch {
      showToast({
        type: 'error',
        message: 'Could not send that. Email me directly instead?',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 transition-colors duration-300 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:placeholder:text-zinc-600'

  const labelClass = 'mono-label mb-2 block'

  return (
    <Section
      id="contact"
      index="05"
      label="Contact"
      title="Let's talk"
      intro="Open to conversations about engineering roles, applied-AI work, or anything you're building that needs another pair of hands."
    >
      {/* Toast lives in a live region so it is announced, not just seen */}
      <div
        className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4"
        role="status"
        aria-live="polite"
      >
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-full border px-5 py-3 shadow-lg backdrop-blur-md ${
                toast.type === 'success'
                  ? 'border-primary-500/40 bg-primary-50/95 text-primary-900 dark:bg-primary-950/90 dark:text-primary-100'
                  : 'border-red-300 bg-red-50/95 text-red-900 dark:border-red-800 dark:bg-red-950/90 dark:text-red-100'
              }`}
            >
              {toast.type === 'success' ? (
                <FiCheck className="h-4 w-4 shrink-0" />
              ) : (
                <FiX className="h-4 w-4 shrink-0" />
              )}
              <span className="text-sm font-medium">{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* ── Direct routes ── */}
        <div>
          <p className="mono-label">Email</p>
          <a
            href={`mailto:${site.email}`}
            className="link-underline mt-3 block break-words font-display text-2xl font-semibold tracking-tight md:text-3xl"
          >
            {site.email}
          </a>

          <p className="mono-label mt-10 flex items-center gap-2">
            <FiMapPin className="h-3 w-3" />
            {site.location}
          </p>

          <div className="rule my-10" />

          <p className="mono-label">Elsewhere</p>
          <ul className="mt-4 space-y-1">
            {site.socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-zinc-200 py-3.5 transition-colors duration-300 hover:border-primary-500 dark:border-zinc-800"
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <Icon className="h-4 w-4 text-zinc-400 transition-colors duration-300 group-hover:text-primary-500" />
                    {label}
                  </span>
                  <FiArrowUpRight className="h-4 w-4 text-zinc-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-700 dark:group-hover:text-primary-400" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Form ── */}
        <motion.form
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit}
          className="surface rounded-2xl p-6 md:p-8"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name}>
                <label htmlFor={`${fieldId}-${field.name}`} className={labelClass}>
                  {field.label}
                </label>
                <input
                  id={`${fieldId}-${field.name}`}
                  type={field.type}
                  name={field.name}
                  autoComplete={field.autoComplete}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            ))}
          </div>

          <div className="mt-5">
            <label htmlFor={`${fieldId}-subject`} className={labelClass}>
              Subject
            </label>
            <input
              id={`${fieldId}-subject`}
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="mt-5">
            <label htmlFor={`${fieldId}-message`} className={labelClass}>
              Message
            </label>
            <textarea
              id={`${fieldId}-message`}
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className={`${inputClass} resize-none`}
              required
            />
          </div>

          {/* Honeypot — hidden from people, irresistible to bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`${fieldId}-company`}>Company</label>
            <input
              id={`${fieldId}-company`}
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {isFormConfigured ? (
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <FiLoader className="h-4 w-4 animate-spin" />
                  Sending
                </>
              ) : (
                <>
                  <FiSend className="h-4 w-4" />
                  Send message
                </>
              )}
            </button>
          ) : (
            <a href={`mailto:${site.email}`} className="btn-primary mt-7 w-full">
              <FiSend className="h-4 w-4" />
              Email me directly
            </a>
          )}
        </motion.form>
      </div>
    </Section>
  )
}
