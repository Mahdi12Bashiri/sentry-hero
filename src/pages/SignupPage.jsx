import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Field from '../components/auth/Field'
import SubmitButton from '../components/auth/SubmitButton'
import SiteLink from '../components/SiteLink'
import { LINKS } from '../config/links'
import { signup } from '../services/auth'

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)

// 0–4: one point each for length, mixed case, a number, a symbol
function passwordScore(pw) {
  let s = 0
  if (pw.length >= 8) s++
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++
  if (/\d/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return s
}

const STRENGTH = [
  { label: 'Too weak', color: '#e5484d' },
  { label: 'Weak', color: '#e5484d' },
  { label: 'Fair', color: '#f0a020' },
  { label: 'Good', color: '#4a74ff' },
  { label: 'Strong', color: '#2f9e63' },
]

function StrengthMeter({ password }) {
  if (!password) return null
  const score = passwordScore(password)
  const { label, color } = STRENGTH[score]
  return (
    <div className="mt-2.5" aria-live="polite">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className="h-1 flex-1 rounded-full transition-colors"
            style={{ background: n <= score ? color : '#dde1f0' }}
          />
        ))}
      </div>
      <p className="mt-1.5 text-[12px] text-[#7a7e95]">Password strength: {label}</p>
    </div>
  )
}

export default function SignupPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '', agree: false })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Create account — Sentry'
  }, [])

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((er) => ({ ...er, [key]: undefined })) // clear this field's error as soon as it's edited
  }

  async function onSubmit(e) {
    e.preventDefault()
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Enter your full name'
    if (!isEmail(values.email)) next.email = 'Enter a valid email address'
    if (values.password.length < 8) next.password = 'Use at least 8 characters'
    if (!values.agree) next.agree = 'Please accept the terms to continue'
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await signup(values) // ← connect to your backend in src/services/auth.js
      navigate(LINKS.afterSignup)
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Get early access and let Sentry start investigating."
      footer={
        <>
          Already have an account?{' '}
          {/* LINK: links.js → login */}
          <SiteLink to={LINKS.login} className="text-[#3f6bff] hover:underline">
            Sign in
          </SiteLink>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <Field
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={update('name')}
          error={errors.name}
        />

        <Field
          label="Work email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={update('email')}
          error={errors.email}
        />

        <div>
          <Field
            label="Password"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={values.password}
            onChange={update('password')}
            error={errors.password}
          />
          <StrengthMeter password={values.password} />
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2 text-[13px] leading-snug text-[#4a4f6a]">
            <input
              type="checkbox"
              checked={values.agree}
              onChange={update('agree')}
              aria-invalid={errors.agree ? 'true' : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#c5cae6] accent-[#4a74ff]"
            />
            <span>
              I agree to the{' '}
              {/* LINK: links.js → terms */}
              <SiteLink to={LINKS.terms} className="text-[#3f6bff] hover:underline">
                Terms
              </SiteLink>{' '}
              and{' '}
              {/* LINK: links.js → privacy */}
              <SiteLink to={LINKS.privacy} className="text-[#3f6bff] hover:underline">
                Privacy Policy
              </SiteLink>
            </span>
          </label>
          {errors.agree && (
            <p role="alert" className="mt-1.5 text-[12px] text-[#d9484f]">
              {errors.agree}
            </p>
          )}
        </div>

        {formError && (
          <p role="alert" className="rounded-lg border border-[#f3c4c6] bg-[#fdeeee] px-3.5 py-2.5 text-[13px] text-[#c23b41]">
            {formError}
          </p>
        )}

        <SubmitButton loading={loading} loadingText="Creating account…">
          Create account
        </SubmitButton>
      </form>
    </AuthLayout>
  )
}
