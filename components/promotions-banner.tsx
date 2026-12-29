import Link from "next/link"
import { ArrowRight, CalendarDays, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const promotion = {
  eyebrow: "Wedding Garlands Promotion",
  title: "Roses & Baby's Breath Wedding Garlands",
  dates: "January 1 – February 28, 2027",
  href: "/products/wedding/wedding-garlands",
  phone: "469-988-9029",
  phoneHref: "tel:+14699889029",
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
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 lg:px-8">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-primary-foreground/80 sm:text-sm">
              {promotion.eyebrow}
            </p>
            <span className="rounded-full bg-primary-foreground px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-primary">
              Pre-orders only
            </span>
          </div>
          <h2
            id="promotions-heading"
            className="text-balance font-serif text-xl font-bold leading-tight sm:text-2xl lg:text-3xl"
          >
            {promotion.title}
          </h2>
          <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="sr-only">Available </span>
              {promotion.dates}
              <span className="sr-only">. This promotion applies to pre-orders only.</span>
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <Button
              asChild
              size="default"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link href={promotion.href}>
                Shop wedding garlands
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <a
              href={promotion.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium text-primary-foreground/90">Call to order: </span>
                {promotion.phone}
              </span>
            </a>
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
                <th scope="col" className="px-3 py-2 text-sm font-semibold sm:px-4">
                  <span className="sr-only">Garland set</span>
                </th>
                {lengths.map((length) => (
                  <th
                    key={length}
                    scope="col"
                    className="px-3 py-2 text-right text-xs font-bold uppercase tracking-wider text-primary-foreground/80 sm:px-4 sm:text-sm"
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
                    className="px-3 py-2 text-base font-bold sm:px-4"
                  >
                    {row.label}
                  </th>
                  {row.prices.map((price, index) => (
                    <td
                      key={lengths[index]}
                      className="px-3 py-2 text-right font-serif text-xl font-bold sm:px-4 sm:text-2xl"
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
