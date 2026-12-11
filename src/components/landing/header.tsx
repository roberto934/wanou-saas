import { Suspense } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { buttonVariants } from '@/components/ui/button'
import { Logo } from './logo'
import { UserMenu } from './user-menu'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
]

async function AuthButton() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const email = data?.claims?.email

  if (!data?.claims) {
    return (
      <Link href="/login" className={buttonVariants({ size: 'lg' })}>
        Login
      </Link>
    )
  }

  return <UserMenu email={typeof email === 'string' ? email : 'Account'} />
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={buttonVariants({ variant: 'ghost', size: 'lg' })}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="col-start-3 flex justify-end">
          <Suspense fallback={<div className="h-9 w-16 animate-pulse rounded-lg bg-muted" />}>
            <AuthButton />
          </Suspense>
        </div>
      </div>
    </header>
  )
}
