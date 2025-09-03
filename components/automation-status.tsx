"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Mail, DollarSign, Users, BarChart3 } from "lucide-react"

export function AutomationStatus() {
  const automations = [
    {
      name: "Order Notifications",
      description: "Automatic emails to customers and partners",
      status: "active",
      lastRun: "2 minutes ago",
      icon: Mail,
    },
    {
      name: "Payment Processing",
      description: "Automated commission transfers",
      status: "active",
      lastRun: "1 hour ago",
      icon: DollarSign,
    },
    {
      name: "Partner Onboarding",
      description: "Welcome emails and setup guidance",
      status: "active",
      lastRun: "3 hours ago",
      icon: Users,
    },
    {
      name: "Daily Reports",
      description: "Analytics and performance summaries",
      status: "scheduled",
      lastRun: "Tomorrow at 9:00 AM",
      icon: BarChart3,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-primary" />
          Automation Status
        </CardTitle>
        <CardDescription>Automated workflows and their current status</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {automations.map((automation) => (
          <div key={automation.name} className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex items-center gap-3">
              <automation.icon className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">{automation.name}</p>
                <p className="text-xs text-muted-foreground">{automation.description}</p>
              </div>
            </div>
            <div className="text-right">
              <Badge
                variant={automation.status === "active" ? "default" : "secondary"}
                className={automation.status === "active" ? "bg-primary/10 text-primary" : ""}
              >
                {automation.status}
              </Badge>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {automation.lastRun}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
