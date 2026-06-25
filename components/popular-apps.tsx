import { ArrowRight } from "lucide-react"
import { popularProducts } from "@/lib/marketplace-data"
import { ProductCard } from "@/components/product-card"

export function PopularApps() {
  return (
    <section id="popular" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Popular AI Apps
        </h2>
        <a
          href="#explore"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {popularProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
