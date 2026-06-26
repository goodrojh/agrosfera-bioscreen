// Векторный знак АгроСфера: зелёный глобус с меридианами и центральным ростком.
export function LogoMark({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Знак АгроСфера" xmlns="http://www.w3.org/2000/svg">
      {/* Глобус */}
      <circle cx="50" cy="50" r="45" fill="#1E5631" />
      <circle cx="50" cy="50" r="45" fill="none" stroke="#14401F" strokeWidth="3" />
      <g stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round">
        {/* меридианы */}
        <ellipse cx="50" cy="50" rx="16" ry="44" />
        <ellipse cx="50" cy="50" rx="33" ry="44" />
        {/* параллели */}
        <line x1="9" y1="36" x2="91" y2="36" />
        <line x1="6" y1="50" x2="94" y2="50" />
        <line x1="9" y1="64" x2="91" y2="64" />
      </g>
      {/* Центральная колонна (башня) */}
      <rect x="45.5" y="14" width="9" height="66" rx="3" fill="#FFFFFF" />
      <ellipse cx="50" cy="82" rx="13" ry="4.5" fill="#FFFFFF" />
      {/* Росток с листьями */}
      <g fill="#7CB342">
        <path d="M50 70 q-12 -3 -13 -13 q12 1 13 13Z" />
        <path d="M50 70 q12 -3 13 -13 q-12 1 -13 13Z" />
        <path d="M50 55 q-12 -3 -13 -13 q12 1 13 13Z" />
        <path d="M50 55 q12 -3 13 -13 q-12 1 -13 13Z" />
        <path d="M50 40 q-11 -3 -12 -12 q11 1 12 12Z" />
        <path d="M50 40 q11 -3 12 -12 q-11 1 -12 12Z" />
        <path d="M50 27 q-9 -2 -10 -10 q9 1 10 10Z" fill="#A5D66A" />
        <path d="M50 27 q9 -2 10 -10 q-9 1 -10 10Z" fill="#A5D66A" />
      </g>
    </svg>
  )
}

export function Logo({ className = '', dark = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <div className="leading-none">
        <div className={`font-display font-extrabold tracking-tight text-[19px] ${dark ? 'text-white' : 'text-forest'}`}>
          АгроСфера
        </div>
        <div className={`text-[10px] uppercase tracking-[0.18em] ${dark ? 'text-leaflight' : 'text-leaf'}`}>
          Скрининговая лаборатория
        </div>
      </div>
    </div>
  )
}
