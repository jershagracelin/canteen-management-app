import { NextResponse } from "next/server"
import { CANTEENS } from "@/lib/canteen-data"

// In-memory storage (in production, use a database)
const canteensData = [...CANTEENS]

export async function GET() {
  return NextResponse.json(canteensData)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { id, isOpen, openTime, closeTime, updatedBy } = body

    const index = canteensData.findIndex((c) => c.id === id)
    if (index !== -1) {
      canteensData[index] = {
        ...canteensData[index],
        isOpen,
        openTime,
        closeTime,
        lastUpdated: new Date().toISOString(),
        updatedBy,
      }
      return NextResponse.json(canteensData[index])
    }

    return NextResponse.json({ error: "Canteen not found" }, { status: 404 })
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }
}
