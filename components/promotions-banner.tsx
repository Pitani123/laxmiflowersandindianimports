import Link from "next/link";

const promotion = {
  eyebrow: "Wedding Garlands/Coconuts/Accessories Promotion",
  terms: "Applies to selected products only",
  note: "Promotional pricing is applied when you place your pre-order by phone with Customer Service.",
  href: "/products/wedding/wedding-garlands",
};

const sellWhatsappMessage =
  "Hi Laxmi Flowers, I would like to sell my used wedding items. I will send photos and videos for a quote.";

const sellPromotion = {
  eyebrow: "Thinking of selling your wedding items?",
  headline: "Brought traditional wedding items from India?",
  body: "Send us photos and videos of your used pieces and get a price within 24–48 hours. We buy from anywhere in the US.",
  href: `https://wa.me/14699889029?text=${encodeURIComponent(sellWhatsappMessage)}`,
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
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 py-1.5">
          <h2
            id="promotions-heading"
            className="text-xs font-bold uppercase tracking-wider"
          >
            {promotion.eyebrow}
          </h2>
          <span className="rounded-full bg-primary-foreground px-2 py-px text-[10px] font-bold uppercase tracking-wider text-primary">
            Pre-orders only
          </span>
        </div>
        <p className="pb-1.5 text-xs leading-snug text-primary-foreground/80">
          {promotion.terms}. {promotion.note}
        </p>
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

      <div className="border-t border-primary-foreground/20 bg-secondary text-secondary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
              {sellPromotion.eyebrow}
            </h2>
            <p className="text-xs leading-snug">
              <span className="font-bold">{sellPromotion.headline}</span>{" "}
              {sellPromotion.body}
            </p>
          </div>
          <a
            href={sellPromotion.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Send Photos on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
