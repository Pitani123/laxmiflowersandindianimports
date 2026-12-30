import Link from "next/link";
import { ArrowRight, Info, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const promotion = {
  eyebrow: "Wedding Garlands Promotion",
  title: "Wedding Garlands, Coconuts & Decorative Pots",
  terms: "Applies to selected products only. Pre-orders only.",
  href: "/products/wedding/wedding-garlands",
  phone: "469-988-9029",
  phoneHref: "tel:+14699889029",
};

const lengths = ["4 ft", "5 ft"];

const priceRows = [
  { label: "Single garland", prices: ["$80", "$85"] },
  { label: "Pair of garlands", prices: ["$159", "$169"] },
];

const otherProducts = [
  {
    name: "Decorative Coconuts",
    href: "/products/wedding/decorative-coconuts",
    prefix: "Starts at",
    price: "$50",
    unit: "each",
  },
  {
    name: "Garika Munthalu (Decorative Pots)",
    href: "/products/wedding/wedding-accessories",
    prefix: "Starts at",
    price: "$90",
    unit: "pair",
  },
  {
    name: "Camphor Garlands",
    href: "/products/wedding/camphor-garlands",
    prefix: "",
    price: "$100",
    unit: "pair",
  },
];

export function PromotionsBanner() {
  return (
    <section
      aria-labelledby="promotions-heading"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,1fr)] lg:px-8">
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
            className="text-balance font-serif text-xl font-bold leading-tight sm:text-2xl"
          >
            {promotion.title}
          </h2>
          <p className="flex items-center gap-2 text-sm font-medium text-primary-foreground/90">
            <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{promotion.terms}</span>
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
                <span className="font-medium text-primary-foreground/90">
                  Call to order:{" "}
                </span>
                {promotion.phone}
              </span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:col-start-2 md:row-span-1 lg:col-start-auto">
          <div className="overflow-hidden rounded-xl bg-primary-foreground/10">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Roses and baby&apos;s breath wedding garland promotional prices
                by length
              </caption>
              <thead>
                <tr className="border-b border-primary-foreground/20">
                  <th
                    scope="col"
                    className="px-3 py-2 text-sm font-semibold sm:px-4"
                  >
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

        <div className="overflow-hidden rounded-xl bg-primary-foreground/10 md:col-span-2 lg:col-span-1">
          <h3 className="border-b border-primary-foreground/20 px-3 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground/80 sm:px-4 sm:text-sm">
            Also in this promotion
          </h3>
          <ul>
            {otherProducts.map((product) => (
              <li
                key={product.name}
                className="border-b border-primary-foreground/20 last:border-b-0"
              >
                <Link
                  href={product.href}
                  className="flex items-center justify-between gap-3 px-3 py-2 transition-colors hover:bg-primary-foreground/10 sm:px-4"
                >
                  <span className="text-sm font-bold sm:text-base">
                    {product.name}
                  </span>
                  <span className="shrink-0 text-right">
                    {product.prefix ? (
                      <span className="mr-1 text-xs font-medium text-primary-foreground/80">
                        {product.prefix}
                      </span>
                    ) : null}
                    <span className="font-serif text-xl font-bold sm:text-2xl">
                      {product.price}
                    </span>
                    <span className="ml-1 text-xs font-medium text-primary-foreground/80">
                      {product.unit}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
