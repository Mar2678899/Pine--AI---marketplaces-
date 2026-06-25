"use client"

import { useState } from "react"
import { TreePine, Search, ShoppingCart, Bell, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "#", active: true },
  { label: "Categories", href: "#categories", active: false },
  { label: "Top Charts", href: "#popular", active: false },
  { label: "AI Agents", href: "#explore", active: false },
  { label: "Hardware (Soon)", href: "#", active: false, soon: true },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <TreePine className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight">
              Pine<span className="text-primary"> AI</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Marketplace
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="ml-4 hidden items-center gap-6 text-sm lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-1 transition-colors hover:text-foreground",
                item.active ? "font-medium text-primary" : "text-muted-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Search */}
        <div className="ml-auto hidden max-w-xs flex-1 items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 md:flex">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search AI apps, agents, tools..."
            aria-label="Search the marketplace"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground hover:text-foreground"
            aria-label="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hidden text-muted-foreground hover:text-foreground sm:inline-flex"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
          </Button>
          <span
            aria-hidden="true"
            className="ml-1 hidden h-9 w-9 rounded-full bg-gradient-to-br from-primary/70 to-emerald-700 ring-2 ring-primary/30 sm:block"
          />
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border/60 bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm transition-colors hover:bg-secondary",
                  item.active ? "font-medium text-primary" : "text-muted-foreground",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
