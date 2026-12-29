import Link from "next/link"
import { ArrowRight, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"

const promotion = {
  eyebrow: "Wedding Garland Promotion",
  title: "Roses & Baby's Breath Wedding Garlands",
  dates: "January 1 – February 28, 2027",
  href: "/products/wedding",
}

const lengths = ["4 ft", "5 ft"]

const priceRows = [
  { label: "Single garland", prices: ["$80", "$85"] },
  { label: "Pair of garlands", prices: ["$159", "$169"] },
]

export function PromotionsBanner() {
  return (
    <section
      aria-labelledby="promotions-heading"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground/80">
              {promotion.eyebrow}
            </p>
            <span className="rounded-full bg-primary-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              Pre-orders only
            </span>
          </div>
          <h2
            id="promotions-heading"
            className="text-balance font-serif text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
          >
            {promotion.title}
          </h2>
          <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90 sm:text-base">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="sr-only">Available </span>
              {promotion.dates}
            </span>
          </p>
          <p className="text-sm text-primary-foreground/80">
            This promotion applies to pre-orders only.
          </p>
          <div className="pt-1">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href={promotion.href}>
                Shop wedding garlands
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-primary-foreground/10">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Roses and baby&apos;s breath wedding garland promotional prices by
              length
            </caption>
            <thead>
              <tr className="border-b border-primary-foreground/20">
                <th scope="col" className="p-3 text-sm font-semibold sm:p-4">
                  <span className="sr-only">Garland set</span>
                </th>
                {lengths.map((length) => (
                  <th
                    key={length}
                    scope="col"
                    className="p-3 text-right text-sm font-bold uppercase tracking-wider text-primary-foreground/80 sm:p-4"
                  >
                    {length}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {priceRows.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-primary-foreground/20 last:border-b-0"
                >
                  <th
                    scope="row"
                    className="p-3 text-base font-bold sm:p-4 sm:text-lg"
                  >
                    {row.label}
                  </th>
                  {row.prices.map((price, index) => (
                    <td
                      key={lengths[index]}
                      className="p-3 text-right font-serif text-2xl font-bold sm:p-4 sm:text-3xl"
                    >
                      {price}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
