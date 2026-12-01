'use client'

import { SECTION_IDS } from '@shared/constants/navigation'
import { useEffect, useState } from 'react'

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState<string>('home')

  useEffect(() => {
    const sections = SECTION_IDS

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id
            if (sections.includes(sectionId)) {
              setActiveSection(sectionId)
            }
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: '-20% 0px -20% 0px',
      },
    )

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [])

  return activeSection
}
