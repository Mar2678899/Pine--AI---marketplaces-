"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { categories, products } from "@/lib/marketplace-data"
import { ProductCard } from "@/components/product-card"

export function CatalogSection() {
  const [active, setActive] = useState<string>("All")

  const filtered = useMemo(() => {
    if (active === "All") return products
    return products.filter((p) => p.category === active)
  }, [active])

  return (
    <section id="explore" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Explore all AI apps
          </h2>
          <p className="mt-1 text-muted-foreground">
            Hand-picked AI tools, ready to launch or install.
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "tool" : "tools"}
        </p>
      </div>

      {/* Category filter badges */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = active === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Responsive 4-column product grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
