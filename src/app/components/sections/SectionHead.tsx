import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

export function SectionHead({ title, eyebrow, action, onAction, right }: { title: string; eyebrow?: string; action?: string; onAction?: () => void; right?: ReactNode }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 md:mb-8">
      <div>
        {eyebrow && <p className="eyebrow mb-1.5 md:mb-2.5">{eyebrow}</p>}
        <h2 className="text-[26px] leading-tight font-bold md:text-[44px]">{title}</h2>
      </div>
      {right}
      {action && (
        <button onClick={onAction} className="flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-clix-purple md:text-[15px]">
          {action} <ArrowRight size={16} />
        </button>
      )}
    </div>
  )
}
