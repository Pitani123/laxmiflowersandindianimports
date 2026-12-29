import Link from "next/link"
import { ArrowRight, Flower2, Gift, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

// Placeholder offers: replace the bracketed values and terms with real promotions before launch.
const promotions = [
  {
    icon: Heart,
    tag: "Weddings",
    value: "[XX]% off",
    title: "Wedding garland bundles",
    terms: "Placeholder offer. Bundle details and dates to be confirmed.",
    href: "/products/wedding",
    cta: "Shop wedding",
  },
  {
    icon: Flower2,
    tag: "Fresh Flowers",
    value: "[Offer]",
    title: "Pooja garlands & loose flowers",
    terms: "Placeholder offer. Seasonal pricing to be confirmed.",
    href: "/products/fresh-flowers",
    cta: "Shop flowers",
  },
  {
    icon: Gift,
    tag: "Gifts",
    value: "[Offer]",
    title: "Festival gift items",
    terms: "Placeholder offer. Eligible items and dates to be confirmed.",
    href: "/products/gift-items",
    cta: "Shop gifts",
  },
]

export function PromotionsBanner() {
  return (
    <section
      aria-labelledby="promotions-heading"
      className="bg-background py-10 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-widest text-primary-foreground/80">
                Special Promotions
              </p>
              <h2
                id="promotions-heading"
                className="text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl"
              >
                Celebrate more, for less
              </h2>
              <p className="text-pretty leading-relaxed text-primary-foreground/90">
                Seasonal savings on garlands, fresh flowers, and Indian gifts for
                your weddings, poojas, and festivals.
              </p>
              <div>
                <Button
                  asChild
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  <Link href="/products">
                    Browse all products
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <ul className="grid gap-px bg-primary-foreground/15 md:grid-cols-3 lg:border-l lg:border-primary-foreground/15">
              {promotions.map((promo) => (
                <li
                  key={promo.title}
                  className="flex flex-col gap-3 bg-primary p-6 sm:p-8"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/15">
                      <promo.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold uppercase tracking-wider text-primary-foreground/80">
                      {promo.tag}
                    </span>
                  </div>
                  <p className="font-serif text-3xl font-bold">{promo.value}</p>
                  <h3 className="text-lg font-bold leading-snug">{promo.title}</h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/80">
                    {promo.terms}
                  </p>
                  <Link
                    href={promo.href}
                    className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
                  >
                    {promo.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Offers are subject to availability. Final terms and dates to be
          confirmed in store.
        </p>
      </div>
    </section>
  )
}
