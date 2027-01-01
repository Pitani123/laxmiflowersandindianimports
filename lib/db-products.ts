import { bouquetProducts } from '@/data/bouquets'
import { looseFlowerProducts } from '@/data/loose-flowers'
import { poojaGarlandProducts } from '@/data/pooja-garlands'
import { cms } from '@/lib/cms'
import type { DBProduct } from '@/lib/types'

export type { DBProduct } from '@/lib/types'

const localProducts: DBProduct[] = [
  ...looseFlowerProducts,
  ...poojaGarlandProducts,
  ...bouquetProducts,
]

async function getCmsRentalProducts(): Promise<DBProduct[]> {
  const entries = await cms.getEntries('rentals')

  return entries
    .filter(({ data }) => data.status === 'published' && data.isActive)
    .map(({ data }) => ({
      id: data.id,
      name: data.name,
      description: data.description,
      price_in_cents: data.priceInCents,
      category: 'rentals',
      image_url: data.image,
      is_active: data.isActive,
      created_at: data.createdAt,
      updated_at: data.updatedAt,
      sort_order: data.sortOrder ?? 1000,
    }))
}

export async function getProducts(): Promise<DBProduct[]> {
  const products = [...localProducts.filter((product) => product.is_active), ...(await getCmsRentalProducts())]
  return products.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name))
}

export async function getProductsByCategory(category: string): Promise<DBProduct[]> {
  const products = category === 'rentals'
    ? await getCmsRentalProducts()
    : localProducts.filter((product) => product.is_active && product.category === category)

  return products.sort((a, b) => (a.sort_order ?? 1000) - (b.sort_order ?? 1000) || a.name.localeCompare(b.name))
}

export async function getProductById(id: string): Promise<DBProduct | null> {
  const localProduct = localProducts.find((product) => product.is_active && product.id === id)
  if (localProduct) return localProduct
  return (await getCmsRentalProducts()).find((product) => product.id === id) ?? null
}

export async function getProductsByIds(ids: string[]): Promise<DBProduct[]> {
  const requestedIds = new Set(ids)
  const products = [...localProducts.filter((product) => product.is_active && requestedIds.has(product.id)), ...await getCmsRentalProducts()]
  return products.filter((product) => requestedIds.has(product.id))
}
