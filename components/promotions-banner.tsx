import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

const promotion = {
  eyebrow: "Wedding Garlands Promotion",
  terms: "Applies to selected products only",
  href: "/products/wedding/wedding-garlands",
  phone: "469-988-9029",
  phoneHref: "tel:+14699889029",
};

const garlandPrices = [
  { label: "Single", four: "$80", five: "$85" },
  { label: "Pair", four: "$159", five: "$169" },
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

const cellClassName =
  "flex items-center justify-between gap-3 px-3 py-1.5 transition-colors hover:bg-primary-foreground/10 lg:flex-col lg:items-start lg:justify-center lg:gap-0.5 lg:px-4";

export function PromotionsBanner() {
  return (
    <section
      aria-labelledby="promotions-heading"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2
              id="promotions-heading"
              className="text-xs font-bold uppercase tracking-wider"
            >
              {promotion.eyebrow}
            </h2>
            <span className="rounded-full bg-primary-foreground px-2 py-px text-[10px] font-bold uppercase tracking-wider text-primary">
              Pre-orders only
            </span>
            <span className="text-xs text-primary-foreground/80">
              {promotion.terms}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold">
            <a
              href={promotion.phoneHref}
              className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium text-primary-foreground/80">
                  Call to order:{" "}
                </span>
                {promotion.phone}
              </span>
            </a>
            <Link
              href={promotion.href}
              className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              Shop wedding garlands
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <ul className="mx-auto grid max-w-7xl divide-y divide-primary-foreground/20 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:divide-x lg:divide-y-0 lg:px-8">
          <li>
            <Link href={promotion.href} className={cellClassName}>
              <span className="text-xs font-bold">
                Roses &amp; Baby&apos;s Breath Garlands
              </span>
              <span className="flex flex-col text-right text-xs text-primary-foreground/90 lg:text-left">
                {garlandPrices.map((row) => (
                  <span key={row.label}>
                    {row.label}: 4 ft{" "}
                    <span className="font-serif text-sm font-bold text-primary-foreground">
                      {row.four}
                    </span>{" "}
                    &middot; 5 ft{" "}
                    <span className="font-serif text-sm font-bold text-primary-foreground">
                      {row.five}
                    </span>
                  </span>
                ))}
              </span>
            </Link>
          </li>
          {otherProducts.map((product) => (
            <li key={product.name}>
              <Link href={product.href} className={cellClassName}>
                <span className="text-xs font-bold">{product.name}</span>
                <span className="text-xs text-primary-foreground/90">
                  {product.prefix ? `${product.prefix} ` : null}
                  <span className="font-serif text-sm font-bold text-primary-foreground">
                    {product.price}
                  </span>{" "}
                  {product.unit}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
