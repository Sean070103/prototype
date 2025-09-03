import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

// Mock partner products data
const mockPartnerProducts = [
  {
    id: "1",
    partnerId: "partner_1",
    productId: "1",
    partnerMargin: 500,
    finalPrice: 2500,
    stripePriceId: "price_partner_website_dev",
    isActive: true,
  },
  {
    id: "2",
    partnerId: "partner_1",
    productId: "2",
    partnerMargin: 200,
    finalPrice: 700,
    stripePriceId: "price_partner_seo_audit",
    isActive: true,
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const partnerId = searchParams.get("partnerId")

    if (!partnerId) {
      return NextResponse.json({ error: "Partner ID required" }, { status: 400 })
    }

    // TODO: Replace with actual database query
    console.log(`[v0] Fetching partner products for partner ${partnerId}`)

    const partnerProducts = mockPartnerProducts.filter((pp) => pp.partnerId === partnerId)

    return NextResponse.json({ partnerProducts })
  } catch (error) {
    console.error("[v0] Failed to fetch partner products:", error)
    return NextResponse.json({ error: "Failed to fetch partner products" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { partnerId, productId, partnerMargin, basePrice, productName, stripeAccountId } = await request.json()

    const finalPrice = basePrice + partnerMargin

    // Create Stripe price for partner's version
    const stripePrice = await stripe.prices.create({
      unit_amount: Math.round(finalPrice * 100), // Convert to cents
      currency: "usd",
      product_data: {
        name: `${productName} (Partner: ${partnerId})`,
      },
      metadata: {
        partnerId,
        productId,
        basePrice: basePrice.toString(),
        partnerMargin: partnerMargin.toString(),
      },
    })

    // TODO: Save to database
    console.log(`[v0] Created partner product: ${productId} for partner ${partnerId} with margin ${partnerMargin}`)

    const newPartnerProduct = {
      id: Date.now().toString(),
      partnerId,
      productId,
      partnerMargin,
      finalPrice,
      stripePriceId: stripePrice.id,
      isActive: true,
    }

    return NextResponse.json({ partnerProduct: newPartnerProduct })
  } catch (error) {
    console.error("[v0] Failed to create partner product:", error)
    return NextResponse.json({ error: "Failed to create partner product" }, { status: 500 })
  }
}
