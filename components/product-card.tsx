'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { DBProduct } from '@/lib/types'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { productDetailHref } from '@/lib/product-links'
import { Button } from '@/components/ui/button'
import { ArrowRight, Store, Phone, X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog'

function formatPrice(priceInCents: number): string {
  return `$${(priceInCents / 100).toFixed(2)}`
}

interface ProductCardProps {
  product: DBProduct
  showCartButton?: boolean
}

export function ProductCard({ product, showCartButton = true }: ProductCardProps) {
  const [isImageOpen, setIsImageOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const canAddToCart = showCartButton && product.price_in_cents > 0

  const allImages = useMemo(() => {
    const imgs = [product.image_url || '/images/placeholder.jpg']
    if (product.additional_images) {
      imgs.push(...product.additional_images)
    }
    return imgs
  }, [product.image_url, product.additional_images])

  const hasMultipleImages = allImages.length > 1

  const handleOpenImage = () => {
    setCurrentImageIndex(0)
    setIsImageOpen(true)
  }

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1))
  }

  return (
    <>
      <div className="group overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-lg">
        <div 
          className="relative aspect-[4/3] cursor-pointer"
          onClick={handleOpenImage}
        >
          <Image
            src={product.image_url || '/images/placeholder.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
            <div className="rounded-full bg-white/90 p-2">
              <ZoomIn className="h-5 w-5 text-foreground" />
            </div>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg font-bold text-foreground">
            <Link href={productDetailHref(product.id)} className="hover:text-primary hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          <div className="mt-3 flex items-center justify-between">
            {product.price_in_cents > 0 ? (
              <span className="text-lg font-bold text-primary">{formatPrice(product.price_in_cents)}</span>
            ) : product.pre_order_only ? (
              <a
                href="tel:+14699889029"
                className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <Phone className="h-4 w-4" />
                Call for Pricing
              </a>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Store className="h-4 w-4" />
                <span className="text-sm">Contact for Price</span>
              </div>
            )}
            {product.pre_order_only && (
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                Pre-order only
              </span>
            )}
          </div>
          <div className="mt-3 flex gap-2">
            {canAddToCart && (
              <AddToCartButton
                product={product}
                className="min-w-0 flex-1 px-2 text-xs sm:px-4 sm:text-sm"
              />
            )}
            <Button asChild className="min-w-0 flex-1 px-2 text-xs sm:px-4 sm:text-sm">
              <Link href={productDetailHref(product.id)}>
                View product details <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={isImageOpen} onOpenChange={setIsImageOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none" showCloseButton={false}>
          <DialogTitle className="sr-only">{product.name} - Full Image</DialogTitle>
          <button
            onClick={() => setIsImageOpen(false)}
            className="absolute top-4 right-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6" />
            <span className="sr-only">Close</span>
          </button>
          {hasMultipleImages && (
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
              <span className="sr-only">Previous image</span>
            </button>
          )}
          {hasMultipleImages && (
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
              <span className="sr-only">Next image</span>
            </button>
          )}
          <div className="relative w-full aspect-square sm:aspect-[4/3] md:aspect-[16/10]">
            <Image
              src={allImages[currentImageIndex]}
              alt={`${product.name} - Image ${currentImageIndex + 1}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
              priority
            />
          </div>
          <div className="p-4 bg-black/80">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">{product.name}</h3>
                <p className="mt-1 text-sm text-white/70">{product.description}</p>
              </div>
              {hasMultipleImages && (
                <span className="text-sm text-white/50">{currentImageIndex + 1} / {allImages.length}</span>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
