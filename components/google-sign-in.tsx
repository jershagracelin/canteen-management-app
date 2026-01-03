"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

declare global {
  interface Window {
    google?: any
  }
}

interface GoogleSignInProps {
  onSignIn: (email: string, name: string) => void
}

export function GoogleSignIn({ onSignIn }: GoogleSignInProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    setError("")

    // For demo purposes, simulate Google Sign-In
    // In production, implement actual Google OAuth
    const email = prompt("Enter your Gmail ID for demo:")

    if (email) {
      try {
        const response = await fetch("/api/auth/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        })

        const data = await response.json()

        if (data.authorized) {
          const name = email.split("@")[0]
          onSignIn(email, name)
        } else {
          setError("You are not authorized to access the admin portal. Contact administrator.")
        }
      } catch (err) {
        setError("Sign-in failed. Please try again.")
      }
    }

    setIsLoading(false)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <Button onClick={handleGoogleSignIn} disabled={isLoading} size="lg" className="min-w-[200px]">
        {isLoading ? "Signing in..." : "Sign in with Google"}
      </Button>
      {error && <p className="text-sm text-red-600 text-center max-w-sm">{error}</p>}
      <p className="text-xs text-muted-foreground text-center max-w-sm">
        Only authorized canteen administrators can access this portal
      </p>
    </div>
  )
}
