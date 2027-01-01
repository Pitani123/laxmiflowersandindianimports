'use client'

import { ShoppingCart, Check } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useCart } from '@/lib/cart-context'
import { DBProduct, CartProduct } from '@/lib/types'
import { Button } from '@/components/ui/button'

interface AddToCartButtonProps {
  product: DBProduct | CartProduct
  className?: string
  variant?: 'default' | 'outline' | 'secondary'
}

export function AddToCartButton({ product, className, variant = 'default' }: AddToCartButtonProps) {
  const { addItem, isCartEnabled } = useCart()
  const [isAdded, setIsAdded] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Always return null on server AND initial client render to match
  // After mount, check if cart is enabled
  if (!mounted) {
    return null
  }

  // After mounting, if cart is not enabled, return null
  if (!isCartEnabled) {
    return null
  }

  const handleAddToCart = () => {
    const cartProduct: CartProduct = 'price_in_cents' in product
      ? {
          id: product.id,
          name: product.name,
          description: product.description,
          priceInCents: product.price_in_cents,
          imageUrl: product.image_url,
          category: product.category,
        }
      : product
    addItem(cartProduct)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <Button
      onClick={handleAddToCart}
      variant={variant}
      className={className}
      disabled={isAdded}
    >
      {isAdded ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </>
      )}
    </Button>
  )
}
