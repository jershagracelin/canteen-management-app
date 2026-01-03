"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Settings, RefreshCw } from "lucide-react"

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

export default function HomePage() {
  const [canteens, setCanteens] = useState<Canteen[]>([])
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [isLoading, setIsLoading] = useState(true)

  const fetchCanteens = async () => {
    try {
      const response = await fetch("/api/canteens")
      const data = await response.json()
      setCanteens(data)
      setLastRefresh(new Date())
    } catch (error) {
      console.error("[v0] Failed to fetch canteens:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCanteens()
  }, [])

  const refreshData = () => {
    setIsLoading(true)
    fetchCanteens()
  }

  const openCount = canteens.filter((c) => c.isOpen).length
  const closedCount = canteens.filter((c) => !c.isOpen).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Smart Campus Service Timing Management System</h1>
            <p className="text-sm text-muted-foreground">Real-time status updates for all campus food outlets</p>
          </div>
          <Link href="/admin/login">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Owner Login
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-3xl font-bold text-green-600 dark:text-green-400">{openCount}</CardTitle>
              <CardDescription>Currently Open</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-3xl font-bold text-red-600 dark:text-red-400">{closedCount}</CardTitle>
              <CardDescription>Currently Closed</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-3xl font-bold text-blue-600 dark:text-blue-400">{canteens.length}</CardTitle>
              <CardDescription>Total Locations</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Refresh Button */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">Last updated: {lastRefresh.toLocaleTimeString()}</p>
          <Button onClick={refreshData} variant="outline" size="sm" disabled={isLoading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Refresh Status
          </Button>
        </div>

        {/* Canteens Grid */}
        {isLoading && canteens.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {canteens.map((canteen) => (
              <Card key={canteen.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{canteen.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-2">
                        <MapPin className="w-3 h-3" />
                        {canteen.location}
                      </CardDescription>
                    </div>
                    <Badge
                      variant={canteen.isOpen ? "default" : "secondary"}
                      className={
                        canteen.isOpen
                          ? "bg-green-500 text-white hover:bg-green-600"
                          : "bg-red-500 text-white hover:bg-red-600"
                      }
                    >
                      {canteen.isOpen ? "Open" : "Closed"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>
                      {canteen.openTime} - {canteen.closeTime}
                    </span>
                  </div>
                  {canteen.lastUpdated && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Updated: {new Date(canteen.lastUpdated).toLocaleString()}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>College Canteen Management System - Student View</p>
        </div>
      </footer>
    </div>
  )
}
