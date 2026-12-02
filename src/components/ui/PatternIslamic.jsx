import { useId } from 'react'

/**
 * نقش هندسي إسلامي خفيف (نجمة ثمانية) يُستخدم كخلفية زخرفية.
 * يعتمد على currentColor حتى يتحكم به الأب عبر className.
 */
export function PatternIslamic({ className = '', size = 76 }) {
  const rawId = useId()
  const patternId = `girih-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      className={className}
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
    >
      <defs>
        <pattern
          id={patternId}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <g fill="none" stroke="currentColor" strokeWidth="1.1">
            <rect x="19" y="19" width="38" height="38" rx="2" />
            <rect x="19" y="19" width="38" height="38" rx="2" transform="rotate(45 38 38)" />
            <circle cx="38" cy="38" r="3.2" />
            <circle cx="0" cy="0" r="2" />
            <circle cx={size} cy="0" r="2" />
            <circle cx="0" cy={size} r="2" />
            <circle cx={size} cy={size} r="2" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

export default PatternIslamic
