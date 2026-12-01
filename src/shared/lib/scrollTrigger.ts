// Plays a scroll-triggered animation the first time its trigger is reached and never reverses it.
// Use this instead of `once: true` on triggers that drive a tween or timeline: a `once` trigger kills
// itself, and when that happens inside another trigger's refresh (page opened or restored scrolled
// down) ScrollTrigger reads a removed entry and throws "Cannot read properties of undefined (reading 'pin')".
export const PLAY_ONCE = 'play none none none'
