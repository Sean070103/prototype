import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { partnerMargin, basePrice, productName } = await request.json()
    const partnerProductId = params.id

    const finalPrice = basePrice + partnerMargin

    // Create new Stripe price (prices are immutable)
    const stripePrice = await stripe.prices.create({
      unit_amount: Math.round(finalPrice * 100),
      currency: "usd",
      product_data: {
        name: productName,
      },
      metadata: {
        partnerProductId,
        basePrice: basePrice.toString(),
        partnerMargin: partnerMargin.toString(),
      },
    })

    // TODO: Update database record
    console.log(`[v0] Updated partner product ${partnerProductId} with new margin ${partnerMargin}`)

    return NextResponse.json({
      partnerProduct: {
        id: partnerProductId,
        partnerMargin,
        finalPrice,
        stripePriceId: stripePrice.id,
      },
    })
  } catch (error) {
    console.error("[v0] Failed to update partner product:", error)
    return NextResponse.json({ error: "Failed to update partner product" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const partnerProductId = params.id

    // TODO: Soft delete in database (set isActive = false)
    console.log(`[v0] Deactivated partner product ${partnerProductId}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Failed to delete partner product:", error)
    return NextResponse.json({ error: "Failed to delete partner product" }, { status: 500 })
  }
}
