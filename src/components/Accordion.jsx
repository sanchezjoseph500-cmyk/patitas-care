import { useState } from 'react'
import { ChevronDownIcon } from './icons'

export default function Accordion({ items, idBase = 'accordion', defaultOpenIndex = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex)

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${idBase}-button-${index}`
        const panelId = `${idBase}-panel-${index}`

        return (
          <div key={item.question}>
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className={`flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-ink transition-colors hover:bg-primary/5 sm:px-6 sm:text-lg ${
                  isOpen ? 'bg-primary/5' : 'bg-surface'
                }`}
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line bg-surface text-primary transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                >
                  <ChevronDownIcon className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid bg-surface transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-7 text-muted sm:px-6 sm:pb-6 sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
