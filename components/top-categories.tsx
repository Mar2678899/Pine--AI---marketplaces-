import { ArrowRight } from "lucide-react"
import { topCategories } from "@/lib/marketplace-data"
import { cn } from "@/lib/utils"

export function TopCategories() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Top Categories
        </h2>
        <a
          href="#explore"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10">
        {topCategories.map((category) => {
          const Icon = category.icon
          return (
            <button
              key={category.name}
              type="button"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center transition-all hover:border-primary/40 hover:bg-secondary/60"
            >
              <span
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105",
                  category.tint,
                )}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-medium leading-tight text-muted-foreground group-hover:text-foreground">
                {category.name}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
