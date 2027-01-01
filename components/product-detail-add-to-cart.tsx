'use client'

import { AddToCartButton } from '@/components/add-to-cart-button'
import { CopyProductLink } from '@/components/copy-product-link'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { CartProduct } from '@/lib/types'
import { useState } from 'react'

type ProductOption = {
  id: string
  label: string
  priceInCents: number
  cartItemId: string
}

interface ProductDetailAddToCartProps {
  productId: string
  productName: string
  description: string
  imageUrl: string | null
  category: string
  options: ProductOption[]
}

function formatPrice(priceInCents: number) {
  return `$${(priceInCents / 100).toFixed(2)}`
}

export function ProductDetailAddToCart({
  productId,
  productName,
  description,
  imageUrl,
  category,
  options,
}: ProductDetailAddToCartProps) {
  const [selectedOptionId, setSelectedOptionId] = useState(options[0]?.id ?? '')
  const selectedOption = options.find((option) => option.id === selectedOptionId)

  if (!selectedOption) return null

  const cartProduct: CartProduct = {
    id: selectedOption.cartItemId,
    name: `${productName} - ${selectedOption.label}`,
    description,
    priceInCents: selectedOption.priceInCents,
    imageUrl,
    category,
  }

  return (
    <div className="mt-4">
      <fieldset>
        <legend className="text-sm font-semibold text-foreground">Choose an option</legend>
        <RadioGroup
          value={selectedOptionId}
          onValueChange={setSelectedOptionId}
          className="mt-3 flex flex-wrap gap-2"
        >
          {options.map((option) => {
            const inputId = `${productId}-${option.id}`
            return (
              <div key={option.id}>
                <RadioGroupItem value={option.id} id={inputId} className="peer sr-only" />
                <Label
                  htmlFor={inputId}
                  className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-border px-3 py-2 text-center transition-colors hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 peer-data-[state=checked]:text-primary"
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="text-xs text-muted-foreground">{formatPrice(option.priceInCents)}</span>
                </Label>
              </div>
            )
          })}
        </RadioGroup>
      </fieldset>
      <div className="mt-4 flex w-full flex-nowrap gap-3">
        <AddToCartButton product={cartProduct} className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm" />
        <CopyProductLink className="min-w-0 flex-1 px-1 text-xs sm:px-4 sm:text-sm" />
      </div>
    </div>
  )
}
