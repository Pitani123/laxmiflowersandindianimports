'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ProductDetailsLink } from '@/components/product-details-link'
import { DBProduct } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ShoppingBag, Check, X, ZoomIn, Phone } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { useCart } from '@/lib/cart-context'
import { cn } from '@/lib/utils'
import { productDetailHref } from '@/lib/product-links'

const poojaGarlandSizes = [
  { id: "1ft", label: "1 ft" },
  { id: "2ft", label: "2 ft" },
  { id: "3ft", label: "3 ft" },
  { id: "4ft", label: "4 ft" },
  { id: "5ft", label: "5 ft" },
  { id: "6ft", label: "6 ft" },
]

const poojaGarlandFixedPricesInCents: Record<string, number> = {
  "5ft": 6500,
  "6ft": 7800,
}

function formatPrice(priceInCents: number): string {
  return `$${(priceInCents / 100).toFixed(2)}`
}

interface PoojaGarlandCardProps {
  product: DBProduct
}

export function PoojaGarlandCard({ product }: PoojaGarlandCardProps) {
  const [selectedSizeId, setSelectedSizeId] = useState(poojaGarlandSizes[0]?.id || '')
  const [isAdded, setIsAdded] = useState(false)
  const [isImageOpen, setIsImageOpen] = useState(false)
  const { addItem } = useCart()

  const isCallForPricing = product.price_in_cents === 0
  const pricePerFoot = product.price_per_foot_in_cents ?? 1200
  const selectedSize = poojaGarlandSizes.find(s => s.id === selectedSizeId)
  const selectedFeet = Number.parseInt(selectedSizeId, 10)
  const selectedPriceInCents = poojaGarlandFixedPricesInCents[selectedSizeId] ?? pricePerFoot * selectedFeet
  const totalPrice = selectedSize ? selectedPriceInCents : 0

  const handleAddToCart = () => {
    if (!selectedSize) return

    const productName = `${product.name} - ${selectedSize.label}`
    
    addItem({
      id: `${product.id}-${selectedSizeId}`,
      name: productName,
      description: product.description || '',
      priceInCents: selectedPriceInCents,
      imageUrl: product.image_url || '',
      category: 'pooja-garlands',
    }, 1)

    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg">
      {/* Image Container */}
      <button
        type="button"
        onClick={() => setIsImageOpen(true)}
        className="relative block w-full cursor-zoom-in overflow-hidden bg-muted text-left"
        aria-label={`View enlarged image of ${product.name}`}
      >
        <div className="relative aspect-[3/4]">
          <Image
            src={product.image_url || '/images/placeholder.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
            <div className="rounded-full bg-white/90 p-2">
              <ZoomIn className="h-5 w-5 text-foreground" />
            </div>
          </div>
        </div>
      </button>

      <Dialog open={isImageOpen} onOpenChange={setIsImageOpen}>
        <DialogContent className="max-w-4xl overflow-hidden border-none bg-black/95 p-0" showCloseButton={false}>
          <DialogTitle className="sr-only">{product.name} - Full Image</DialogTitle>
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            aria-label="Close enlarged image"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative aspect-square w-full sm:aspect-[4/3] md:aspect-[16/10]">
            <Image
              src={product.image_url || '/images/placeholder.jpg'}
              alt={`${product.name} - Full Image`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              priority
            />
          </div>
        </DialogContent>
      </Dialog>

      <div className="p-5">
        {/* Name & Store Contact */}
        <h3 className="font-serif text-lg font-bold text-foreground">
          <Link href={productDetailHref(product.id)} className="hover:text-primary hover:underline">{product.name}</Link>
        </h3>
        {isCallForPricing ? (
          <>
            <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              {product.pre_order_only && (
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  Pre-order only
                </span>
              )}
              <p className="text-base font-bold text-primary">Call for Pricing</p>
            </div>
            <Button asChild className="mt-4 w-full bg-primary hover:bg-primary/90">
              <a href="tel:+14699889029">
                <Phone className="mr-2 h-4 w-4" />
                Call to Pre-order
              </a>
            </Button>
          </>
        ) : (
        <>
        <p className="mt-1 text-sm text-muted-foreground">Call store for more details</p>

        {/* Size Selection */}
        <div className="mt-4">
          <Label className="text-sm font-medium text-foreground">Select Size</Label>
          <RadioGroup 
            value={selectedSizeId} 
            onValueChange={setSelectedSizeId}
            className="mt-2 flex flex-wrap gap-2"
          >
            {poojaGarlandSizes.map((size) => (
              <div key={size.id}>
                <RadioGroupItem
                  value={size.id}
                  id={`${product.id}-${size.id}`}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={`${product.id}-${size.id}`}
                  className={cn(
                    "flex cursor-pointer flex-col items-center rounded-lg border-2 px-3 py-2 text-center transition-all",
                    selectedSizeId === size.id
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <span className="text-sm font-medium">{size.label}</span>
                  <span className="text-xs text-muted-foreground">{formatPrice(poojaGarlandFixedPricesInCents[size.id] ?? pricePerFoot * Number.parseInt(size.id, 10))}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Total Price */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Price</span>
          <p className="text-xl font-bold text-primary">{formatPrice(totalPrice)}</p>
        </div>

        <div className="mt-4 flex gap-2">
          <Button
            onClick={handleAddToCart}
            className={cn(
              "min-w-0 flex-1 px-2 text-xs transition-all sm:px-4 sm:text-sm",
              isAdded
                ? "bg-green-600 hover:bg-green-600"
                : "bg-primary hover:bg-primary/90"
            )}
            disabled={!selectedSize}
          >
            {isAdded ? (
              <>
                <Check data-icon="inline-start" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag data-icon="inline-start" />
                Add to Cart
              </>
            )}
          </Button>
          <ProductDetailsLink href={productDetailHref(product.id)} className="flex-1 px-2 text-xs sm:px-4 sm:text-sm" />
        </div>
        </>
        )}
      </div>
    </div>
  )
}
