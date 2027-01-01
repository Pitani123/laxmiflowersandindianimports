import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProductDetailsLinkProps {
  href: string
  className?: string
}

export function ProductDetailsLink({ href, className }: ProductDetailsLinkProps) {
  return (
    <Button asChild className={cn('w-full min-w-0', className)}>
      <Link href={href}>
        View Product Details
        <ArrowRight data-icon="inline-end" aria-hidden="true" />
      </Link>
    </Button>
  )
}
