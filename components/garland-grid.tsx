'use client'

import { useState } from 'react'
import { GarlandCard } from '@/components/garland-card'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll'
import type { Garland } from '@/lib/garlands-data'
import { usaGarlandDetailHref } from '@/lib/product-links'

interface GarlandGridProps {
  garlands: Garland[]
  /** How many cards to show initially and to reveal on each "Load More" click. */
  batchSize?: number
  onAllDisplayed?: () => void
  detailHref?: (id: string) => string
}

export function GarlandGrid({ garlands, batchSize = 12, onAllDisplayed, detailHref = usaGarlandDetailHref }: GarlandGridProps) {
  const [visibleCount, setVisibleCount] = useState(batchSize)

  const visibleGarlands = garlands.slice(0, visibleCount)
  const remaining = garlands.length - visibleCount
  const hasMore = remaining > 0

  const loadNextBatch = () => {
    const nextCount = Math.min(visibleCount + batchSize, garlands.length)
    if (nextCount === visibleCount) return
    setVisibleCount(nextCount)
    if (nextCount >= garlands.length) onAllDisplayed?.()
  }

  const sentinelRef = useInfiniteScroll<HTMLDivElement>(loadNextBatch, {
    enabled: hasMore,
    loadedCount: visibleCount,
  })

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGarlands.map((garland) => (
          <GarlandCard key={garland.id} garland={garland} detailHref={detailHref} />
        ))}
      </div>

      {hasMore && (
        <div ref={sentinelRef} className="mt-10 flex flex-col items-center gap-3" aria-live="polite">
          <p className="flex items-center gap-2 text-base text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Loading more garlands... Showing {visibleGarlands.length} of {garlands.length}
          </p>
          <Button variant="outline" size="lg" className="min-w-52" onClick={loadNextBatch}>
            Show {Math.min(batchSize, remaining)} more
          </Button>
        </div>
      )}
    </>
  )
}
