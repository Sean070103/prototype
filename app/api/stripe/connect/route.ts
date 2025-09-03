import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function POST(request: NextRequest) {
  try {
    const { partnerId, email, companyName, contactName } = await request.json()

    // Create Stripe Connect Express account
    const account = await stripe.accounts.create({
      type: "express",
      country: "US",
      email: email,
      business_profile: {
        name: companyName,
      },
      individual: {
        first_name: contactName.split(" ")[0],
        last_name: contactName.split(" ")[1] || "",
        email: email,
      },
      capabilities: {
        card_payments: { requested: true },
        transfers: { requested: true },
      },
    })

    // Create account link for onboarding
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: `${process.env.NEXT_PUBLIC_APP_URL}/partner/stripe/refresh`,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/partner/stripe/success`,
      type: "account_onboarding",
    })

    // TODO: Update partner record in database with stripe_account_id
    console.log(`[v0] Created Stripe account ${account.id} for partner ${partnerId}`)

    return NextResponse.json({
      accountId: account.id,
      onboardingUrl: accountLink.url,
    })
  } catch (error) {
    console.error("[v0] Stripe Connect account creation failed:", error)
    return NextResponse.json({ error: "Failed to create Stripe Connect account" }, { status: 500 })
  }
}
