'use client'

import { useEffect, useRef } from 'react'

/**
 * Calls `onLoadMore` whenever the returned sentinel ref scrolls near the viewport.
 * `loadedCount` is a dependency so the observer re-arms after each batch renders,
 * which keeps loading if the sentinel is still on screen (tall viewports).
 */
export function useInfiniteScroll<T extends HTMLElement>(
  onLoadMore: () => void,
  { enabled, loadedCount }: { enabled: boolean; loadedCount: number },
) {
  const sentinelRef = useRef<T | null>(null)
  const onLoadMoreRef = useRef(onLoadMore)
  onLoadMoreRef.current = onLoadMore

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!enabled || !sentinel || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onLoadMoreRef.current()
      },
      { rootMargin: '0px 0px 600px 0px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [enabled, loadedCount])

  return sentinelRef
}
