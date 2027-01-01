import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CopyProductLink } from '@/components/copy-product-link'
import { cn } from '@/lib/utils'

interface ProductDetailsLinkProps {
  href: string
  className?: string
}

export function ProductDetailsLink({ href, className }: ProductDetailsLinkProps) {
  return (
    <>
      <Button asChild className={cn('w-full min-w-0', className)}>
        <Link href={href}>View Product Details</Link>
      </Button>
      <CopyProductLink href={href} iconOnly className="shrink-0" />
    </>
  )
}
