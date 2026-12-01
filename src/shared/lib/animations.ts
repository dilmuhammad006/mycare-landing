import type { Variants } from 'framer-motion'

const baseEasing = [0.25, 0.46, 0.45, 0.94] as const
const baseDuration = 0.9
const staggerDelay = 0.1

export const sectionAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 120,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: baseDuration,
      ease: baseEasing,
      staggerChildren: staggerDelay,
      delayChildren: 0.3,
    },
  },
}

export const sectionContentAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: baseDuration * 0.8,
      ease: baseEasing,
    },
  },
}

export const headingAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: baseDuration,
      ease: baseEasing,
    },
  },
}

export const textAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: baseDuration * 0.7,
      ease: baseEasing,
    },
  },
}

export const cardAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: baseDuration * 0.8,
      ease: baseEasing,
    },
  },
}

export const buttonAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 30,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: baseDuration * 0.6,
      ease: baseEasing,
    },
  },
}

export const imageAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: baseDuration,
      ease: baseEasing,
    },
  },
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.2,
    },
  },
}

export const headerAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: -30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: baseDuration * 0.5,
      ease: baseEasing,
    },
  },
}

export const footerAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: baseDuration * 0.6,
      ease: baseEasing,
    },
  },
}

export const floatingAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: baseDuration,
      ease: baseEasing,
    },
  },
  floating: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const viewportSettings = {
  once: true,
  amount: 0.2,
  margin: '0px',
}

export const viewportSettingsSensitive = {
  once: true,
  amount: 0.2,
  margin: '-30px',
}

export const viewportSettingsImmediate = {
  once: true,
  amount: 0.1,
  margin: '0px',
}

export const fadeInUp = headingAnimation
export const fadeInUpDelay = textAnimation
export const fadeInUpDelayMore = textAnimation
export const fadeInUpDelayExtra = textAnimation

export const phoneAnimation: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
    y: 50,
    rotate: 15,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    transition: {
      duration: baseDuration,
      ease: baseEasing,
    },
  },
  floating: {
    y: [-15, 15, -15],
    rotate: [0, 2, 0, -2, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const backgroundElementAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
    y: 30,
  },
  visible: {
    opacity: 0.6,
    scale: 1,
    y: 0,
    transition: {
      duration: baseDuration * 1.2,
      ease: baseEasing,
    },
  },
  floating: {
    y: [-8, 8, -8],
    scale: [1, 1.05, 1],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const slideInLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -100,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: baseDuration * 0.8,
      ease: baseEasing,
    },
  },
}

export const slideInRight: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: baseDuration * 0.8,
      ease: baseEasing,
    },
  },
}

export const scaleAnimation: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: baseDuration * 0.6,
      ease: baseEasing,
    },
  },
}

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: baseDuration * 0.6,
      ease: baseEasing,
    },
  },
}
