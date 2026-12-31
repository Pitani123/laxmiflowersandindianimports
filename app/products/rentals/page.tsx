import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RentalCard } from "@/components/rental-card"
import { WeddingRentalCard } from "@/components/wedding-rental-card"
import { WeddingRentalsCollage } from "@/components/wedding-rentals-collage"
import { weddingRentals } from "@/lib/wedding-rentals-data"
import { getProductsByCategory } from "@/lib/db-products"
import { ProductNotice } from "@/components/product-notice"
import { ArrowLeft, CalendarDays, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function RentalsPage() {
  const products = await getProductsByCategory("rentals")

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navigation />

      <main className="flex-1">
        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
          <WeddingRentalsCollage />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
              <Link
                href="/products"
                className="mb-4 inline-flex items-center gap-2 text-sm text-card/80 hover:text-card"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Products
              </Link>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <div className="mb-3 flex items-center gap-3 text-card/80">
                    <CalendarDays className="h-6 w-6" />
                    <span className="text-sm font-semibold uppercase tracking-[0.2em]">Ceremony &amp; Celebration</span>
                  </div>
                  <h1 className="font-serif text-4xl font-bold text-card sm:text-5xl">Rentals</h1>
                  <p className="mt-2 text-base text-card/85 sm:text-lg">
                    Traditional wedding ritual pieces and event essentials, ready for your next celebration.
                  </p>
                  <p className="mt-2 text-sm text-card/75">
                    Availability and pricing vary by item and event date. Call us to reserve what you need.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 sm:shrink-0">
                  <Button asChild size="lg">
                    <a href="#wedding-rentals">Browse Wedding Rentals</a>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <a href="tel:+14699889029">
                      <Phone data-icon="inline-start" />
                      Call for Pricing
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {weddingRentals.length > 0 && (
              <section id="wedding-rentals" aria-labelledby="wedding-rentals-heading" className="mb-14 scroll-mt-8">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Traditional ceremony pieces</p>
                    <h2 id="wedding-rentals-heading" className="mt-1 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                      Wedding Rentals
                    </h2>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    Rent by the day; contact us to check availability and pricing.
                  </p>
                </div>
                <ProductNotice variant="wedding-rentals" />
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {weddingRentals.map((product) => <WeddingRentalCard key={product.id} product={product} />)}
                </div>
              </section>
            )}

            <section id="event-rentals" aria-labelledby="event-rentals-heading" className="scroll-mt-8">
              {weddingRentals.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">More for your gathering</p>
                  <h2 id="event-rentals-heading" className="mt-1 font-serif text-3xl font-bold text-foreground sm:text-4xl">
                    Event Rentals
                  </h2>
                </div>
              )}
              {products.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => <RentalCard key={product.id} product={product} />)}
                </div>
              ) : weddingRentals.length === 0 ? (
                <div className="rounded-xl bg-secondary p-12 text-center">
                  <h2 className="font-serif text-2xl font-semibold text-foreground">Rental collection coming soon</h2>
                  <p className="mt-2 text-muted-foreground">Call us to ask about available event rental items.</p>
                </div>
              ) : null}
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
