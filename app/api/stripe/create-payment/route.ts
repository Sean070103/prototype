import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function POST(request: NextRequest) {
  try {
    const { partnerAccountId, totalAmount, partnerAmount, customerEmail, productName, orderId } = await request.json()

    // Create payment intent with automatic transfer to partner
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Convert to cents
      currency: "usd",
      receipt_email: customerEmail,
      description: `Payment for ${productName}`,
      metadata: {
        orderId,
        partnerAccountId,
      },
      transfer_data: {
        destination: partnerAccountId,
        amount: Math.round(partnerAmount * 100), // Partner's portion in cents
      },
      application_fee_amount: Math.round((totalAmount - partnerAmount) * 100), // Main business portion
    })

    console.log(`[v0] Created payment intent ${paymentIntent.id} for order ${orderId}`)

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    console.error("[v0] Payment intent creation failed:", error)
    return NextResponse.json({ error: "Failed to create payment intent" }, { status: 500 })
  }
}
