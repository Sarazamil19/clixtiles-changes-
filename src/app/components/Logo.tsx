/**
 * Clix-Tiles logo, rebuilt from the brand sheet.
 *  - "secondary": icon | CLIX-TILES (header)
 *  - "main": icon above CLIX (footer)
 *  - "icon": icon only
 */

function Square({ x, y, b, t, m, l }: { x: number; y: number; b: string; t: string; m: string; l: string }) {
  const a = x + 2.5,
    z = x + 17.5,
    c = x + 10,
    ay = y + 2.5,
    zy = y + 17.5,
    cy = y + 10
  return (
    <g>
      <rect x={x} y={y} width="20" height="20" rx="1.6" fill={b} />
      <polygon points={`${a},${ay} ${z},${ay} ${c},${cy}`} fill={t} />
      <polygon points={`${a},${zy} ${z},${zy} ${c},${cy}`} fill={l} />
      <polygon points={`${a},${ay} ${a},${zy} ${c},${cy}`} fill={m} />
      <polygon points={`${z},${ay} ${z},${zy} ${c},${cy}`} fill={m} />
      {[
        [1.3, 1.3],
        [18.7, 1.3],
        [1.3, 18.7],
        [18.7, 18.7],
      ].map(([dx, dy]) => (
        <circle key={`${dx}-${dy}`} cx={x + dx} cy={y + dy} r="0.85" fill="#fff" />
      ))}
    </g>
  )
}

export function LogoIcon({ className = 'h-10 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 76" className={className} aria-hidden="true">
      <polygon points="24,31 41,31 32.5,0" fill="#9580BA" />
      <polygon points="47,31 64,31 55.5,0" fill="#E93D56" />
      <Square x={22} y={33} b="#A7CC5F" t="#6E8B3D" m="#8FB24E" l="#C3DC8E" />
      <Square x={45} y={33} b="#4A9ED6" t="#1F5F86" m="#3C8EC4" l="#7BBBE3" />
      <Square x={22} y={56} b="#9580BA" t="#5C4A85" m="#8270AD" l="#B3A6D3" />
      <Square x={45} y={56} b="#FAAE46" t="#A8263F" m="#C93C5A" l="#DA7D8F" />
      <polygon points="20,58 20,76 0,76" fill="#9580BA" />
      <polygon points="67,58 67,76 87,76" fill="#E93D56" />
    </svg>
  )
}

const Clix = () => (
  <>
    <span className="text-clix-purple">C</span>
    <span className="text-clix-green">L</span>
    <span className="text-clix-orange">I</span>
    <span className="text-clix-red">X</span>
  </>
)

export function Logo({ variant = 'secondary', className = '' }: { variant?: 'secondary' | 'main' | 'icon'; className?: string }) {
  if (variant === 'icon') return <LogoIcon className={className || 'h-10 w-auto'} />

  if (variant === 'main') {
    return (
      <span className={`inline-flex flex-col items-center gap-1 ${className}`} aria-label="Clix-Tiles">
        <LogoIcon className="h-14 w-auto" />
        <span className="font-logo text-[40px] leading-none font-black tracking-tight">
          <Clix />
        </span>
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Clix-Tiles">
      <LogoIcon className="h-7 w-auto md:h-9" />
      <span className="h-6 w-px bg-[#8C8C8C] md:h-8" />
      <span className="font-logo text-xl leading-none font-black md:text-[26px]">
        <Clix />
        <span className="text-clix-purple">-</span>
        <span className="font-bold tracking-[0.1em] text-clix-purple">TILES</span>
      </span>
    </span>
  )
}
