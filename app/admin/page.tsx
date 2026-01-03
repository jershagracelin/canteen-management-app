"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogOut, Save, Home, Sparkles } from "lucide-react"
import Link from "next/link"
import { getCanteenIdForAdmin } from "@/lib/auth-config"

interface Canteen {
  id: string
  name: string
  location: string
  isOpen: boolean
  openTime: string
  closeTime: string
  lastUpdated: string
  updatedBy: string
}

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminEmail, setAdminEmail] = useState("")
  const [canteen, setCanteen] = useState<Canteen | null>(null)
  const [hasChanges, setHasChanges] = useState(false)
  const [aiRecommendations, setAiRecommendations] = useState<string>("")
  const [isLoadingAI, setIsLoadingAI] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    const email = localStorage.getItem("adminEmail")
    if (auth !== "true" || !email) {
      router.push("/admin/login")
      return
    }
    setIsAuthenticated(true)
    setAdminEmail(email)

    fetchCanteen(email)
  }, [router])

  const fetchCanteen = async (email: string) => {
    try {
      const canteenId = getCanteenIdForAdmin(email)
      if (!canteenId) {
        alert("No canteen assigned to your account")
        return
      }

      const response = await fetch("/api/canteens")
      const data = await response.json()
      const userCanteen = data.find((c: Canteen) => c.id === canteenId)
      setCanteen(userCanteen || null)
    } catch (error) {
      console.error("[v0] Failed to fetch canteen:", error)
    }
  }

  const handleToggleStatus = () => {
    if (!canteen) return
    setCanteen({
      ...canteen,
      isOpen: !canteen.isOpen,
    })
    setHasChanges(true)
  }

  const handleTimeChange = (field: "openTime" | "closeTime", value: string) => {
    if (!canteen) return
    setCanteen({
      ...canteen,
      [field]: value,
    })
    setHasChanges(true)
  }

  const handleSave = async () => {
    if (!canteen) return
    setIsSaving(true)
    try {
      await fetch("/api/canteens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...canteen,
          updatedBy: adminEmail,
        }),
      })
      setHasChanges(false)
      alert("Changes saved successfully!")
      fetchCanteen(adminEmail)
    } catch (error) {
      console.error("[v0] Failed to save changes:", error)
      alert("Failed to save changes. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  const fetchAIRecommendations = async () => {
    if (!canteen) return
    setIsLoadingAI(true)
    try {
      const response = await fetch("/api/ai-recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ canteen }),
      })
      const data = await response.json()
      setAiRecommendations(data.recommendations)
    } catch (error) {
      console.error("[v0] Failed to fetch AI recommendations:", error)
      alert("Failed to get AI recommendations. Please try again.")
    } finally {
      setIsLoadingAI(false)
    }
  }

  if (!isAuthenticated) {
    return null
  }

  if (!canteen) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{canteen.name} - Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Logged in as: {adminEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="w-4 h-4 mr-2" />
                Student View
              </Button>
            </Link>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Save Button */}
        {hasChanges && (
          <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-center justify-between">
            <p className="text-sm text-yellow-600 dark:text-yellow-400">You have unsaved changes</p>
            <Button onClick={handleSave} size="sm" disabled={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        )}

        {/* AI Recommendations Section */}
        <Card className="mb-8 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  AI Recommendations
                </CardTitle>
                <CardDescription>Get AI-powered insights on the best times to open or close your shop</CardDescription>
              </div>
              <Button onClick={fetchAIRecommendations} disabled={isLoadingAI} variant="outline">
                {isLoadingAI ? "Generating..." : "Get AI Insights"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoadingAI ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500" />
              </div>
            ) : aiRecommendations ? (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-sm text-foreground bg-muted/50 rounded-lg p-4">
                  {aiRecommendations}
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Click the button above to get personalized AI recommendations for optimal opening and closing times for
                your shop based on student traffic patterns.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-2xl">{canteen.name}</CardTitle>
                <CardDescription className="text-base">{canteen.location}</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Label htmlFor="status" className="text-base font-semibold">
                  {canteen.isOpen ? "Open" : "Closed"}
                </Label>
                <Switch id="status" checked={canteen.isOpen} onCheckedChange={handleToggleStatus} />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="open-time" className="text-base">
                  Opening Time
                </Label>
                <Input
                  id="open-time"
                  type="time"
                  value={canteen.openTime}
                  onChange={(e) => handleTimeChange("openTime", e.target.value)}
                  className="text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="close-time" className="text-base">
                  Closing Time
                </Label>
                <Input
                  id="close-time"
                  type="time"
                  value={canteen.closeTime}
                  onChange={(e) => handleTimeChange("closeTime", e.target.value)}
                  className="text-lg"
                />
              </div>
            </div>
            {canteen.lastUpdated && (
              <p className="text-sm text-muted-foreground mt-6">
                Last updated: {new Date(canteen.lastUpdated).toLocaleString()} by {canteen.updatedBy}
              </p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
