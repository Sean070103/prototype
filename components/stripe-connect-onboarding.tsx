"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CreditCard, ExternalLink, CheckCircle, AlertCircle, Clock } from "lucide-react"

interface StripeConnectOnboardingProps {
  partnerId: string
  partnerEmail: string
  companyName: string
  contactName: string
  stripeAccountId?: string
  onboardingComplete?: boolean
}

export function StripeConnectOnboarding({
  partnerId,
  partnerEmail,
  companyName,
  contactName,
  stripeAccountId,
  onboardingComplete = false,
}: StripeConnectOnboardingProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [accountStatus, setAccountStatus] = useState<any>(null)

  const handleStartOnboarding = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/stripe/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerId,
          email: partnerEmail,
          companyName,
          contactName,
        }),
      })

      const data = await response.json()

      if (data.onboardingUrl) {
        // Redirect to Stripe onboarding
        window.location.href = data.onboardingUrl
      }
    } catch (error) {
      console.error("[v0] Onboarding failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const checkAccountStatus = async () => {
    if (!stripeAccountId) return

    try {
      const response = await fetch(`/api/stripe/account-status?accountId=${stripeAccountId}`)
      const status = await response.json()
      setAccountStatus(status)
    } catch (error) {
      console.error("[v0] Failed to check account status:", error)
    }
  }

  const getStatusIcon = (isComplete: boolean, isEnabled: boolean) => {
    if (isComplete) return <CheckCircle className="w-4 h-4 text-primary" />
    if (isEnabled) return <Clock className="w-4 h-4 text-secondary" />
    return <AlertCircle className="w-4 h-4 text-muted-foreground" />
  }

  const getStatusBadge = (isComplete: boolean) => {
    if (isComplete) {
      return <Badge className="bg-primary/10 text-primary">Complete</Badge>
    }
    return <Badge variant="secondary">Pending</Badge>
  }

  if (onboardingComplete && stripeAccountId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Stripe Connect Setup
          </CardTitle>
          <CardDescription>Your payment processing is fully configured</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm">Account Verification</span>
            {getStatusBadge(true)}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Payment Processing</span>
            {getStatusBadge(true)}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Automatic Transfers</span>
            {getStatusBadge(true)}
          </div>
          <Progress value={100} className="w-full" />
          <p className="text-xs text-muted-foreground">
            All setup complete. You'll receive automatic transfers for your commission.
          </p>
          <Button variant="outline" onClick={checkAccountStatus} className="w-full bg-transparent">
            Check Account Status
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          Setup Payment Processing
        </CardTitle>
        <CardDescription>Connect your Stripe account to receive automatic commission payments</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!stripeAccountId ? (
          <>
            <div className="space-y-2">
              <h4 className="font-medium">What you'll need:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Business information and tax ID</li>
                <li>• Bank account for deposits</li>
                <li>• Identity verification documents</li>
              </ul>
            </div>
            <Button onClick={handleStartOnboarding} disabled={isLoading} className="w-full">
              {isLoading ? "Setting up..." : "Start Stripe Setup"}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </>
        ) : (
          <>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Account Created</span>
                {getStatusIcon(true, true)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Details Submitted</span>
                {getStatusIcon(accountStatus?.detailsSubmitted, accountStatus?.detailsSubmitted)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Payment Processing</span>
                {getStatusIcon(accountStatus?.chargesEnabled, accountStatus?.chargesEnabled)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Payouts Enabled</span>
                {getStatusIcon(accountStatus?.payoutsEnabled, accountStatus?.payoutsEnabled)}
              </div>
            </div>
            <Progress value={accountStatus?.isComplete ? 100 : 50} className="w-full" />
            <div className="flex gap-2">
              <Button variant="outline" onClick={checkAccountStatus} className="flex-1 bg-transparent">
                Refresh Status
              </Button>
              {!accountStatus?.isComplete && (
                <Button onClick={handleStartOnboarding} className="flex-1">
                  Continue Setup
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
