import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error && data.session?.user) {
      const authUser = data.session.user;

      // Sync the Supabase Auth user to our Prisma Database
      const existingUser = await prisma.user.findUnique({
        where: { id: authUser.id }
      });

      const fullName = authUser.user_metadata?.full_name || authUser.user_metadata?.name || null;
      const avatarUrl = authUser.user_metadata?.avatar_url || null;

      if (!existingUser) {
        // Create new user and a default workspace
        await prisma.user.create({
          data: {
            id: authUser.id,
            email: authUser.email!,
            fullName,
            avatarUrl,
            workspaces: {
              create: {
                name: `${fullName ? fullName.split(' ')[0] + "'s" : "My"} Workspace`,
              }
            }
          }
        });
      } else {
        // Update user info if they already exist (e.g., they changed their Google profile picture)
        await prisma.user.update({
          where: { id: authUser.id },
          data: { fullName, avatarUrl }
        });
      }

      const forwardedHost = request.headers.get('x-forwarded-host') // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === 'development'
      if (isLocalEnv) {
        // we can be sure that there is no load balancer in between, so no need to watch for X-Forwarded-Host
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    }
  }

  // return the user to an error page with some instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
