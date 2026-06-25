import { Star, ExternalLink, Download, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { AiProduct } from "@/lib/marketplace-data"

export function ProductCard({ product }: { product: AiProduct }) {
  const Icon = product.icon
  const isIde = product.action === "ide"

  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-secondary/30">
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            product.tint,
          )}
        >
          <Icon className="h-6 w-6" />
        </span>
        {product.verified && (
          <BadgeCheck
            className="h-5 w-5 text-primary"
            aria-label="Verified app"
          />
        )}
      </div>

      <div className="mt-4 flex-1">
        <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-tight">
          {product.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm">
        <div className="flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">
            ({product.reviews.toLocaleString()})
          </span>
        </div>
        <span className="text-xs text-muted-foreground">{product.installs}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold">{product.price}</span>
        <Button
          size="sm"
          className="font-medium"
          variant={isIde ? "secondary" : "default"}
        >
          {isIde ? (
            <>
              <Download className="h-4 w-4" />
              Import to IDE
            </>
          ) : (
            <>
              <ExternalLink className="h-4 w-4" />
              Open Web App
            </>
          )}
        </Button>
      </div>
    </article>
  )
}
