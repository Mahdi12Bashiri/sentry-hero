export default function SubmitButton({ loading, children, loadingText }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full rounded-lg bg-gradient-to-b from-[#7fabff] to-[#4a78ff] px-5 py-3 text-[14px] text-white shadow-[0_8px_24px_-10px_#4a78ff] transition-[filter,opacity] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? loadingText : children}
    </button>
  )
}
