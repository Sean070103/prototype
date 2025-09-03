import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function StoreIndexPage() {
  // Mock partner data - replace with actual API call
  const partners = [
    {
      id: "partner_1",
      companyName: "Acme Digital Solutions",
      contactName: "John Smith",
      description: "Professional web development and digital marketing services",
      productCount: 4,
    },
    {
      id: "partner_2",
      companyName: "Creative Design Studio",
      contactName: "Sarah Johnson",
      description: "Brand design, UI/UX, and creative consulting services",
      productCount: 6,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-foreground">Partner Marketplace</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover professional services from our trusted partner network
            </p>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <Card key={partner.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Package className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">{partner.productCount} services</span>
                </div>
                <CardTitle>{partner.companyName}</CardTitle>
                <CardDescription>{partner.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={`/store/${partner.id}`}>
                    View Services
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
