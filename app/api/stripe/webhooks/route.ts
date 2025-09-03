import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { headers } from "next/headers"

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const headersList = await headers()
    const signature = headersList.get("stripe-signature")!

    let event: any

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error("[v0] Webhook signature verification failed:", err)
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    console.log(`[v0] Received Stripe webhook: ${event.type}`)

    switch (event.type) {
      case "account.updated":
        // Handle Stripe Connect account updates
        const account = event.data.object
        console.log(`[v0] Account ${account.id} updated - charges_enabled: ${account.charges_enabled}`)

        // TODO: Update partner record in database with onboarding status
        break

      case "payment_intent.succeeded":
        // Handle successful payments
        const paymentIntent = event.data.object
        console.log(`[v0] Payment succeeded: ${paymentIntent.id}`)

        // TODO: Update order status in database
        break

      case "transfer.created":
        // Handle transfers to partner accounts
        const transfer = event.data.object
        console.log(`[v0] Transfer created: ${transfer.id} to ${transfer.destination}`)

        // TODO: Record transfer in payment_splits table
        break

      default:
        console.log(`[v0] Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("[v0] Webhook processing failed:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
