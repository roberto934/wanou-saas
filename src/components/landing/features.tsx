import { ChartColumn, Globe, Lock, Users, Workflow, Zap } from 'lucide-react'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Zap,
    title: 'Fast by default',
    description: 'Pages load instantly and changes sync in real time across every device.',
  },
  {
    icon: Users,
    title: 'Built for teams',
    description: 'Invite your team, assign owners and keep everyone on the same page.',
  },
  {
    icon: ChartColumn,
    title: 'Clear reporting',
    description: 'Dashboards that show what matters, with no spreadsheet wrangling.',
  },
  {
    icon: Workflow,
    title: 'Automations',
    description: 'Turn repetitive steps into workflows that run on their own.',
  },
  {
    icon: Lock,
    title: 'Secure by design',
    description: 'Encrypted data, row-level access rules and audit logs out of the box.',
  },
  {
    icon: Globe,
    title: 'Works everywhere',
    description: 'Use Wanou in any browser, on desktop or mobile, wherever you work.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-t bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to grow</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One toolkit for the work that keeps your business moving.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="transition-shadow hover:shadow-md">
              <CardHeader className="gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="leading-relaxed">{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
