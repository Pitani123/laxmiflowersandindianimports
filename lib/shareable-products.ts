import { getProductById } from '@/lib/db-products'
import type { CartProduct, DBProduct } from '@/lib/types'
import { garlands } from '@/lib/garlands-data'
import { camphorGarlands } from '@/lib/camphor-garlands-data'
import { decorativeCoconuts } from '@/lib/decorative-coconuts-data'
import { garikaMunthaluProducts } from '@/lib/garika-munthalu-data'
import { hairAccessories } from '@/lib/hair-accessories-data'
import { indiaWeddingGarlands } from '@/lib/india-wedding-garlands-data'
import { weddingRentals } from '@/lib/wedding-rentals-data'

export type ShareableProduct = {
  id: string
  name: string
  description: string
  images: string[]
  category: string
  categoryHref: string
  priceLabel: string
  priceOptions?: { label: string; price: string }[]
  cartOptions?: { id: string; label: string; priceInCents: number; cartItemId: string }[]
  cartCategory?: string
  cartProduct?: CartProduct
  features?: string[]
  preOrderOnly?: boolean
}

function formatPrice(priceInCents: number) {
  return `$${(priceInCents / 100).toFixed(2)}`
}

const categoryLinks: Record<string, { label: string; href: string }> = {
  'loose-flowers': { label: 'Loose Flowers', href: '/products/fresh-flowers/loose-flowers' },
  'pooja-garlands': { label: 'Pooja Garlands', href: '/products/fresh-flowers/pooja-garlands' },
  bouquets: { label: 'Flower Bouquets', href: '/products/bouquets' },
  rentals: { label: 'Rentals', href: '/products/rentals' },
}

function fromDbProduct(product: DBProduct): ShareableProduct {
  const category = categoryLinks[product.category] ?? {
    label: product.category.replaceAll('-', ' '),
    href: `/products/${product.category}`,
  }

  return {
    id: `product-${product.id}`,
    name: product.name,
    description: product.description ?? '',
    images: [product.image_url || '/images/placeholder.jpg', ...(product.additional_images ?? [])],
    category: category.label,
    categoryHref: category.href,
    priceLabel: product.price_in_cents > 0 ? formatPrice(product.price_in_cents) : 'Call for pricing',
    priceOptions: product.category === 'pooja-garlands'
      ? Array.from({ length: 6 }, (_, index) => {
          const feet = index + 1
          const price = feet === 5 ? 6500 : feet === 6 ? 7800 : (product.price_per_foot_in_cents ?? 1200) * feet
          return { label: `${feet} ft`, price: formatPrice(price) }
        })
      : undefined,
    cartOptions: product.category === 'pooja-garlands'
      ? Array.from({ length: 6 }, (_, index) => {
          const feet = index + 1
          const priceInCents = feet === 5 ? 6500 : feet === 6 ? 7800 : (product.price_per_foot_in_cents ?? 1200) * feet
          return { id: `${feet}ft`, label: `${feet} ft`, priceInCents, cartItemId: `${product.id}-${feet}ft` }
        })
      : undefined,
    cartCategory: product.category,
    cartProduct: {
      id: product.id,
      name: product.name,
      description: product.description,
      priceInCents: product.price_in_cents,
      imageUrl: product.image_url,
      category: product.category,
    },
    features: product.pre_order_only ? ['Pre-order only'] : undefined,
    preOrderOnly: product.pre_order_only,
  }
}

export async function getShareableProduct(id: string): Promise<ShareableProduct | null> {
  if (id.startsWith('product-')) {
    const product = await getProductById(id.slice('product-'.length))
    return product ? fromDbProduct(product) : null
  }

  if (id.startsWith('usa-garland-')) {
    const garland = garlands.find((item) => item.id === id.slice('usa-garland-'.length))
    if (!garland) return null

    return {
      id,
      name: garland.name,
      description: garland.description,
      images: garland.images.length ? garland.images : ['/images/placeholder.jpg'],
      category: 'USA-Made Wedding Garlands',
      categoryHref: '/products/wedding/wedding-garlands',
      priceLabel: `Starting at ${formatPrice(garland.sizes[0]?.priceInCents ?? 0)}`,
      priceOptions: garland.sizes.map((size) => ({ label: size.label, price: formatPrice(size.priceInCents) })),
      cartOptions: garland.sizes.map(({ id, label, priceInCents }) => ({
        id,
        label,
        priceInCents,
        cartItemId: `${garland.id}-${id}-`,
      })),
      cartCategory: 'garlands',
    }
  }

  if (id.startsWith('india-garland-')) {
    const garland = indiaWeddingGarlands.find((item) => item.id === id.slice('india-garland-'.length))
    if (!garland) return null

    return {
      id,
      name: garland.name,
      description: garland.description,
      images: garland.images.length ? garland.images : ['/images/placeholder.jpg'],
      category: 'Imported India Wedding Garlands',
      categoryHref: '/products/wedding/india-wedding-garlands',
      priceLabel: `Starting at ${formatPrice(garland.sizes[0]?.priceInCents ?? 0)}`,
      priceOptions: garland.sizes.map((size) => ({ label: size.label, price: formatPrice(size.priceInCents) })),
      cartOptions: garland.sizes.map(({ id, label, priceInCents }) => ({
        id,
        label,
        priceInCents,
        cartItemId: `${garland.id}-${id}-`,
      })),
      cartCategory: 'garlands',
    }
  }

  if (id.startsWith('wedding-rental-')) {
    const rental = weddingRentals.find((item) => item.id === id.slice('wedding-rental-'.length))
    if (!rental) return null

    return {
      id,
      name: rental.name,
      description: rental.description,
      images: rental.images.length ? rental.images : ['/images/placeholder.jpg'],
      category: 'Wedding Rentals',
      categoryHref: '/products/rentals',
      priceLabel: 'Call store for pricing',
    }
  }

  if (id.startsWith('camphor-garland-')) {
    const garland = camphorGarlands.find((item) => item.id === id.slice('camphor-garland-'.length))
    if (!garland) return null

    return {
      id,
      name: garland.name,
      description: garland.description,
      images: garland.images.length ? garland.images : ['/images/placeholder.jpg'],
      category: 'Camphor Garlands',
      categoryHref: '/products/wedding/camphor-garlands',
      priceLabel: `Starting at ${formatPrice(garland.sizes[0]?.priceInCents ?? 0)}`,
      priceOptions: garland.sizes.map((size) => ({ label: size.label, price: formatPrice(size.priceInCents) })),
      cartOptions: garland.sizes.map(({ id, label, priceInCents }) => ({
        id,
        label,
        priceInCents,
        cartItemId: `${garland.id}-${id}-`,
      })),
      cartCategory: 'camphor-garlands',
    }
  }

  if (id.startsWith('decorative-coconut-')) {
    const coconut = decorativeCoconuts.find((item) => item.id === id.slice('decorative-coconut-'.length))
    if (!coconut) return null

    return {
      id,
      name: coconut.name,
      description: coconut.description,
      images: coconut.images.length ? coconut.images : ['/images/placeholder.jpg'],
      category: 'Decorative Coconuts',
      categoryHref: '/products/wedding/decorative-coconuts',
      priceLabel: formatPrice(coconut.priceInCents),
      cartProduct: {
        id: coconut.id,
        name: coconut.name,
        description: coconut.description,
        priceInCents: coconut.priceInCents,
        imageUrl: coconut.images[0] ?? null,
        category: 'decorative-coconuts',
      },
      features: coconut.customizable ? ['Colors and decorations can be customized'] : undefined,
    }
  }

  if (id.startsWith('garika-munthalu-')) {
    const product = garikaMunthaluProducts.find((item) => item.id === id.slice('garika-munthalu-'.length))
    if (!product) return null

    return {
      id,
      name: product.name,
      description: product.description,
      images: product.images.length ? product.images : ['/images/placeholder.jpg'],
      category: 'Garika Munthalu (Decorative Pots)',
      categoryHref: '/products/wedding/wedding-accessories',
      priceLabel: `Starting at ${formatPrice(product.sizes[0]?.priceInCents ?? 0)}`,
      priceOptions: product.sizes.map((size) => ({ label: size.label, price: formatPrice(size.priceInCents) })),
      cartOptions: product.sizes.map(({ id, label, priceInCents }) => ({
        id,
        label,
        priceInCents,
        cartItemId: `${product.id}-${id}`,
      })),
      cartCategory: 'wedding-accessories',
      features: [product.potSize, ...(product.customizable ? ['Colors customizable'] : [])],
    }
  }

  if (id.startsWith('hair-accessory-')) {
    const accessory = hairAccessories.find((item) => item.id === id.slice('hair-accessory-'.length))
    if (!accessory) return null

    return {
      id,
      name: accessory.name,
      description: accessory.description,
      images: accessory.images.length ? accessory.images : ['/images/placeholder.jpg'],
      category: 'Hair Accessories',
      categoryHref: '/products/wedding/hair-accessories',
      priceLabel: formatPrice(accessory.priceInCents),
      cartProduct: {
        id: accessory.id,
        name: accessory.name,
        description: accessory.description,
        priceInCents: accessory.priceInCents,
        imageUrl: accessory.images[0] ?? null,
        category: 'hair-accessories',
      },
    }
  }

  return null
}
