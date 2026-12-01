import { X } from 'lucide-react'
import { cn } from 'src/utils/cn'

interface CustomModalProps {
  open: boolean
  onClose: () => void
  children?: React.ReactNode
  className?: string
  title?: React.ReactNode
  onSubmit?: () => void
}

export const CustomModal = ({
  open,
  onClose,
  children,
  className,
  title,
  onSubmit,
}: CustomModalProps) => {
  if (!open) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-all duration-500"
      onClick={() => {
        onSubmit && onSubmit()
        onClose()
      }}
    >
      <div
        className={cn('min-w-75 rounded-lg bg-white p-4', className)}
        onClick={e => e.stopPropagation()}
      >
        {title && (
          <div className="relative mb-3 flex items-center justify-center">
            <div className="text-center text-[24px] font-bold">
              <h1>
                {title}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => {
                onSubmit && onSubmit()
                onClose()
              }}
              className="absolute right-0 text-gray-500 hover:text-gray-700"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {children}
      </div>
    </div>
  )
}
