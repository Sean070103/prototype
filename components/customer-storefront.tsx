"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, DollarSign, Package, Star } from "lucide-react"
import { CheckoutDialog } from "@/components/checkout-dialog"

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

interface CustomerStorefrontProps {
  partnerId: string
}

export function CustomerStorefront({ partnerId }: CustomerStorefrontProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [partnerProducts, setPartnerProducts] = useState<PartnerProduct[]>([])
  const [partnerInfo, setPartnerInfo] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)

  useEffect(() => {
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

        // Mock partner info - replace with actual API call
        setPartnerInfo({
          companyName: "Acme Digital Solutions",
          contactName: "John Smith",
          description: "Professional digital services and consulting",
        })
      } catch (error) {
        console.error("[v0] Failed to fetch storefront data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [partnerId])

  const getProductWithDetails = (partnerProduct: PartnerProduct) => {
    const baseProduct = products.find((p) => p.id === partnerProduct.productId)
    return {
      ...partnerProduct,
      name: baseProduct?.name || "Unknown Product",
      description: baseProduct?.description || "",
      category: baseProduct?.category || "Services",
      basePrice: baseProduct?.basePrice || 0,
    }
  }

  const activePartnerProducts = partnerProducts.filter((pp) => pp.isActive)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Package className="w-8 h-8 mx-auto mb-4 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground">Loading store...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Package className="w-6 h-6 text-primary" />
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Professional Services
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-foreground">{partnerInfo?.companyName || "Partner Store"}</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {partnerInfo?.description || "Quality digital services tailored to your business needs"}
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        {activePartnerProducts.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">No Products Available</h2>
            <p className="text-muted-foreground">This partner hasn't added any products to their catalog yet.</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold mb-4">Our Services</h2>
              <p className="text-muted-foreground">
                Choose from our range of professional services designed to grow your business
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activePartnerProducts.map((partnerProduct) => {
                const productDetails = getProductWithDetails(partnerProduct)
                return (
                  <Card key={partnerProduct.id} className="relative group hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <Badge variant="outline" className="mb-2">
                          {productDetails.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="w-3 h-3 fill-primary text-primary" />
                          <span>4.9</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl">{productDetails.name}</CardTitle>
                      <CardDescription className="line-clamp-3">{productDetails.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center text-2xl font-bold">
                            <DollarSign className="w-5 h-5 mr-1" />
                            {partnerProduct.finalPrice.toLocaleString()}
                          </div>
                          <p className="text-xs text-muted-foreground">Starting price</p>
                        </div>
                      </div>

                      <Button className="w-full" onClick={() => setSelectedProduct(productDetails)}>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Get Started
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </>
        )}
      </div>

      {/* Checkout Dialog */}
      {selectedProduct && (
        <CheckoutDialog
          product={selectedProduct}
          partnerId={partnerId}
          partnerInfo={partnerInfo}
          open={!!selectedProduct}
          onOpenChange={(open) => !open && setSelectedProduct(null)}
        />
      )}
    </div>
  )
}
