import { NextResponse } from "next/server"

// Mock data - replace with actual database queries
const mockProducts = [
  {
    id: "1",
    name: "Website Development",
    description: "Complete website development with modern design and functionality",
    basePrice: 2000,
    category: "Development",
    isActive: true,
    stripeProductId: "prod_website_dev",
    stripePriceId: "price_website_dev",
  },
  {
    id: "2",
    name: "SEO Audit",
    description: "Comprehensive SEO analysis and optimization recommendations",
    basePrice: 500,
    category: "Marketing",
    isActive: true,
    stripeProductId: "prod_seo_audit",
    stripePriceId: "price_seo_audit",
  },
  {
    id: "3",
    name: "Brand Strategy",
    description: "Strategic brand positioning and identity development",
    basePrice: 1200,
    category: "Branding",
    isActive: true,
    stripeProductId: "prod_brand_strategy",
    stripePriceId: "price_brand_strategy",
  },
  {
    id: "4",
    name: "Social Media Management",
    description: "Monthly social media content creation and management",
    basePrice: 800,
    category: "Marketing",
    isActive: false,
    stripeProductId: "prod_social_media",
    stripePriceId: "price_social_media",
  },
]

export async function GET() {
  try {
    // TODO: Replace with actual database query
    console.log("[v0] Fetching products from database")

    return NextResponse.json({ products: mockProducts })
  } catch (error) {
    console.error("[v0] Failed to fetch products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}
