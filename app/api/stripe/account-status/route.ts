import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const accountId = searchParams.get("accountId")

    if (!accountId) {
      return NextResponse.json({ error: "Account ID required" }, { status: 400 })
    }

    const account = await stripe.accounts.retrieve(accountId)

    const isComplete = account.details_submitted && account.charges_enabled && account.payouts_enabled

    return NextResponse.json({
      accountId: account.id,
      detailsSubmitted: account.details_submitted,
      chargesEnabled: account.charges_enabled,
      payoutsEnabled: account.payouts_enabled,
      isComplete,
      requirements: account.requirements,
    })
  } catch (error) {
    console.error("[v0] Failed to get account status:", error)
    return NextResponse.json({ error: "Failed to get account status" }, { status: 500 })
  }
}
