'use client'

import { useState } from 'react'

interface ChecklistProps {
  items: string[]
}

export function DiyChecklist({ items }: ChecklistProps) {
  const [checkedState, setCheckedState] = useState<boolean[]>(
    new Array(items.length).fill(false)
  )

  const handleOnChange = (position: number) => {
    const updatedCheckedState = checkedState.map((item, index) =>
      index === position ? !item : item
    )
    setCheckedState(updatedCheckedState)
  }

  const completedCount = checkedState.filter(Boolean).length
  const progressPercent = Math.round((completedCount / items.length) * 100)

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono uppercase tracking-wider text-muted-foreground">
          <span>Vetting Checklist Progress</span>
          <span>{completedCount} of {items.length} completed ({progressPercent}%)</span>
        </div>
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-3 pt-2">
        {items.map((item, index) => (
          <label
            key={index}
            className={`flex items-start gap-3 cursor-pointer p-3 rounded-lg transition-colors select-none text-sm border border-transparent ${
              checkedState[index]
                ? 'bg-primary/5 border-primary/20 text-foreground'
                : 'hover:bg-muted/30 text-muted-foreground'
            }`}
          >
            <input
              type="checkbox"
              id={`custom-checkbox-${index}`}
              name={item}
              value={item}
              checked={checkedState[index]}
              onChange={() => handleOnChange(index)}
              className="mt-0.5 rounded border-border text-primary focus:ring-primary size-4 flex-shrink-0"
            />
            <span className="leading-snug">{item}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
