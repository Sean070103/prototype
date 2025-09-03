"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { DollarSign, CreditCard, Shield, CheckCircle } from "lucide-react"
import { PaymentForm } from "@/components/payment-form"

interface CheckoutDialogProps {
  product: {
    id: string
    name: string
    description: string
    finalPrice: number
    stripePriceId: string
    partnerId: string
    basePrice: number
    partnerMargin: number
  }
  partnerId: string
  partnerInfo: {
    companyName: string
    contactName: string
  }
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CheckoutDialog({ product, partnerId, partnerInfo, open, onOpenChange }: CheckoutDialogProps) {
  const [step, setStep] = useState<"details" | "payment" | "success">("details")
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    company: "",
  })

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (customerInfo.name && customerInfo.email) {
      setStep("payment")
    }
  }

  const handlePaymentSuccess = () => {
    setStep("success")
  }

  const handleClose = () => {
    setStep("details")
    setCustomerInfo({ name: "", email: "", company: "" })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        {step === "details" && (
          <>
            <DialogHeader>
              <DialogTitle>Get Started with {product.name}</DialogTitle>
              <DialogDescription>
                Provide your details to begin your project with {partnerInfo.companyName}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Product Summary */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Price</span>
                    <div className="flex items-center text-xl font-bold">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {product.finalPrice.toLocaleString()}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information Form */}
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="John Smith"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="john@company.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company (Optional)</Label>
                  <Input
                    id="company"
                    value={customerInfo.company}
                    onChange={(e) => setCustomerInfo((prev) => ({ ...prev, company: e.target.value }))}
                    placeholder="Acme Inc."
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            </div>
          </>
        )}

        {step === "payment" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Secure Payment
              </DialogTitle>
              <DialogDescription>Complete your purchase securely with Stripe</DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>{product.name}</span>
                    <span>${product.finalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Customer: {customerInfo.name}</span>
                    <span>{customerInfo.email}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>${product.finalPrice.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Form */}
              <PaymentForm
                product={product}
                customerInfo={customerInfo}
                onSuccess={handlePaymentSuccess}
                onCancel={() => setStep("details")}
              />

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="w-3 h-3" />
                <span>Secured by Stripe. Your payment information is encrypted and secure.</span>
              </div>
            </div>
          </>
        )}

        {step === "success" && (
          <>
            <DialogHeader>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-primary" />
              </div>
              <DialogTitle className="text-center">Payment Successful!</DialogTitle>
              <DialogDescription className="text-center">
                Your order has been confirmed and {partnerInfo.contactName} will be in touch soon.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">What happens next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">1</span>
                    </div>
                    <div>
                      <p className="font-medium">Confirmation Email</p>
                      <p className="text-muted-foreground">You'll receive a confirmation email with project details.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">2</span>
                    </div>
                    <div>
                      <p className="font-medium">Project Kickoff</p>
                      <p className="text-muted-foreground">
                        {partnerInfo.contactName} will contact you within 24 hours.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-medium text-primary">3</span>
                    </div>
                    <div>
                      <p className="font-medium">Project Delivery</p>
                      <p className="text-muted-foreground">
                        Work begins and you'll receive regular updates on progress.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={handleClose} className="w-full">
                Close
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
