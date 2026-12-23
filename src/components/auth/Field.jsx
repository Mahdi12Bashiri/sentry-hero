import { useId, useState } from 'react'

// A labelled input with an error message. type="password" gets a Show/Hide button.
export default function Field({ label, type = 'text', error, hint, labelRight, ...inputProps }) {
  const id = useId()
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-[12.5px] text-[#4a4f6a]">
          {label}
        </label>
        {labelRight}
      </div>

      <div className="relative mt-1.5">
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error || hint ? `${id}-note` : undefined}
          className={`w-full rounded-lg border bg-white/70 px-3.5 py-2.5 text-[14px] text-[#262838] outline-none transition placeholder:text-[#a3a7bd] focus:border-[#4a74ff] focus:ring-4 focus:ring-[#4a74ff]/15 ${
            error ? 'border-[#e5484d]' : 'border-[#d5d9ee]'
          } ${isPassword ? 'pr-16' : ''}`}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-1.5 px-2.5 text-[12px] text-[#6b6f86] transition-colors hover:text-[#262838]"
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>

      {error ? (
        <p id={`${id}-note`} role="alert" className="mt-1.5 text-[12px] text-[#d9484f]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-note`} className="mt-1.5 text-[12px] text-[#7a7e95]">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
