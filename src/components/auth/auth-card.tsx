import Link from 'next/link'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function AuthCard({
  title,
  description,
  footer,
  children,
}: {
  title: string
  description?: string
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 bg-muted/40 px-4 py-12">
      <Link href="/" className="text-lg font-semibold tracking-tight">
        Wanou
      </Link>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
        {footer && (
          <CardFooter className="justify-center text-sm text-muted-foreground">
            {footer}
          </CardFooter>
        )}
      </Card>
    </div>
  )
}

export function FormMessage({
  type,
  children,
}: {
  type: 'error' | 'success'
  children: React.ReactNode
}) {
  return (
    <p
      role={type === 'error' ? 'alert' : 'status'}
      className={
        type === 'error'
          ? 'rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive'
          : 'rounded-md bg-muted px-3 py-2 text-sm'
      }
    >
      {children}
    </p>
  )
}
