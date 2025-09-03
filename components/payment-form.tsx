"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Loader2 } from "lucide-react"

interface PaymentFormProps {
  product: {
    id: string
    name: string
    finalPrice: number
    stripePriceId: string
    partnerId: string
    basePrice: number
    partnerMargin: number
  }
  customerInfo: {
    name: string
    email: string
    company: string
  }
  onSuccess: () => void
  onCancel: () => void
}

export function PaymentForm({ product, customerInfo, onSuccess, onCancel }: PaymentFormProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // Create order and payment intent
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerId: product.partnerId,
          partnerProductId: product.id,
          customerName: customerInfo.name,
          customerEmail: customerInfo.email,
          customerCompany: customerInfo.company,
          totalAmount: product.finalPrice,
          baseAmount: product.basePrice,
          partnerAmount: product.partnerMargin,
        }),
      })

      const orderData = await orderResponse.json()

      if (orderData.success) {
        // Simulate payment processing (in real app, use Stripe Elements)
        await new Promise((resolve) => setTimeout(resolve, 2000))

        console.log(`[v0] Payment processed for order ${orderData.orderId}`)
        onSuccess()
      }
    } catch (error) {
      console.error("[v0] Payment failed:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Mock Payment Form - In production, use Stripe Elements */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Card Number</label>
            <div className="flex items-center gap-2 p-3 border rounded-lg bg-muted/50">
              <CreditCard className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">**** **** **** 4242</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Expiry</label>
              <div className="p-3 border rounded-lg bg-muted/50">
                <span className="text-muted-foreground">12/28</span>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">CVC</label>
              <div className="p-3 border rounded-lg bg-muted/50">
                <span className="text-muted-foreground">***</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg text-sm">
            <p className="text-primary font-medium">Demo Mode</p>
            <p className="text-muted-foreground">This is a demonstration. No real payment will be processed.</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1 bg-transparent"
          disabled={isProcessing}
        >
          Back
        </Button>
        <Button type="submit" className="flex-1" disabled={isProcessing}>
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4 mr-2" />
              Pay ${product.finalPrice.toLocaleString()}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
