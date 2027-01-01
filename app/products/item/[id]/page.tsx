import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react'
import { CopyProductLink } from '@/components/copy-product-link'
import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { ProductDetailAddToCart } from '@/components/product-detail-add-to-cart'
import { Button } from '@/components/ui/button'
import { getShareableProduct } from '@/lib/shareable-products'

type ProductPageProps = {
  params: Promise<{ id: string }>
}

const garlandCategoryHrefs = new Set([
  '/products/fresh-flowers/pooja-garlands',
  '/products/wedding/wedding-garlands',
  '/products/wedding/india-wedding-garlands',
])

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getShareableProduct((await params).id)
  if (!product) return { title: 'Product not found | Laxmi Flowers' }

  return {
    title: `${product.name} | Laxmi Flowers`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Laxmi Flowers`,
      description: product.description,
      images: product.images[0] ? [product.images[0]] : undefined,
      type: 'website',
    },
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const product = await getShareableProduct((await params).id)
  if (!product) notFound()

  const usesSizeOptions = Boolean(product.priceOptions?.length)
  const showAvailableOptions = !garlandCategoryHrefs.has(product.categoryHref)
  const canAddToCart = Boolean(
    product.cartProduct &&
      product.cartProduct.priceInCents > 0 &&
      product.cartProduct.category !== 'pooja-garlands',
  )

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={product.categoryHref}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {product.category}
          </Link>

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:gap-14">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start py-2 lg:py-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">{product.category}</p>
              <h1 className="mt-3 text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">{product.name}</h1>
              <p className="mt-5 text-2xl font-semibold text-primary">{product.priceLabel}</p>
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">{product.description || 'Contact us for more information about this item.'}</p>

              {product.features && product.features.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Product details">
                  {product.features.map((feature) => (
                    <li key={feature} className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{feature}</li>
                  ))}
                </ul>
              )}

              {product.priceOptions && product.priceOptions.length > 0 && (
                <div
                  className={
                    showAvailableOptions
                      ? 'mt-8 w-full border-y border-border py-5'
                      : 'mt-8 w-full'
                  }
                >
                  {showAvailableOptions && (
                    <>
                      <h2 className="text-sm font-semibold text-foreground">Available options</h2>
                      <ul className="mt-3 divide-y divide-border">
                        {product.priceOptions.map((option) => (
                          <li key={option.label} className="flex items-center justify-between gap-4 py-3 text-sm">
                            <span className="text-muted-foreground">{option.label}</span>
                            <span className="font-semibold text-foreground">{option.price}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {product.cartOptions?.length ? (
                    <ProductDetailAddToCart
                      productId={product.id}
                      productName={product.name}
                      description={product.description}
                      imageUrl={product.images[0] ?? null}
                      category={product.cartCategory ?? product.category}
                      options={product.cartOptions}
                    />
                  ) : (
                    <Link href={product.categoryHref} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                      Select options on the category page <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              )}

              <div className="mt-8 flex w-full flex-nowrap gap-3">
                {canAddToCart && product.cartProduct && !product.cartOptions?.length ? (
                  <AddToCartButton product={product.cartProduct} className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm" />
                ) : product.preOrderOnly ? (
                  <Button asChild className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm">
                    <a href="tel:+14699889029"><Phone aria-hidden="true" />Call to pre-order</a>
                  </Button>
                ) : usesSizeOptions ? null : (
                  <Button asChild className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm">
                    <a href="tel:+14699889029"><Phone aria-hidden="true" />Call for Pricing</a>
                  </Button>
                )}
                {!product.cartOptions?.length && (
                  <CopyProductLink className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm" />
                )}
              </div>
            </div>
          </div>

          {product.images.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-3" aria-label="Additional product images">
              {product.images.slice(1).map((image, index) => (
                <div key={image} className="relative h-24 w-24 overflow-hidden rounded-lg border border-border sm:h-28 sm:w-28">
                  <Image src={image} alt={`${product.name}, additional view ${index + 1}`} fill sizes="112px" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
