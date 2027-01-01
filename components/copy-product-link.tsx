'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface CopyProductLinkProps {
  className?: string
  href?: string
  iconOnly?: boolean
}

export function CopyProductLink({ className, href, iconOnly = false }: CopyProductLinkProps) {
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    try {
      const productUrl = href ? new URL(href, window.location.origin).toString() : window.location.href
      try {
        await navigator.clipboard.writeText(productUrl)
      } catch {
        const fallbackInput = document.createElement('textarea')
        fallbackInput.value = productUrl
        fallbackInput.setAttribute('readonly', '')
        fallbackInput.style.position = 'fixed'
        fallbackInput.style.opacity = '0'
        document.body.appendChild(fallbackInput)
        fallbackInput.select()
        const copiedToClipboard = document.execCommand('copy')
        fallbackInput.remove()
        if (!copiedToClipboard) throw new Error('Clipboard copy failed')
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const icon = copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />

  return (
    <Button
      type="button"
      onClick={copyLink}
      className={className}
      size={iconOnly ? 'icon' : 'default'}
      aria-label={iconOnly ? (copied ? 'Product link copied' : 'Copy Product Link') : undefined}
      title={iconOnly ? (copied ? 'Product link copied' : 'Copy Product Link') : undefined}
    >
      {icon}
      {!iconOnly && (copied ? 'Link copied' : 'Copy Product Link')}
    </Button>
  )
}
