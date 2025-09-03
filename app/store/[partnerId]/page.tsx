import { CustomerStorefront } from "@/components/customer-storefront"

interface StorePageProps {
  params: {
    partnerId: string
  }
}

export default function StorePage({ params }: StorePageProps) {
  return <CustomerStorefront partnerId={params.partnerId} />
}
