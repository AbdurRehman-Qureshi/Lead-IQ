'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { LogOut } from 'lucide-react'

export default function LogoutButton() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

  const handleLogout = async () => {
    setIsLoading(true)
    const { error } = await supabase.auth.signOut()

    if (error) {
      console.error('Error logging out:', error)
      setIsLoading(false)
    } else {
      router.refresh() // Refresh the page to update the server component state
    }
  }

  return (
    <button
      onClick={handleLogout}
      disabled={isLoading}
      className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border hover:border-border-hover text-sm font-medium transition-colors disabled:opacity-50 text-text-secondary hover:text-foreground"
    >
      <LogOut size={14} />
      Sign out
    </button>
  )
}
