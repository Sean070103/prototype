"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Edit, DollarSign } from "lucide-react"

interface EditProductDialogProps {
  partnerProduct: {
    id: string
    productName: string
    basePrice: number
    partnerMargin: number
    finalPrice: number
  }
  onProductUpdated: () => void
}

export function EditProductDialog({ partnerProduct, onProductUpdated }: EditProductDialogProps) {
  const [open, setOpen] = useState(false)
  const [partnerMargin, setPartnerMargin] = useState(partnerProduct.partnerMargin.toString())
  const [isLoading, setIsLoading] = useState(false)

  const finalPrice = partnerProduct.basePrice + (Number.parseFloat(partnerMargin) || 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!partnerMargin) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/partner-products/${partnerProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerMargin: Number.parseFloat(partnerMargin),
          basePrice: partnerProduct.basePrice,
          productName: partnerProduct.productName,
        }),
      })

      if (response.ok) {
        setOpen(false)
        onProductUpdated()
      }
    } catch (error) {
      console.error("[v0] Failed to update product:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="w-3 h-3 mr-1" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Product Margin</DialogTitle>
          <DialogDescription>Adjust your margin for {partnerProduct.productName}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Product</Label>
            <div className="p-3 bg-muted rounded-lg">
              <p className="font-medium">{partnerProduct.productName}</p>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <DollarSign className="w-3 h-3 mr-1" />
                Base Price: ${partnerProduct.basePrice.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="margin">Your Margin ($)</Label>
            <Input
              id="margin"
              type="number"
              value={partnerMargin}
              onChange={(e) => setPartnerMargin(e.target.value)}
              min="0"
              step="1"
            />
          </div>

          {partnerMargin && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span>Base Price:</span>
                <span>${partnerProduct.basePrice.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-primary">
                <span>Your Margin:</span>
                <span>+${Number.parseFloat(partnerMargin).toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between font-medium border-t border-primary/20 pt-2 mt-2">
                <span>Final Price:</span>
                <span>${finalPrice.toLocaleString()}</span>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!partnerMargin || isLoading}>
              {isLoading ? "Updating..." : "Update Margin"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
