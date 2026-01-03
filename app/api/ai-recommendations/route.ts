import { generateText } from "ai"

export async function POST(req: Request) {
  const { canteen } = await req.json()

  const prompt = `You are an AI assistant helping a canteen owner optimize their shop's operating hours.

Analyze the following canteen and provide specific recommendations on the best times to open and close the shop:

Canteen: ${canteen.name}
Location: ${canteen.location}
Current Hours: Opens at ${canteen.openTime}, Closes at ${canteen.closeTime}
Current Status: ${canteen.isOpen ? "Open" : "Closed"}

Consider these factors:
1. Typical college student schedules (classes usually run 8 AM - 5 PM, with breaks around 10 AM, 1 PM, and 4 PM)
2. The canteen's location on campus (${canteen.location})
3. Peak hours for student foot traffic
4. Late-night study sessions and early morning classes
5. Competition from other canteens

Provide:
1. Analysis of current operating hours
2. Specific recommendation: Should they open earlier or later? Should they close earlier or later?
3. Suggested optimal opening time
4. Suggested optimal closing time
5. Expected benefits (increased revenue, better coverage of peak hours, reduced waste, etc.)
6. Any location-specific insights

Be specific and actionable. Focus on what times would maximize student satisfaction and business efficiency.`

  try {
    const { text } = await generateText({
      model: "google/gemini-2.5-flash-image",
      prompt,
      maxOutputTokens: 1500,
      temperature: 0.7,
    })

    return Response.json({ recommendations: text })
  } catch (error) {
    console.error("[v0] AI recommendation error:", error)
    return Response.json({ error: "Failed to generate recommendations" }, { status: 500 })
  }
}
