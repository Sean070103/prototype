"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, DollarSign, Trash2 } from "lucide-react"
import { AddProductDialog } from "@/components/add-product-dialog"
import { EditProductDialog } from "@/components/edit-product-dialog"

interface Product {
  id: string
  name: string
  description: string
  basePrice: number
  category: string
  isActive: boolean
}

interface PartnerProduct {
  id: string
  partnerId: string
  productId: string
  partnerMargin: number
  finalPrice: number
  stripePriceId: string
  isActive: boolean
}

export function ProductsTable() {
  const [products, setProducts] = useState<Product[]>([])
  const [partnerProducts, setPartnerProducts] = useState<PartnerProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const partnerId = "partner_1" // TODO: Get from auth context

  const fetchData = async () => {
    try {
      const [productsRes, partnerProductsRes] = await Promise.all([
        fetch("/api/products"),
        fetch(`/api/partner-products?partnerId=${partnerId}`),
      ])

      const productsData = await productsRes.json()
      const partnerProductsData = await partnerProductsRes.json()

      setProducts(productsData.products || [])
      setPartnerProducts(partnerProductsData.partnerProducts || [])
    } catch (error) {
      console.error("[v0] Failed to fetch data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleDeleteProduct = async (partnerProductId: string) => {
    try {
      const response = await fetch(`/api/partner-products/${partnerProductId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchData()
      }
    } catch (error) {
      console.error("[v0] Failed to delete product:", error)
    }
  }

  const getProductDetails = (partnerProduct: PartnerProduct) => {
    const baseProduct = products.find((p) => p.id === partnerProduct.productId)
    return {
      ...partnerProduct,
      productName: baseProduct?.name || "Unknown Product",
      basePrice: baseProduct?.basePrice || 0,
      category: baseProduct?.category || "Unknown",
    }
  }

  if (isLoading) {
    return <div className="text-center py-8">Loading products...</div>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Your Product Catalog</h3>
          <p className="text-sm text-muted-foreground">Manage your product margins and pricing</p>
        </div>
        <AddProductDialog products={products} partnerId={partnerId} onProductAdded={fetchData} />
      </div>

      <div className="rounded-lg border border-border">
        <div className="grid grid-cols-6 gap-4 p-4 bg-muted/50 font-medium text-sm">
          <div>Product</div>
          <div>Base Price</div>
          <div>Your Margin</div>
          <div>Final Price</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        {partnerProducts.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <p>No products added yet.</p>
            <p className="text-sm">Add your first product to start selling.</p>
          </div>
        ) : (
          partnerProducts.map((partnerProduct) => {
            const productDetails = getProductDetails(partnerProduct)
            return (
              <div key={partnerProduct.id} className="grid grid-cols-6 gap-4 p-4 border-t border-border">
                <div>
                  <p className="font-medium">{productDetails.productName}</p>
                  <p className="text-sm text-muted-foreground">{productDetails.category}</p>
                </div>
                <div className="flex items-center">
                  <DollarSign className="w-3 h-3 mr-1 text-muted-foreground" />
                  {productDetails.basePrice.toLocaleString()}
                </div>
                <div className="flex items-center text-primary">
                  <DollarSign className="w-3 h-3 mr-1" />
                  {partnerProduct.partnerMargin.toLocaleString()}
                </div>
                <div className="flex items-center font-medium">
                  <DollarSign className="w-3 h-3 mr-1" />
                  {partnerProduct.finalPrice.toLocaleString()}
                </div>
                <div>
                  <Badge
                    variant={partnerProduct.isActive ? "default" : "secondary"}
                    className={partnerProduct.isActive ? "bg-primary/10 text-primary" : ""}
                  >
                    {partnerProduct.isActive ? "active" : "inactive"}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <EditProductDialog partnerProduct={productDetails} onProductUpdated={fetchData} />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteProduct(partnerProduct.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
