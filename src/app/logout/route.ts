import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

// A Route Handler, not a page: only here (or in a Server Action) can
// signOut() actually clear the session cookies.
export async function GET() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/')
}
