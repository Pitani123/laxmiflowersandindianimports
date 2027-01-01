import Link from 'next/link'
import { Home } from 'lucide-react'

export function HomeShortcut() {
  return (
    <Link
      href="/"
      aria-label="Go to home page"
      title="Home"
      className="fixed bottom-20 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:bottom-6"
    >
      <Home className="h-6 w-6" aria-hidden="true" />
    </Link>
  )
}
