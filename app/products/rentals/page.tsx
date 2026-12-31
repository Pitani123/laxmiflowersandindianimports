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
        <section className="relative bg-secondary py-8 sm:py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/products"
              className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Products
            </Link>
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <div className="mb-3 flex items-center gap-3 text-primary">
                  <CalendarDays className="h-6 w-6" />
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">Ceremony &amp; Celebration</span>
                </div>
                <h1 className="font-serif text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Rentals</h1>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Traditional wedding ritual pieces and event essentials, ready for your next celebration.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Availability and pricing vary by item and event date. Call us to reserve what you need.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <a href="#wedding-rentals">Browse Wedding Rentals</a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="tel:+14699889029">
                      <Phone data-icon="inline-start" />
                      Call for Pricing
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg lg:aspect-[5/4]">
                <WeddingRentalsCollage />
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
