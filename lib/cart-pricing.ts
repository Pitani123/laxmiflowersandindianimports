import { getProducts } from '@/lib/db-products'
import { camphorGarlands, getCamphorExtrasByIds } from '@/lib/camphor-garlands-data'
import { decorativeCoconuts } from '@/lib/decorative-coconuts-data'
import { garikaMunthaluProducts } from '@/lib/garika-munthalu-data'
import { garlands, getExtrasByIds } from '@/lib/garlands-data'
import { hairAccessories } from '@/lib/hair-accessories-data'
import { indiaWeddingGarlands } from '@/lib/india-wedding-garlands-data'

export interface PricedCartItem {
  productId: string
  productName: string
  quantity: number
  priceInCents: number
  imageUrl: string | null
}

interface GarlandCatalogEntry {
  id: string
  name: string
  description: string
  images: string[]
  sizes: { id: string; label: string; priceInCents: number }[]
  availableExtras?: string[]
}

interface VariantPrice {
  productId: string
  productName: string
  priceInCents: number
  imageUrl: string | null
  category: string
}

function garlandVariantPrices(
  products: GarlandCatalogEntry[],
  category: string,
  availableExtrasFor: (product: GarlandCatalogEntry) => { id: string; name: string; priceInCents: number }[],
): VariantPrice[] {
  return products.flatMap((product) => {
    const extras = availableExtrasFor(product)
    const variants: VariantPrice[] = []

    for (const size of product.sizes) {
      const selections = Array.from({ length: 2 ** extras.length }, (_, mask) =>
        extras.filter((_, index) => (mask & (1 << index)) !== 0),
      )

      for (const selection of selections) {
        const sortedSelection = [...selection].sort((left, right) => left.id.localeCompare(right.id))
        const extraIds = sortedSelection.map((extra) => extra.id).join('-')
        const extraNames = sortedSelection.map((extra) => extra.name).join(', ')
        variants.push({
          productId: `${product.id}-${size.id}-${extraIds}`,
          productName: `${product.name} - ${size.label}${extraNames ? ` + ${extraNames}` : ''}`,
          priceInCents: size.priceInCents + sortedSelection.reduce((sum, extra) => sum + extra.priceInCents, 0),
          imageUrl: product.images[0] ?? null,
          category,
        })
      }
    }

    return variants
  })
}

function sizeVariantPrices(
  products: GarlandCatalogEntry[],
  category: string,
  trailingSeparator = false,
): VariantPrice[] {
  return products.flatMap((product) => product.sizes.map((size) => ({
    productId: `${product.id}-${size.id}${trailingSeparator ? '-' : ''}`,
    productName: `${product.name} - ${size.label}`,
    priceInCents: size.priceInCents,
    imageUrl: product.images[0] ?? null,
    category,
  })))
}

function poojaGarlandVariantPrices(products: Awaited<ReturnType<typeof getProducts>>): VariantPrice[] {
  return products
    .filter((product) => product.category === 'pooja-garlands')
    .flatMap((product) => Array.from({ length: 6 }, (_, index) => {
      const feet = index + 1
      const priceInCents = feet === 5
        ? 6500
        : feet === 6
          ? 7800
          : (product.price_per_foot_in_cents ?? 1200) * feet

      return {
        productId: `${product.id}-${feet}ft`,
        productName: `${product.name} - ${feet} ft`,
        priceInCents,
        imageUrl: product.image_url,
        category: 'pooja-garlands',
      }
    }))
}

function staticVariantPrices(): VariantPrice[] {
  const camphorVariants = garlandVariantPrices(
    camphorGarlands,
    'camphor-garlands',
    (product) => getCamphorExtrasByIds(product.availableExtras ?? []),
  )

  return [
    ...garlandVariantPrices(garlands, 'garlands', (product) => getExtrasByIds(product.availableExtras ?? [])),
    ...garlandVariantPrices(indiaWeddingGarlands, 'garlands', () => []),
    ...camphorVariants,
    ...sizeVariantPrices(garikaMunthaluProducts, 'wedding-accessories'),
  ]
}

export async function resolveCartItems(items: unknown): Promise<PricedCartItem[] | null> {
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) return null

  const products = await getProducts()
  const variants = [...staticVariantPrices(), ...poojaGarlandVariantPrices(products)]
  let totalQuantity = 0
  const resolvedItems: PricedCartItem[] = []

  for (const item of items) {
    if (!item || typeof item !== 'object') return null

    const candidate = item as Record<string, unknown>
    const productId = candidate.productId
    const quantity = candidate.quantity

    if (
      typeof productId !== 'string' ||
      productId.length === 0 ||
      productId.length > 200 ||
      typeof quantity !== 'number' ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 10
    ) {
      return null
    }

    totalQuantity += quantity
    if (totalQuantity > 100) return null

    const databaseProduct = products.find((product) => product.id === productId)
    if (databaseProduct && databaseProduct.price_in_cents > 0) {
      resolvedItems.push({
        productId,
        productName: databaseProduct.name,
        quantity,
        priceInCents: databaseProduct.price_in_cents,
        imageUrl: databaseProduct.image_url,
      })
      continue
    }

    const variant = variants.find((product) => product.productId === productId)
    if (variant && variant.priceInCents > 0) {
      resolvedItems.push({
        productId: variant.productId,
        productName: variant.productName,
        quantity,
        priceInCents: variant.priceInCents,
        imageUrl: variant.imageUrl,
      })
      continue
    }

    const coconut = decorativeCoconuts.find((product) => product.id === productId)
    if (coconut && coconut.priceInCents > 0) {
      resolvedItems.push({
        productId,
        productName: coconut.name,
        quantity,
        priceInCents: coconut.priceInCents,
        imageUrl: coconut.images[0] ?? null,
      })
      continue
    }

    const accessory = hairAccessories.find((product) => product.id === productId)
    if (accessory && accessory.priceInCents > 0) {
      resolvedItems.push({
        productId,
        productName: accessory.name,
        quantity,
        priceInCents: accessory.priceInCents,
        imageUrl: accessory.images[0] ?? null,
      })
      continue
    }

    return null
  }

  return resolvedItems
}
