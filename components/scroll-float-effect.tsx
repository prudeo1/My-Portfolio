"use client"

import { useEffect, useCallback } from "react"

interface ScrollFloatEffectProps {
  targetSelector: string
  intensity?: number
}

export default function ScrollFloatEffect({ targetSelector, intensity = 0.5 }: ScrollFloatEffectProps): null {
  const handleScroll = useCallback(() => {
    const elements = document.querySelectorAll(targetSelector)
    const scrollY = window.scrollY

    elements.forEach((element, index) => {
      const rect = element.getBoundingClientRect()
      const elementTop = rect.top + scrollY
      const elementHeight = rect.height
      const windowHeight = window.innerHeight

      // Calculate if element is in viewport
      const elementCenter = elementTop + elementHeight / 2
      const viewportCenter = scrollY + windowHeight / 2
      const distance = elementCenter - viewportCenter

      // Apply parallax effect only when element is near viewport
      if (Math.abs(distance) < windowHeight) {
        const parallaxOffset = distance * intensity
        const rotationOffset = distance * intensity * 0.02
        const scaleOffset = 1 + Math.abs(distance) * intensity * 0.0001

        // Apply transform with floating effect
        const htmlElement = element as HTMLElement
        htmlElement.style.transform = `
          translateY(${parallaxOffset}px) 
          rotateX(${rotationOffset}deg) 
          scale(${scaleOffset})
        `
        htmlElement.style.transition = "transform 0.1s ease-out"
      }
    })
  }, [targetSelector, intensity])

  const throttledScroll = useCallback(() => {
    let ticking = false

    return () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }
  }, [handleScroll])

  useEffect(() => {
    const throttledScrollHandler = throttledScroll()

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!prefersReducedMotion) {
      window.addEventListener("scroll", throttledScrollHandler, { passive: true })

      // Initial call to set positions
      handleScroll()
    }

    return () => {
      window.removeEventListener("scroll", throttledScrollHandler)
    }
  }, [throttledScroll, handleScroll])

  return null
}
