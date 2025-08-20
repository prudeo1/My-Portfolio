"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface UseIntersectionObserverProps {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useIntersectionObserver({
  threshold = 0.1,
  rootMargin = "0px",
  triggerOnce = true,
}: UseIntersectionObserverProps = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasTriggered, setHasTriggered] = useState(false)
  const targetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isCurrentlyIntersecting = entry.isIntersecting

        if (isCurrentlyIntersecting && (!hasTriggered || !triggerOnce)) {
          setIsIntersecting(true)
          if (triggerOnce) {
            setHasTriggered(true)
          }
        } else if (!triggerOnce) {
          setIsIntersecting(isCurrentlyIntersecting)
        }
      },
      {
        threshold,
        rootMargin,
      },
    )

    observer.observe(target)

    return () => {
      observer.unobserve(target)
    }
  }, [threshold, rootMargin, triggerOnce, hasTriggered])

  return { targetRef, isIntersecting }
}

interface IntersectionObserverWrapperProps {
  children: React.ReactNode
  className?: string
  onIntersect?: () => void
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export default function IntersectionObserverWrapper({
  children,
  className = "",
  onIntersect,
  threshold = 0.1,
  rootMargin = "0px",
  triggerOnce = true,
}: IntersectionObserverWrapperProps) {
  const { targetRef, isIntersecting } = useIntersectionObserver({
    threshold,
    rootMargin,
    triggerOnce,
  })

  useEffect(() => {
    if (isIntersecting && onIntersect) {
      onIntersect()
    }
  }, [isIntersecting, onIntersect])

  return (
    <div ref={targetRef} className={className}>
      {children}
    </div>
  )
}
