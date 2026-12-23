// An original sprig-style mark (placeholder — swap in your own brand mark)
export default function Logo({ size = 24, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 2.5c2.2 3.2 2.2 6.6 0 9.8-2.2-3.200-2.200-6.600 0-9.800Z" fill="currentColor" />
      <path d="M3.5 7.5c3.600.3 6.400 2 7.700 5.100C7.600 12.300 4.800 10.600 3.500 7.500Z" fill="currentColor" />
      <path d="M20.500 7.500c-3.600.3-6.400 2-7.700 5.100 3.600-.3 6.400-2 7.700-5.100Z" fill="currentColor" />
      <path d="M6 14.500c2.600.2 4.600 1.400 5.600 3.700C9 18 7 16.800 6 14.500Z" fill="currentColor" opacity=".85" />
      <path d="M18 14.500c-2.600.2-4.600 1.400-5.600 3.700 2.600-.2 4.600-1.400 5.600-3.700Z" fill="currentColor" opacity=".85" />
      <path d="M12 13v8.500" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
    </svg>
  )
}
