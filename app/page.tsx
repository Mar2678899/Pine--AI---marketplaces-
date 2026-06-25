import { TreePine } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { TopCategories } from "@/components/top-categories"
import { PopularApps } from "@/components/popular-apps"
import { StatsBand } from "@/components/stats-band"
import { CatalogSection } from "@/components/catalog-section"
import { AudienceCta } from "@/components/audience-cta"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <TopCategories />
        <PopularApps />
        <StatsBand />
        <CatalogSection />
        <AudienceCta />
      </main>

      <footer className="mt-6 border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <TreePine className="h-4 w-4" />
            </span>
            <span className="text-sm font-medium">
              Pine<span className="text-primary"> AI</span> Marketplace
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {"\u00A9"} {new Date().getFullYear()} Pine AI by Pineapple Group.
            Everything AI, all in one place.
          </p>
        </div>
      </footer>
    </div>
  )
}
