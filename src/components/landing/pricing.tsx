import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const tiers = [
  {
    name: 'Free',
    price: '€0',
    period: 'forever',
    description: 'For individuals getting started.',
    features: ['1 workspace', 'Up to 3 projects', 'Basic reporting', 'Community support'],
    cta: { label: 'Start for free', href: '/signup' },
    recommended: false,
  },
  {
    name: 'Pro',
    price: '€19',
    period: 'per user / month',
    description: 'For growing teams that need more.',
    features: [
      'Unlimited projects',
      'Team workspaces',
      'Advanced dashboards',
      'Automations',
      'Priority email support',
    ],
    cta: { label: 'Start 14-day trial', href: '/signup' },
    recommended: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'billed annually',
    description: 'For organizations with advanced needs.',
    features: ['Everything in Pro', 'SSO & SAML', 'Audit logs', 'Dedicated success manager', 'Custom SLA'],
    cta: { label: 'Contact sales', href: 'mailto:sales@example.com' },
    recommended: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">Start free and upgrade when you&apos;re ready.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                'h-full',
                tier.recommended && 'shadow-lg ring-2 ring-primary lg:-mt-4 lg:pb-0'
              )}
            >
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  {tier.recommended && <Badge>Recommended</Badge>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
                <p className="mt-2">
                  <span className="text-4xl font-semibold tracking-tight">{tier.price}</span>{' '}
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2.5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="bg-transparent">
                <Link
                  href={tier.cta.href}
                  className={buttonVariants({
                    variant: tier.recommended ? 'default' : 'outline',
                    size: 'lg',
                    className: 'w-full',
                  })}
                >
                  {tier.cta.label}
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
