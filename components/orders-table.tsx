"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, DollarSign } from "lucide-react"

const orders = [
  {
    id: "#1234",
    customer: "john@example.com",
    product: "Website Development",
    total: 2500,
    commission: 500,
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "#1235",
    customer: "sarah@company.com",
    product: "SEO Audit",
    total: 700,
    commission: 200,
    status: "processing",
    date: "2024-01-14",
  },
  {
    id: "#1236",
    customer: "mike@startup.io",
    product: "Brand Strategy",
    total: 1500,
    commission: 300,
    status: "completed",
    date: "2024-01-12",
  },
  {
    id: "#1237",
    customer: "lisa@agency.com",
    product: "Website Development",
    total: 2500,
    commission: 500,
    status: "pending",
    date: "2024-01-10",
  },
]

export function OrdersTable() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-primary/10 text-primary"
      case "processing":
        return "bg-secondary/10 text-secondary"
      case "pending":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-border">
        <div className="grid grid-cols-6 gap-4 p-4 bg-muted/50 font-medium text-sm">
          <div>Order ID</div>
          <div>Customer</div>
          <div>Product</div>
          <div>Total</div>
          <div>Your Commission</div>
          <div>Status</div>
        </div>

        {orders.map((order) => (
          <div key={order.id} className="grid grid-cols-6 gap-4 p-4 border-t border-border">
            <div>
              <p className="font-medium">{order.id}</p>
              <p className="text-sm text-muted-foreground">{order.date}</p>
            </div>
            <div>
              <p className="text-sm">{order.customer}</p>
            </div>
            <div>
              <p className="text-sm">{order.product}</p>
            </div>
            <div className="flex items-center">
              <DollarSign className="w-3 h-3 mr-1 text-muted-foreground" />
              {order.total.toLocaleString()}
            </div>
            <div className="flex items-center text-primary font-medium">
              <DollarSign className="w-3 h-3 mr-1" />
              {order.commission.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
              <Button variant="outline" size="sm">
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
