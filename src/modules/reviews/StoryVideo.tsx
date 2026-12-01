'use client'

import { Play, X } from 'lucide-react'
import { useRef, useState } from 'react'

// Story cover that opens its YouTube Short in a modal; the player only loads once the dialog is open
export const StoryVideo = ({ videoId, title }: { videoId: string, title: string }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    setOpen(true)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={title}
        className="group absolute inset-0 cursor-pointer"
      >
        <img
          src={`https://i.ytimg.com/vi/${videoId}/oar2.jpg`}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className={`
          absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-full bg-white/90
          text-[#0F1115] shadow-[0_8px_24px_rgba(15,17,21,0.25)] transition-transform duration-300
          group-hover:scale-110
          md:size-16
        `}
        >
          <Play size={22} fill="currentColor" className="ml-0.5" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={e => e.target === e.currentTarget && close()}
        aria-label={title}
        className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        <div className={`
          relative aspect-[9/16] h-[min(85svh,calc((100vw-32px)*16/9))] overflow-hidden rounded-[20px] bg-black
        `}
        >
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              // eslint-disable-next-line react-dom/no-unsafe-iframe-sandbox -- the YouTube player needs scripts and its own origin
              sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
              className="size-full"
            />
          )}
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className={`
            absolute -top-12 right-0 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/15
            text-white transition-colors
            hover:bg-white/25
          `}
        >
          <X size={20} />
        </button>
      </dialog>
    </>
  )
}
