import { PremiumDashboard } from "@/components/premium-dashboard"
import { HeroSection } from "@/components/hero-section"

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PremiumDashboard />
    </div>
  )
}
