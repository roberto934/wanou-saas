import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
      <div className="flex flex-col items-start gap-6">
        <Badge variant="secondary">New: team workspaces</Badge>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Run your whole business from one calm place
        </h1>
        <p className="max-w-lg text-lg text-pretty text-muted-foreground">
          Wanou brings your projects, customers and numbers together, so your team spends less time
          chasing updates and more time doing the work.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/signup" className={buttonVariants({ size: 'lg', className: 'h-11 px-5 text-base' })}>
            Get started free
            <ArrowRight />
          </Link>
          <a
            href="#features"
            className={buttonVariants({ variant: 'outline', size: 'lg', className: 'h-11 px-5 text-base' })}
          >
            See features
          </a>
        </div>
        <p className="text-sm text-muted-foreground">Free forever plan · No credit card required</p>
      </div>

      <HeroGraphic />
    </section>
  )
}

function HeroGraphic() {
  const bars = [40, 65, 45, 80, 60, 95, 75]
  return (
    <div aria-hidden className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-primary/15 via-primary/5 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-xl border bg-card shadow-xl">
        <div className="flex items-center gap-1.5 border-b px-4 py-3">
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-3 h-2.5 w-40 rounded-full bg-muted" />
        </div>
        <div className="grid grid-cols-3 gap-3 p-4">
          {['Revenue', 'Customers', 'Tasks done'].map((label, i) => (
            <div key={label} className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-1 text-lg font-semibold">{['€48.2k', '1,204', '312'][i]}</p>
            </div>
          ))}
          <div className="col-span-3 flex h-40 items-end gap-2 rounded-lg border p-4">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md bg-primary/80"
                style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }}
              />
            ))}
          </div>
          <div className="col-span-2 space-y-2 rounded-lg border p-3">
            {[80, 60, 72].map((w, i) => (
              <div key={i} className="h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="flex items-center justify-center rounded-lg border bg-primary/5 p-3">
            <div className="size-14 rounded-full border-[6px] border-primary/70 border-r-muted" />
          </div>
        </div>
      </div>
    </div>
  )
}
