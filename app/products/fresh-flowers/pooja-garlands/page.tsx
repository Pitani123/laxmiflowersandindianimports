'use client'

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { PoojaGarlandCard } from "@/components/pooja-garland-card"
import { PoojaGarlandsCollage } from "@/components/pooja-garlands-collage"
import { poojaGarlandProducts } from "@/data/pooja-garlands"
import { ArrowLeft, Heart, Loader2 } from "lucide-react"
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll"
import { ProductNotice } from "@/components/product-notice"

export default function PoojaGarlandsPage() {
  const batchSize = 12
  const products = poojaGarlandProducts.filter((p) => p.is_active)
  const [displayedCount, setDisplayedCount] = useState(batchSize)
  const displayedProducts = products.slice(0, displayedCount)
  const hasMoreProducts = displayedCount < products.length
  const showFooter = !hasMoreProducts

  const loadNextBatch = () => setDisplayedCount((count) => Math.min(count + batchSize, products.length))
  const sentinelRef = useInfiniteScroll<HTMLDivElement>(loadNextBatch, {
    enabled: hasMoreProducts,
    loadedCount: displayedCount,
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[50vh] min-h-[400px]">
          <PoojaGarlandsCollage />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
              <Link href="/products/fresh-flowers" className="mb-4 inline-flex items-center gap-2 text-sm text-card/80 hover:text-card">
                <ArrowLeft className="h-4 w-4" />
                Back to Fresh Flowers
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
                  <Heart className="h-7 w-7 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="font-serif text-4xl font-bold text-card sm:text-5xl">Pooja Garlands</h1>
                  <p className="mt-1 text-lg text-card/80">Traditional garlands for temple and pooja ceremonies</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProductNotice variant="pooja-garlands" />

        {/* Products Section */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {products.length > 0 ? (
              <div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {displayedProducts.map((product) => (
                    <PoojaGarlandCard key={product.id} product={product} />
                  ))}
                </div>
                {hasMoreProducts && (
                  <div ref={sentinelRef} className="mt-10 flex flex-col items-center gap-3" aria-live="polite">
                    <p className="flex items-center gap-2 text-base text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Loading more products... Showing {displayedProducts.length} of {products.length}
                    </p>
                    <Button type="button" variant="outline" size="lg" className="min-w-52" onClick={loadNextBatch}>
                      Show {Math.min(batchSize, products.length - displayedCount)} more
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl bg-secondary p-12 text-center">
                <Heart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">Coming Soon</h3>
                <p className="mt-2 text-muted-foreground">We are adding pooja garlands to our collection. Please check back soon or call us for availability.</p>
                <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href="tel:+14699889029">Call for Availability</a>
                </Button>
              </div>
            )}
          </div>
        </section>
      </main>
      
      {showFooter && <Footer />}
    </div>
  )
}
