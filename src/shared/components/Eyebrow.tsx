import type { ReactNode } from 'react'

// Small label framed by the design's teal corner brackets. The data-anim hooks let a
// section's motion component animate the parts (see Services/ServicesMotion).
export const Eyebrow = ({ children, className = '' }: { children: ReactNode, className?: string }) => (
  <p className={`relative inline-block px-3 py-1.5 text-[12px] leading-4 font-medium text-[#0F1115] ${className}`}>
    <span
      aria-hidden
      data-anim="corner-bl"
      className="border-primary absolute bottom-0 left-0 size-2 border-b-2 border-l-2"
    />
    <span
      aria-hidden
      data-anim="corner-tr"
      className="border-primary absolute top-0 right-0 size-2 border-t-2 border-r-2"
    />
    <span data-anim="eyebrow-text" className="inline-block">{children}</span>
  </p>
)
