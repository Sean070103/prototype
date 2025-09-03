import { type NextRequest, NextResponse } from "next/server"
import { WorkflowAutomation } from "@/lib/workflow-automation"

export async function POST(request: NextRequest) {
  try {
    const {
      partnerId,
      partnerProductId,
      customerName,
      customerEmail,
      customerCompany,
      totalAmount,
      baseAmount,
      partnerAmount,
    } = await request.json()

    // Generate order ID
    const orderId = `order_${Date.now()}`

    // Create order object
    const order = {
      id: orderId,
      partnerId,
      partnerProductId,
      customerName,
      customerEmail,
      customerCompany,
      productName: "Website Development", // TODO: Get from product data
      totalAmount,
      baseAmount,
      partnerAmount,
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    }

    // TODO: Save order to database
    console.log(`[v0] Created order ${orderId}`)

    // Get partner information
    const partner = {
      id: partnerId,
      email: "partner@example.com", // TODO: Get from database
      companyName: "Acme Digital Solutions",
      contactName: "John Smith",
      stripeAccountId: "acct_partner",
    }

    await WorkflowAutomation.processNewOrder(order, partner)

    // TODO: Create Stripe payment intent with automatic transfer
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: Math.round(totalAmount * 100),
    //   currency: "usd",
    //   receipt_email: customerEmail,
    //   metadata: { orderId, partnerId },
    //   transfer_data: {
    //     destination: partnerStripeAccountId,
    //     amount: Math.round(partnerAmount * 100),
    //   },
    //   application_fee_amount: Math.round(baseAmount * 100),
    // })

    return NextResponse.json({
      success: true,
      orderId,
      message: "Order created successfully",
    })
  } catch (error) {
    console.error("[v0] Failed to create order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const partnerId = searchParams.get("partnerId")
    const customerId = searchParams.get("customerId")

    // TODO: Fetch orders from database based on filters
    console.log(`[v0] Fetching orders for partner: ${partnerId}, customer: ${customerId}`)

    const mockOrders = [
      {
        id: "order_1234",
        partnerId: "partner_1",
        customerEmail: "john@example.com",
        customerName: "John Smith",
        productName: "Website Development",
        totalAmount: 2500,
        partnerAmount: 500,
        status: "completed",
        createdAt: "2024-01-15T10:00:00Z",
      },
      {
        id: "order_1235",
        partnerId: "partner_1",
        customerEmail: "sarah@company.com",
        customerName: "Sarah Johnson",
        productName: "SEO Audit",
        totalAmount: 700,
        partnerAmount: 200,
        status: "processing",
        createdAt: "2024-01-14T15:30:00Z",
      },
    ]

    return NextResponse.json({ orders: mockOrders })
  } catch (error) {
    console.error("[v0] Failed to fetch orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
