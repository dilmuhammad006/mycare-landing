import { INTRO_COMPLETE_EVENT } from './constants'

const getVisibleIntro = () => {
  const root = document.querySelector<HTMLElement>('[data-intro-root]')
  // The CSS failsafe hides the intro without removing it
  return root && getComputedStyle(root).visibility !== 'hidden' ? root : null
}

// Runs `callback` once the intro is gone (right away if it isn't showing). Returns a cleanup.
export const whenIntroDone = (callback: () => void) => {
  if (!getVisibleIntro()) {
    callback()
    return () => {}
  }
  window.addEventListener(INTRO_COMPLETE_EVENT, callback, { once: true })
  return () => window.removeEventListener(INTRO_COMPLETE_EVENT, callback)
}

// Resolves once the intro video has buffered (or after `timeout`), so other media
// doesn't compete with it for bandwidth. Returns a cleanup.
export const whenIntroVideoReady = (callback: () => void, timeout = 2500) => {
  const video = getVisibleIntro()?.querySelector('video')
  if (!video || video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) {
    callback()
    return () => {}
  }

  let done = false
  const finish = () => {
    if (!done) {
      done = true
      cleanup()
      callback()
    }
  }
  const timer = window.setTimeout(finish, timeout)
  video.addEventListener('canplaythrough', finish)
  video.addEventListener('error', finish)

  function cleanup() {
    window.clearTimeout(timer)
    video?.removeEventListener('canplaythrough', finish)
    video?.removeEventListener('error', finish)
  }
  return () => {
    done = true
    cleanup()
  }
}
