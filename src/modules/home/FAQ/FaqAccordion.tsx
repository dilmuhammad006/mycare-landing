'use client'

import { Minus, Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from 'src/utils/cn'

interface Item {
  question: string
  answer: string
}

// Answers may mark key facts with <b>…</b>; split on the tags and bold the odd parts
const renderAnswer = (answer: string) =>
  answer.split(/<b>(.*?)<\/b>/g).map((part, i) =>
    // eslint-disable-next-line react/no-array-index-key -- parts are positional and never reorder
    i % 2 ? <b key={i} className="font-semibold text-[#0F1115]">{part}</b> : part,
  )

// One item open at a time; height animates via the grid 0fr → 1fr trick
export const FaqAccordion = ({ items }: { items: Item[] }) => {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()

  return (
    <ul className="divide-y divide-[#EEF0F2]">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <li key={item.question} data-reveal className="py-2">
            <h3>
              <button
                type="button"
                id={`${id}-q${index}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
                className={`
                  font-inter flex w-full cursor-pointer items-center justify-between gap-6 rounded-2xl p-5 text-left
                  text-[16px] leading-6 font-medium tracking-[-0.48px] text-[#0F1115] transition-colors
                  focus-visible:outline-primary focus-visible:outline-2
                  hover:bg-[#F9FAFB]
                `}
              >
                {item.question}
                <span className="relative size-4 shrink-0 text-[#50576B]">
                  <Plus
                    size={16}
                    strokeWidth={2}
                    className={cn('absolute inset-0 transition duration-300', isOpen && 'rotate-90 opacity-0')}
                  />
                  <Minus
                    size={16}
                    strokeWidth={2}
                    className={cn('absolute inset-0 transition duration-300', !isOpen && '-rotate-90 opacity-0')}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`${id}-a${index}`}
              role="region"
              aria-labelledby={`${id}-q${index}`}
              className={cn(
                'grid transition-[grid-template-rows,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                // Pulls the answer up to an 8px gap under the question (outside the clipping box)
                isOpen ? '-mt-3 grid-rows-[1fr]' : 'mt-0 grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    `
                      font-inter px-5 pb-5 text-[14px] leading-5 tracking-[-0.42px] whitespace-pre-line text-[#50576B]
                      transition-opacity duration-500
                    `,
                    isOpen ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {renderAnswer(item.answer)}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
