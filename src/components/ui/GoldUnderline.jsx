export function GoldUnderline({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 8.2C44 3.2 115 1.6 217 6.4"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M28 11c39-2.2 94-2.7 160-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  )
}

export default GoldUnderline
