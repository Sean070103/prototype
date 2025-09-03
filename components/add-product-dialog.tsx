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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, DollarSign } from "lucide-react"

interface Product {
  id: string
  name: string
  description: string
  basePrice: number
  category: string
  isActive: boolean
}

interface AddProductDialogProps {
  products: Product[]
  partnerId: string
  onProductAdded: () => void
}

export function AddProductDialog({ products, partnerId, onProductAdded }: AddProductDialogProps) {
  const [open, setOpen] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState("")
  const [partnerMargin, setPartnerMargin] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const selectedProduct = products.find((p) => p.id === selectedProductId)
  const finalPrice = selectedProduct ? selectedProduct.basePrice + (Number.parseFloat(partnerMargin) || 0) : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedProduct || !partnerMargin) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/partner-products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerId,
          productId: selectedProduct.id,
          partnerMargin: Number.parseFloat(partnerMargin),
          basePrice: selectedProduct.basePrice,
          productName: selectedProduct.name,
          stripeAccountId: "acct_partner", // TODO: Get from partner data
        }),
      })

      if (response.ok) {
        setOpen(false)
        setSelectedProductId("")
        setPartnerMargin("")
        onProductAdded()
      }
    } catch (error) {
      console.error("[v0] Failed to add product:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Product to Your Catalog</DialogTitle>
          <DialogDescription>
            Select a base product and set your margin to create your custom offering.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product">Base Product</Label>
            <Select value={selectedProductId} onValueChange={setSelectedProductId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a product" />
              </SelectTrigger>
              <SelectContent>
                {products
                  .filter((p) => p.isActive)
                  .map((product) => (
                    <SelectItem key={product.id} value={product.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{product.name}</span>
                        <span className="text-muted-foreground ml-2">${product.basePrice.toLocaleString()}</span>
                      </div>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {selectedProduct && (
            <div className="space-y-2">
              <Label>Product Details</Label>
              <div className="p-3 bg-muted rounded-lg space-y-2">
                <p className="text-sm font-medium">{selectedProduct.name}</p>
                <p className="text-xs text-muted-foreground">{selectedProduct.description}</p>
                <div className="flex items-center text-sm">
                  <DollarSign className="w-3 h-3 mr-1" />
                  Base Price: ${selectedProduct.basePrice.toLocaleString()}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="margin">Your Margin ($)</Label>
            <Input
              id="margin"
              type="number"
              placeholder="500"
              value={partnerMargin}
              onChange={(e) => setPartnerMargin(e.target.value)}
              min="0"
              step="1"
            />
          </div>

          {selectedProduct && partnerMargin && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center justify-between text-sm">
                <span>Base Price:</span>
                <span>${selectedProduct.basePrice.toLocaleString()}</span>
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
            <Button type="submit" disabled={!selectedProduct || !partnerMargin || isLoading}>
              {isLoading ? "Adding..." : "Add Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
