'use client'

import { useState } from 'react'

interface ChecklistProps {
  items: string[]
}

export function DiyChecklist({ items }: ChecklistProps) {
  const [checkedState, setCheckedState] = useState<boolean[]>(
    () => new Array(items.length).fill(false),
  )

  const handleToggle = (position: number) => {
    setCheckedState((prev) => prev.map((v, idx) => (idx === position ? !v : v)))
  }

  const completedCount = checkedState.filter(Boolean).length
  const progressPercent = items.length ? Math.round((completedCount / items.length) * 100) : 0

  return (
    <div className="lh-card p-6 sm:p-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-xs font-bold uppercase tracking-wider text-[#3f5368]">
          <span>QA Checklist Progress</span>
          <span className="text-[#0504aa]">
            {completedCount} / {items.length} ({progressPercent}%)
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#eef2f7]">
          <div
            className="h-full bg-[#ec7834] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {items.map((item, index) => (
          <label
            key={index}
            className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
              checkedState[index]
                ? 'border-[#0504aa]/30 bg-[#0504aa]/5 font-medium text-[#071a2f]'
                : 'border-[#071a2f]/10 bg-[#f6f8fb] text-[#2b4056] hover:border-[#0504aa]/25'
            }`}
          >
            <input
              type="checkbox"
              checked={checkedState[index]}
              onChange={() => handleToggle(index)}
              className="mt-0.5 size-4 shrink-0 accent-[#0504aa]"
            />
            <span className="leading-snug">{item}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
