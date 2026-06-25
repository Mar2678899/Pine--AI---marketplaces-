import { User, Users, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const audiences = [
  {
    icon: User,
    title: "For Individuals",
    desc: "Find AI tools to boost your productivity and creativity.",
  },
  {
    icon: Users,
    title: "For Businesses",
    desc: "Power your teams with the best AI solutions.",
  },
  {
    icon: Code2,
    title: "For Developers",
    desc: "Publish your AI apps and grow your audience.",
  },
]

export function AudienceCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {audiences.map((audience) => {
          const Icon = audience.icon
          return (
            <div
              key={audience.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight">
                  {audience.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {audience.desc}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Join CTA */}
      <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 to-emerald-900/20 p-6 sm:p-8 lg:flex-row">
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Join Pine AI Marketplace Today!
          </h3>
          <p className="mt-1 text-pretty text-muted-foreground">
            The future of AI starts here.
          </p>
        </div>
        <Button size="lg" className="w-full font-medium sm:w-auto">
          Get Started
        </Button>
      </div>
    </section>
  )
}
