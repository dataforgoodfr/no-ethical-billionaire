import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: readonly Tab[]
  labelledBy: string
}

// WAI-ARIA tabs pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
export function Tabs({ tabs, labelledBy }: TabsProps) {
  const baseId = useId()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function getIndexForKey(key: string): number | undefined {
    const lastIndex = tabs.length - 1
    switch (key) {
      case 'ArrowRight':
        return selectedIndex === lastIndex ? 0 : selectedIndex + 1
      case 'ArrowLeft':
        return selectedIndex === 0 ? lastIndex : selectedIndex - 1
      case 'Home':
        return 0
      case 'End':
        return lastIndex
      default:
        return undefined
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const nextIndex = getIndexForKey(event.key)
    if (nextIndex === undefined) return
    event.preventDefault()
    setSelectedIndex(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div>
      <div
        role="tablist"
        aria-labelledby={labelledBy}
        onKeyDown={handleKeyDown}
        className="flex flex-wrap border-b border-gray-300"
      >
        {tabs.map((tab, index) => {
          const isSelected = index === selectedIndex
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => {
                setSelectedIndex(index)
              }}
              className={`-mb-px min-h-11 border-b-2 px-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gray-900 ${isSelected ? 'border-gray-900 font-semibold text-gray-900' : 'border-transparent text-muted hover:text-gray-900'}`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          tabIndex={0}
          hidden={index !== selectedIndex}
          className="py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}
