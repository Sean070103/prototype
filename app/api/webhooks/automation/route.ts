import { type NextRequest, NextResponse } from "next/server"
import { WorkflowAutomation } from "@/lib/workflow-automation"

export async function POST(request: NextRequest) {
  try {
    const { event, data } = await request.json()

    console.log(`[v0] Processing automation webhook: ${event}`)

    switch (event) {
      case "order.created":
        await WorkflowAutomation.processNewOrder(data.order, data.partner)
        break

      case "payment.succeeded":
        await WorkflowAutomation.processPaymentSuccess(data.payment)
        break

      case "partner.onboarded":
        await WorkflowAutomation.processPartnerOnboarding(data.partnerId)
        break

      case "daily.reports":
        await WorkflowAutomation.generateDailyReports()
        break

      default:
        console.log(`[v0] Unhandled automation event: ${event}`)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Automation webhook processing failed:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
