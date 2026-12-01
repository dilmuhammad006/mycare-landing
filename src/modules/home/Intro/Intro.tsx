'use client'

import { gsap } from 'gsap'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { INTRO_COMPLETE_EVENT } from './constants'

const BRAND = 'MYCARE'
// How long to wait for the video to start before counting on the poster instead
const VIDEO_START_TIMEOUT = 1500
// How long playback may stall before giving up on the video
const VIDEO_STALL_TIMEOUT = 1200
// The counter reaches 100% by this time at the latest, even if the video is longer
const INTRO_DURATION = 2500
// Hard cap so the intro can never trap the page
const MAX_DURATION = 6000
// Must match the intro-failsafe animation delay below
const FAILSAFE_DELAY = 7000

// Survives client-side navigation, so the intro only plays on a full page load
let hasPlayed = false

const Lines = ({ text }: { text: string }) =>
  text.split('\n').map(line => (
    <span key={line} className="block overflow-hidden pb-[0.06em]">
      <span data-intro-line className="block">
        {line}
      </span>
    </span>
  ))

export const Intro = () => {
  const t = useTranslations('intro')
  // Sora has no Cyrillic glyphs
  const isCyrillic = useLocale() === 'ru'
  const [done, setDone] = useState(hasPlayed)
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const video = videoRef.current
    const counter = counterRef.current
    if (!root || !video || !counter) {
      return
    }

    let disposed = false
    const html = document.documentElement

    // JS arrived after the CSS failsafe already hid the intro: just stop the video download
    if (performance.now() > FAILSAFE_DELAY) {
      hasPlayed = true
      video.querySelectorAll('source').forEach(source => source.remove())
      video.load()
      window.dispatchEvent(new Event(INTRO_COMPLETE_EVENT))
      return
    }

    const complete = () => {
      hasPlayed = true
      html.style.overflow = ''
      window.dispatchEvent(new Event(INTRO_COMPLETE_EVENT))
      setDone(true)
    }

    root.style.animationName = 'none'
    html.style.overflow = 'hidden'

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData
      = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
        === true

    const state = { shown: 0, target: 0 }
    let usingPoster = false
    let exiting = false
    let startedAt = 0
    let startTimer = 0
    let stallTimer = 0
    let maxTimer = 0

    const ctx = gsap.context(() => {}, root)

    const switchToPoster = () => {
      if (usingPoster || exiting) {
        return
      }
      usingPoster = true
      window.clearTimeout(startTimer)
      window.clearTimeout(stallTimer)
      video.pause()
      ctx.add(() => {
        gsap.to(state, { target: 100, duration: reduceMotion ? 0.4 : 1, ease: 'power2.inOut' })
      })
    }

    const exit = () => {
      if (exiting) {
        return
      }
      exiting = true
      window.clearTimeout(maxTimer)

      ctx.add(() => {
        if (reduceMotion) {
          gsap.to(root, { autoAlpha: 0, duration: 0.4, onComplete: complete })
          return
        }
        gsap
          .timeline({ onComplete: complete })
          .to(
            '[data-intro-line]',
            { yPercent: -110, duration: 0.5, stagger: 0.04, ease: 'expo.in' },
            0.1,
          )
          .to(
            '[data-intro-label]',
            { autoAlpha: 0, y: -12, duration: 0.3, stagger: 0.03, ease: 'power2.in' },
            0.1,
          )
          .to(
            '[data-intro-char]',
            { yPercent: -35, autoAlpha: 0, duration: 0.55, stagger: 0.03, ease: 'expo.in' },
            0.1,
          )
          .to(
            '[data-intro-grid] > *',
            {
              scaleY: 0,
              transformOrigin: 'bottom',
              duration: 0.55,
              stagger: 0.03,
              ease: 'expo.in',
            },
            0.1,
          )
          .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'expo.inOut' }, 0.45)
          .to('[data-intro-media]', { yPercent: -20, duration: 0.8, ease: 'expo.inOut' }, 0.45)
      })
    }

    // The counter follows whichever is further along: video playback or the time budget
    const tick = () => {
      if (exiting) {
        return
      }
      const timeProgress = ((performance.now() - startedAt) / INTRO_DURATION) * 100
      const videoProgress
        = !usingPoster && video.duration ? (video.currentTime / video.duration) * 100 : 0
      state.target = Math.min(100, Math.max(state.target, timeProgress, videoProgress))
      state.shown += (state.target - state.shown) * 0.2
      if (state.target >= 100 && state.shown > 99.5) {
        state.shown = 100
      }
      counter.textContent = `${Math.round(state.shown)}%`
      if (state.shown === 100) {
        exit()
      }
    }

    const onPlaying = () => {
      window.clearTimeout(startTimer)
      window.clearTimeout(stallTimer)
      ctx.add(() => gsap.to(video, { autoAlpha: 1, duration: 0.3 }))
    }
    const onWaiting = () => {
      window.clearTimeout(stallTimer)
      stallTimer = window.setTimeout(switchToPoster, VIDEO_STALL_TIMEOUT)
    }
    const onEnded = () => {
      state.target = 100
    }

    const startVideo = () => {
      if (reduceMotion || saveData) {
        // Stop the download the preload attribute may have started
        video.querySelectorAll('source').forEach(source => source.remove())
        video.load()
        switchToPoster()
        return
      }
      video.addEventListener('playing', onPlaying)
      video.addEventListener('waiting', onWaiting)
      video.addEventListener('ended', onEnded)
      startTimer = window.setTimeout(switchToPoster, VIDEO_START_TIMEOUT)
      video.play().catch(switchToPoster)
    }

    const enter = () => {
      ctx.add(() => {
        gsap.set('[data-intro-reveal]', { autoAlpha: 1 })
        if (reduceMotion) {
          return
        }
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(
            '[data-intro-grid] > *',
            { scaleY: 0, transformOrigin: 'top', duration: 0.9, stagger: 0.05 },
            0,
          )
          .from(
            '[data-intro-char]',
            { yPercent: 40, autoAlpha: 0, duration: 1, stagger: 0.04 },
            0.05,
          )
          .from('[data-intro-line]', { yPercent: 110, duration: 0.8, stagger: 0.06 }, 0.15)
          .from('[data-intro-label]', { y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.04 }, 0.3)
      })
      startedAt = performance.now()
      gsap.ticker.add(tick)
      startVideo()
    }

    maxTimer = window.setTimeout(exit, MAX_DURATION)

    // Wait for fonts so the text doesn't reflow mid-animation
    document.fonts.ready.then(() => {
      if (!disposed) {
        enter()
      }
    })

    return () => {
      disposed = true
      gsap.ticker.remove(tick)
      window.clearTimeout(startTimer)
      window.clearTimeout(stallTimer)
      window.clearTimeout(maxTimer)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('waiting', onWaiting)
      video.removeEventListener('ended', onEnded)
      ctx.revert()
      html.style.overflow = ''
    }
  }, [])

  if (done) {
    return null
  }

  return (
    <div
      ref={rootRef}
      data-intro-root
      aria-hidden
      className="fixed inset-0 z-[1000] overflow-hidden bg-[#E4E4E4] select-none"
      style={{
        clipPath: 'inset(0% 0% 0% 0%)',
        animation: `intro-failsafe 0s linear ${FAILSAFE_DELAY}ms forwards`,
      }}
    >
      <noscript>
        <style>{'[data-intro-root]{display:none}'}</style>
      </noscript>

      <div data-intro-media className="absolute inset-0">
        <picture>
          <source media="(max-width: 767px)" srcSet="/videos/intro/intro-mobile-poster.webp" />
          <img
            src="/videos/intro/intro-desktop-poster.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover"
          />
        </picture>
        <video
          ref={videoRef}
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          className="invisible absolute inset-0 size-full object-cover opacity-0"
        >
          <source
            media="(max-width: 767px)"
            src="/videos/intro/intro-mobile.av1.mp4"
            type="video/mp4; codecs=av01.0.04M.08"
          />
          <source
            media="(max-width: 767px)"
            src="/videos/intro/intro-mobile.h264.mp4"
            type="video/mp4"
          />
          <source
            src="/videos/intro/intro-desktop.av1.mp4"
            type="video/mp4; codecs=av01.0.08M.08"
          />
          <source src="/videos/intro/intro-desktop.h264.mp4" type="video/mp4" />
        </video>
      </div>

      <div
        data-intro-grid
        data-intro-reveal
        className="pointer-events-none absolute inset-y-0 right-4 left-4 hidden opacity-0 md:block"
      >
        <span className="absolute inset-y-0 left-0 w-px bg-white/70" />
        <span className="absolute inset-y-0 left-1/4 w-px bg-white/70" />
        <span className="absolute inset-y-0 left-1/2 w-px bg-white/70" />
        <span className="absolute inset-y-0 left-3/4 w-px bg-white/70" />
        <span className="absolute inset-y-0 right-0 w-px bg-white/70" />
      </div>

      <p
        data-intro-reveal
        className={`
          font-anton pointer-events-none absolute top-1/2 left-[48%] flex -translate-x-1/2 -translate-y-1/2 rotate-180
          text-[72vw] leading-none text-[#A2A2A2]/30 uppercase opacity-0 mix-blend-multiply
          [writing-mode:vertical-rl]
          md:-top-[3.2vw] md:right-0 md:left-0 md:translate-none md:rotate-0 md:justify-center md:text-[33.7vw]
          md:[writing-mode:horizontal-tb]
        `}
      >
        {BRAND.split('').map((char, index) => (
          // eslint-disable-next-line react/no-array-index-key -- letters repeat, position is the identity
          <span key={index} data-intro-char className="inline-block">
            {char}
          </span>
        ))}
      </p>

      <div
        className={
          isCyrillic
            ? 'font-manrope text-[5.6vw] leading-none font-semibold tracking-[-0.04em] uppercase md:text-[4.325vw]'
            : 'font-sora text-[6.6vw] leading-none font-semibold tracking-[-0.06em] uppercase md:text-[4.325vw]'
        }
      >
        <p
          data-intro-reveal
          className="absolute top-[10.5svh] left-[8%] text-[#02857A] opacity-0 md:hidden"
        >
          <Lines text={t('mobileService')} />
        </p>
        <p
          data-intro-reveal
          className="absolute top-[10.5svh] left-[54%] text-[#5E5E5E] opacity-0 md:hidden"
        >
          <Lines text={t('mobileTrust')} />
        </p>
        <p
          data-intro-reveal
          className="absolute top-[11%] left-[13.2%] hidden text-[#02857A] opacity-0 md:block"
        >
          <Lines text={t('health')} />
        </p>
        <p
          data-intro-reveal
          className="absolute top-[24.7%] right-[4%] hidden text-[#5E5E5E] opacity-0 md:block"
        >
          <Lines text={t('responsibility')} />
        </p>
      </div>

      <div
        data-intro-reveal
        className="absolute inset-x-0 bottom-[4.5%] text-[clamp(10px,0.76vw,14px)] text-[#2B2B2B] uppercase opacity-0"
      >
        <span data-intro-label className="absolute bottom-0 left-[calc(1.4%+16px)] hidden md:block">
          {t('label')}
        </span>
        <span data-intro-label className="absolute bottom-0 left-[32%] hidden md:block">
          {t('edition')}
        </span>
        <span data-intro-label className="absolute bottom-0 left-[64.5%] hidden md:block">
          {t('tagline')}
        </span>
      </div>

      <span
        ref={counterRef}
        data-intro-label
        data-intro-reveal
        className={`
          font-anton absolute top-[76svh] right-4 text-[11vw] leading-none text-[#30D5C7] opacity-0
          md:top-auto md:right-[4.5%] md:bottom-[calc(4.5%-0.6vw)] md:text-[3.9vw]
        `}
      >
        0%
      </span>
    </div>
  )
}
