'use client'

import { AppleIcon, GooglePlayIcon } from '@shared/components/StoreIcons'
import { plusJakarta } from '@shared/fonts'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useLayoutEffect, useRef } from 'react'
import { APP_STORE_URL, GOOGLE_PLAY_URL } from 'src/constants/app'
import { whenIntroDone, whenIntroVideoReady } from '../Intro'

gsap.registerPlugin(ScrollTrigger)

const BRAND = 'MyCare'
const LEAD_LINES = ['lead1', 'lead2', 'lead3', 'lead4', 'lead5'] as const
// The design sets the lead copy ragged against the right edge
const LEAD_INDENT = ['0', '0.9em', '1.2em', '2.5em', '0']

const Asterisk = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" aria-hidden className={className}>
    <g stroke="currentColor" strokeWidth="9" strokeLinecap="butt">
      <line x1="50" y1="0" x2="50" y2="100" />
      <line x1="0" y1="50" x2="100" y2="50" />
      <line x1="14.6" y1="14.6" x2="85.4" y2="85.4" />
      <line x1="85.4" y1="14.6" x2="14.6" y2="85.4" />
    </g>
  </svg>
)

const StoreButton = ({
  href,
  icon,
  label,
}: {
  href: string
  icon: React.ReactNode
  label: string
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`
      ${plusJakarta.className}
      text-primary flex h-[clamp(44px,3.56vw,58px)] w-[clamp(150px,11.99vw,200px)] items-center justify-center gap-2
      rounded-full bg-white px-6 py-3 text-[clamp(14px,1.1vw,18px)] font-bold whitespace-nowrap transition-transform
      duration-300
      hover:-translate-y-0.5
    `}
  >
    {icon}
    {label}
  </a>
)

export const Hero = () => {
  const t = useTranslations('hero')
  const tNav = useTranslations('navigation')
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Layout effect: hide the animated parts before the first client paint (no flash on client navigation)
  useLayoutEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current

    if (!section || !video) {
      return
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData
      = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
        === true

    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        return
      }

      gsap.set('[data-hero-char]', { yPercent: 105 })
      gsap.set('[data-hero-line]', { yPercent: 110 })
      gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 })
      gsap.set('[data-hero-asterisk]', { scale: 0, rotate: -90 })
      gsap.set('[data-hero-media]', { scale: 1.12 })
    }, section)

    const enter = () => {
      ctx.add(() => {
        if (reduceMotion) {
          return
        }

        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to('[data-hero-media]', { scale: 1, duration: 2 }, 0)
          .to('[data-hero-char]', { yPercent: 0, duration: 1.4, stagger: 0.05 }, 0.1)
          .to('[data-hero-asterisk]', { scale: 1, rotate: 0, duration: 1.6 }, 0.35)
          .to('[data-hero-line]', { yPercent: 0, duration: 1.1, stagger: 0.07 }, 0.3)
          .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.5)

        gsap.to('[data-hero-asterisk-spin]', {
          rotate: 360,
          duration: 24,
          ease: 'none',
          repeat: -1,
        })

        // Gentle parallax while scrolling out of the hero
        gsap
          .timeline({
            scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
          })
          .to('[data-hero-media]', { yPercent: 12, ease: 'none' }, 0)
          .to('[data-hero-content]', { yPercent: -8, ease: 'none' }, 0)
      })
    }

    // Keep the video paused while the hero is off screen
    let isVisible = true
    let hasPlayed = false

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting

      if (!isVisible && !hasPlayed) {
        video.pause()
      }
    })

    observer.observe(section)

    // the overlay, so the poster is already covered by the time the intro lifts
    const showVideo = () => ctx.add(() => gsap.to(video, { autoAlpha: 1, duration: 0.3 }))

    video.addEventListener('loadeddata', showVideo)
    video.addEventListener('playing', showVideo)

    // While the intro plays: buffer the video and show its first frame, but don't play it yet
    const preloadVideo = () => {
      if (reduceMotion || saveData || video.dataset.started) {
        return
      }

      video.preload = 'auto'
      video.load()
    }

    // After the intro is gone: start playback only once
    const startVideo = () => {
      if (reduceMotion || saveData || hasPlayed) {
        return
      }

      if (isVisible) {
        hasPlayed = true
        video.dataset.started = 'true'

        video.play().catch(() => {
          hasPlayed = false
        })
      }
    }

    cleanups.push(whenIntroVideoReady(preloadVideo))

    cleanups.push(
      whenIntroDone(() => {
        startVideo()
        enter()
      }),
    )

    return () => {
      cleanups.forEach(cleanup => cleanup())
      observer.disconnect()
      video.removeEventListener('loadeddata', showVideo)
      video.removeEventListener('playing', showVideo)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative -mt-16 h-svh min-h-[640px] overflow-hidden bg-[#DDDCE3] md:-mt-24 lg:max-h-[1100px]"
    >
      {/* Mobile: portrait video starts below the copy and fades into the background; md+: full-bleed cover */}
      <div
        data-hero-media
        className={`
          absolute inset-x-0 top-[33%] aspect-[9/16]
          [mask-image:linear-gradient(to_bottom,transparent,black_12%)]
          md:inset-0 md:aspect-auto md:[mask-image:none]
        `}
      >
        <picture>
          <source media="(max-width: 767px)" srcSet="/videos/hero/hero-mobile-poster.webp" />
          <img
            src="/videos/hero/hero-desktop-poster.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-top"
          />
        </picture>

        <video
          ref={videoRef}
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden
          className="invisible absolute inset-0 size-full object-cover object-top opacity-0"
        >
          <source
            media="(max-width: 767px)"
            src="/videos/hero/hero-desktop-main.mp4"
            type="video/mp4; codecs=av01.0.04M.08"
          />
          <source src="/videos/hero/hero-desktop-main.mp4" type="video/mp4; codecs=av01.0.08M.08" />
        </video>
      </div>

      {/* Below lg the big white wordmark sits on the robot's white suit and needs contrast */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-[#1E2A2C]/60 to-transparent lg:hidden" />

      <div data-hero-content className="absolute inset-0">
        <div
          className={`
            absolute top-[calc(80px+3svh)] right-[12%] left-5 flex flex-col items-end gap-6 text-[#242424]
            md:top-[calc(96px+4svh)]
            lg:top-[26.8%] lg:right-[65.9%] lg:left-auto lg:gap-[2.4vw]
          `}
        >
          <img
            data-hero-fade
            src="/images/small-logo-primary.svg"
            alt=""
            className="h-12 w-auto lg:h-[clamp(40px,3.5vw,58px)]"
          />

          <p
            className={`
              font-inter text-right text-[15px] leading-[1.2] font-semibold tracking-[-0.005em]
              lg:text-[clamp(14px,1.276vw,22px)]
            `}
          >
            {LEAD_LINES.map((key, index) => (
              <span key={key} className="block overflow-hidden">
                <span
                  data-hero-line
                  className="mr-(--indent) block"
                  style={{ '--indent': LEAD_INDENT[index] } as React.CSSProperties}
                >
                  {t.rich(key, {
                    b: chunks => <b className="font-bold">{chunks}</b>,
                    i: chunks => <i>{chunks}</i>,
                  })}
                </span>
              </span>
            ))}
          </p>
        </div>

        {/* Wrapper carries the font size so the asterisk can sit on the "e" in em units at any width */}
        <div
          className={`
            font-sora absolute bottom-[calc(4svh+80px)] left-4 -mb-[0.12em] text-[25vw]
            lg:bottom-12 lg:left-[0.75%] lg:text-[16.51vw]
          `}
        >
          <h1
            aria-label={BRAND}
            className="flex overflow-hidden pb-[0.12em] leading-none font-normal tracking-[-0.06em] text-white"
          >
            {BRAND.split('').map((char, index) => (
              // eslint-disable-next-line react/no-array-index-key -- letters repeat, position is the identity
              <span key={index} data-hero-char aria-hidden className="inline-block">
                {char}
              </span>
            ))}
          </h1>

          <div
            data-hero-asterisk
            className="absolute top-[-0.189em] left-[calc(100%-0.24em)] size-[0.429em] text-[#B23A40]/85"
          >
            <div data-hero-asterisk-spin>
              <Asterisk className="block size-full" />
            </div>
          </div>
        </div>

        {/* Desktop: glass card with QR + store links */}
        <div
          data-hero-fade
          className={`
            absolute right-[5.56%] bottom-[5.6%] hidden w-[clamp(340px,27.2vw,460px)] items-center
            gap-[clamp(18px,1.8vw,30px)] rounded-3xl bg-[#383838]/20 p-[clamp(22px,2.22vw,36px)]
            shadow-[inset_3px_-11px_22.6px_rgba(48,213,199,0.41)] backdrop-blur-[9px]
            lg:flex
          `}
        >
          <img src="/images/app-qr.svg" alt={t('qrAlt')} className="aspect-square min-w-0 flex-1" />

          <div className="flex flex-col gap-[clamp(10px,0.97vw,16px)]">
            <StoreButton
              href={APP_STORE_URL}
              icon={<AppleIcon className="h-[1.2em] w-auto" />}
              label={t('appStore')}
            />

            <StoreButton
              href={GOOGLE_PLAY_URL}
              icon={<GooglePlayIcon className="h-[1.1em] w-auto" />}
              label={t('googlePlay')}
            />
          </div>
        </div>

        {/* Mobile: one smart link that picks the right store */}
        <a
          data-hero-fade
          href="/app"
          className={`
            absolute bottom-[calc(4svh+env(safe-area-inset-bottom))] left-5 flex h-14 items-center gap-3 rounded-full
            bg-white py-1.5 pr-6 pl-1.5 text-[16px] font-medium text-[#0F0F0F]
            lg:hidden
          `}
        >
          <span className="bg-primary flex size-11 items-center justify-center rounded-full">
            <ArrowRight size={18} strokeWidth={2.25} />
          </span>
          {tNav('download')}
        </a>
      </div>
    </section>
  )
}
