import { NextResponse } from "next/server"
import { isAuthorizedAdmin } from "@/lib/auth-config"

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ authorized: false, error: "Email required" }, { status: 400 })
    }

    const authorized = isAuthorizedAdmin(email)

    return NextResponse.json({ authorized })
  } catch (error) {
    return NextResponse.json({ authorized: false, error: "Invalid request" }, { status: 400 })
  }
}
