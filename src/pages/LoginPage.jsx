import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import Field from '../components/auth/Field'
import SubmitButton from '../components/auth/SubmitButton'
import SiteLink from '../components/SiteLink'
import { LINKS } from '../config/links'
import { login } from '../services/auth'

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)

export default function LoginPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState({ email: '', password: '', remember: true })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    document.title = 'Sign in — Sentry'
  }, [])

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    setErrors((er) => ({ ...er, [key]: undefined })) // clear this field's error as soon as it's edited
  }

  async function onSubmit(e) {
    e.preventDefault()
    const next = {}
    if (!isEmail(values.email)) next.email = 'Enter a valid email address'
    if (!values.password) next.password = 'Enter your password'
    setErrors(next)
    setFormError('')
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await login(values) // ← connect to your backend in src/services/auth.js
      navigate(LINKS.afterLogin)
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to see what Sentry has investigated for you."
      footer={
        <>
          Don&apos;t have an account?{' '}
          {/* LINK: links.js → signup */}
          <SiteLink to={LINKS.signup} className="text-[#3f6bff] hover:underline">
            Create one
          </SiteLink>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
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

        <Field
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Your password"
          value={values.password}
          onChange={update('password')}
          error={errors.password}
          labelRight={
            // LINK: links.js → forgotPassword
            <SiteLink to={LINKS.forgotPassword} className="text-[12px] text-[#3f6bff] hover:underline">
              Forgot password?
            </SiteLink>
          }
        />

        <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#4a4f6a]">
          <input
            type="checkbox"
            checked={values.remember}
            onChange={update('remember')}
            className="h-4 w-4 rounded border-[#c5cae6] accent-[#4a74ff]"
          />
          Keep me signed in
        </label>

        {formError && (
          <p role="alert" className="rounded-lg border border-[#f3c4c6] bg-[#fdeeee] px-3.5 py-2.5 text-[13px] text-[#c23b41]">
            {formError}
          </p>
        )}

        <SubmitButton loading={loading} loadingText="Signing in…">
          Sign in
        </SubmitButton>
      </form>
    </AuthLayout>
  )
}
