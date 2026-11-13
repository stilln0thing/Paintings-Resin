import { useEffect, useRef } from 'react'

/**
 * Hook that sets up an IntersectionObserver to add the .visible class
 * to elements matching the given selector within the ref container.
 */
export function useFadeInUp(selector = '.fade-in-up', threshold = 0.15) {
  const ref = useRef(null)

  useEffect(() => {
    const container = ref.current || document
    const elements = container.querySelectorAll(selector)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold, rootMargin: '0px 0px -48px 0px' }
    )

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [selector, threshold])

  return ref
}
